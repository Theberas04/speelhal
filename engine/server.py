#!/usr/bin/env python3
# Speelhal -- de server. Alleen de standaardbibliotheek, geen pakketten.
#
# Draaien:      python3 engine/server.py            (poort 8080, of SPEELHAL_POORT)
# Beheerder:    python3 engine/server.py --zet-beheerder <naam>
# Wachtwoord:   python3 engine/server.py --zet-wachtwoord <naam>
#
# De database staat in data/speelhal.db (SPEELHAL_DATA om het ergens anders te zetten).

import argparse
import getpass
import hashlib
import hmac
import html
import json
import mimetypes
import os
import re
import secrets
import sqlite3
import subprocess
import sys
import threading
import time
import urllib.error
import urllib.parse
import urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import spellenmaker  # noqa: E402 - moet na sys.path, staat naast dit bestand
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

WORTEL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WEB = os.path.join(WORTEL, "web")
SPELLEN = os.path.join(WORTEL, "games")
# Spellen die de eigenaar zelf maakt met de spellenmaker staan apart: die horen
# niet in de repo, want bij het bijwerken van GitHub wordt games/ overschreven.
EIGEN = os.environ.get("SPEELHAL_EIGEN") or os.path.join(WORTEL, "games-eigen")
DATA = os.environ.get("SPEELHAL_DATA") or os.path.join(WORTEL, "data")
DB_PAD = os.path.join(DATA, "speelhal.db")
REPO = os.environ.get("SPEELHAL_REPO", "Theberas04/speelhal")
POORT = int(os.environ.get("SPEELHAL_POORT", "8080"))

# Korte, makkelijk te typen links naar een spel: /tammi komt uit bij het spel.
KORTE_LINKS = {
    "tammi": "tammi-op-missie",
    "tammiopmissie": "tammi-op-missie",
}
SESSIE_DAGEN = 120
NAAM_PATROON = re.compile(r"^[A-Za-z0-9._-]{3,24}$")
SCORE_MAX = 10 ** 12
# POST's moeten dit kopje meesturen: een andere site kan dat niet zonder eerst
# toestemming te vragen, dus dit is genoeg tegen meepraten vanaf een andere pagina.
KOPJE = "X-Speelhal"

SPELPAGINA = """<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{naam} -- Speelhal</title>
<link rel="stylesheet" href="/spel.css">
</head>
<body>
<header class="kopspel">
  <div class="spelkop-boven">
    <h1><span class="spel-icoon">{icoon}</span> {naam}</h1>
    <a class="spel-terug" href="/">Terug naar de speelhal</a>
  </div>
  <p class="uitleg">{uitleg}</p>
  <p class="hud">
    <span class="vak">Score <b id="hud-score">0</b></span>
    <span class="vak">Tijd <b id="hud-tijd">0:00</b></span>
    <span class="vak">Besturing <b>{besturing}</b></span>
    <button id="hud-opnieuw">Opnieuw</button>
    <button id="hud-volledig" class="zacht">Volledig scherm</button>
  </p>
  <p id="hud-melding" class="klaar-melding"></p>
</header>
<div class="vlak" id="vlak"></div>
<script src="/speelhal-spel.js"></script>
<script src="/schil.js"></script>
<script src="/stijl.js"></script>
<script src="/spel/{id}/spel.js?v={versie}"></script>
</body>
</html>
"""

_db_lock = threading.Lock()
_update_slot = threading.Lock()
_laatste_versie = {"wanneer": 0.0, "laatste": None, "nieuwer": False, "fout": None}


def versie():
    try:
        with open(os.path.join(WORTEL, "version.txt")) as f:
            return f.read().strip() or "0.0.0"
    except OSError:
        return "0.0.0"


def nu():
    return int(time.time())


def db():
    os.makedirs(DATA, exist_ok=True)
    verbinding = sqlite3.connect(DB_PAD, timeout=15)
    verbinding.row_factory = sqlite3.Row
    verbinding.execute("PRAGMA journal_mode=WAL")
    verbinding.execute("PRAGMA foreign_keys=ON")
    return verbinding


def maak_tabellen():
    with db() as v:
        v.executescript(
            """
            CREATE TABLE IF NOT EXISTS gebruikers (
              id INTEGER PRIMARY KEY,
              naam TEXT NOT NULL UNIQUE,
              rol TEXT NOT NULL DEFAULT 'speler',
              hash TEXT NOT NULL,
              zout TEXT NOT NULL,
              gemaakt INTEGER NOT NULL,
              laatste_login INTEGER
            );
            CREATE TABLE IF NOT EXISTS sessies (
              token TEXT PRIMARY KEY,
              gebruiker_id INTEGER NOT NULL REFERENCES gebruikers(id) ON DELETE CASCADE,
              gemaakt INTEGER NOT NULL,
              vervalt INTEGER NOT NULL
            );
            CREATE TABLE IF NOT EXISTS vorderingen (
              gebruiker_id INTEGER NOT NULL REFERENCES gebruikers(id) ON DELETE CASCADE,
              spel_id TEXT NOT NULL,
              gespeeld INTEGER NOT NULL DEFAULT 0,
              gewonnen INTEGER NOT NULL DEFAULT 0,
              beste_score INTEGER,
              beste_tijd_ms INTEGER,
              beste_zetten INTEGER,
              som_score INTEGER NOT NULL DEFAULT 0,
              eerste INTEGER NOT NULL,
              laatste INTEGER NOT NULL,
              PRIMARY KEY (gebruiker_id, spel_id)
            );
            CREATE TABLE IF NOT EXISTS uitslagen (
              id INTEGER PRIMARY KEY,
              gebruiker_id INTEGER NOT NULL REFERENCES gebruikers(id) ON DELETE CASCADE,
              spel_id TEXT NOT NULL,
              score INTEGER NOT NULL,
              detail TEXT,
              wanneer INTEGER NOT NULL
            );
            CREATE INDEX IF NOT EXISTS uitslagen_spel ON uitslagen (spel_id, score DESC);
            CREATE TABLE IF NOT EXISTS meta (sleutel TEXT PRIMARY KEY, waarde TEXT);
            """
        )


def afdruk(wachtwoord, zout):
    return hashlib.scrypt(wachtwoord.encode(), salt=zout.encode(), n=2 ** 14, r=8, p=1, dklen=32).hex()


def wachtwoord_goed(rij, wachtwoord):
    return hmac.compare_digest(rij["hash"], afdruk(wachtwoord, rij["zout"]))


def zet_wachtwoord(naam, wachtwoord):
    zout = secrets.token_hex(16)
    with db() as v:
        rij = v.execute("SELECT id FROM gebruikers WHERE naam = ?", (naam,)).fetchone()
        if not rij:
            return False
        v.execute("UPDATE gebruikers SET hash = ?, zout = ? WHERE id = ?", (afdruk(wachtwoord, zout), zout, rij["id"]))
        v.execute("DELETE FROM sessies WHERE gebruiker_id = ?", (rij["id"],))
    return True


# ---------------------------------------------------------------- spellen

_spellen_slot = {"wanneer": 0.0, "lijst": []}
SOORTEN = ("arcade", "puzzel", "woord", "bord", "kaart", "denken", "getal")
SCORESOORTEN = ("punten", "tijd", "zetten", "gewonnen")


def lees_spellen():
    nu_tijd = time.time()
    if _spellen_slot["lijst"] and nu_tijd - _spellen_slot["wanneer"] < 5:
        return _spellen_slot["lijst"]
    verborgen = lees_bundels()
    lijst = []
    for wortel, eigen in ((SPELLEN, False), (EIGEN, True)):
        if not os.path.isdir(wortel):
            continue
        for naam in sorted(os.listdir(wortel)):
            map_ = os.path.join(wortel, naam)
            bestand = os.path.join(map_, "spel.json")
            # index.html is optioneel: de server tekent de schil zelf.
            if not (os.path.isdir(map_) and os.path.isfile(bestand) and os.path.isfile(os.path.join(map_, "spel.js"))):
                continue
            try:
                with open(bestand, encoding="utf-8") as f:
                    spel = json.load(f)
            except (OSError, ValueError) as fout:
                print("spel overgeslagen ({}): {}".format(naam, fout), file=sys.stderr)
                continue
            if spel.get("id") != naam or not spel.get("naam") or spel.get("soort") not in SOORTEN:
                print("spel overgeslagen ({}): id/naam/soort kloppen niet".format(naam), file=sys.stderr)
                continue
            # een eigen spel met dezelfde naam als een spel van de site: de site wint
            if any(s["id"] == naam for s in lijst):
                continue
            spel.setdefault("uitleg", "")
            spel.setdefault("besturing", [])
            if isinstance(spel["besturing"], str):
                spel["besturing"] = [spel["besturing"]]
            if spel.get("scoreSoort") not in SCORESOORTEN:
                spel["scoreSoort"] = "punten"
            spel["url"] = "/spel/{}/".format(naam)
            spel["eigen"] = eigen
            # Een spel dat bij een verzameling hoort (sudoku 10x10 bij sudoku)
            # staat niet los in het rooster; het zit in het menu van die
            # verzameling. De pagina zelf blijft gewoon bereikbaar.
            spel["verborgen"] = naam in verborgen
            lijst.append(spel)
    _spellen_slot["lijst"] = lijst
    _spellen_slot["wanneer"] = nu_tijd
    return lijst


def spel_map(spel_id):
    """De map van een spel: eerst die van de site, dan een eigen spel."""
    for wortel in (SPELLEN, EIGEN):
        map_ = os.path.join(wortel, spel_id)
        if os.path.isdir(map_):
            return map_
    return os.path.join(SPELLEN, spel_id)


def spel_bestaat(spel_id):
    return any(s["id"] == spel_id for s in lees_spellen())


def lees_bundels():
    """Welke spellen zitten in een verzameling? -> {spel_id: verzameling_id}"""
    verborgen = {}
    if not os.path.isdir(SPELLEN):
        return verborgen
    for naam in sorted(os.listdir(SPELLEN)):
        bestand = os.path.join(SPELLEN, naam, "bundel.json")
        if not os.path.isfile(bestand):
            continue
        try:
            with open(bestand, encoding="utf-8") as f:
                gegevens = json.load(f)
        except (OSError, ValueError):
            continue
        for lid in gegevens.get("leden", []):
            verborgen[lid] = gegevens.get("id", naam)
    return verborgen


# ---------------------------------------------------------------- prestaties

PRESTATIES = [
    ("eerste_stap", "Je eerste potje gespeeld", 1),
    ("tien_potjes", "Tien potjes gespeeld", 10),
    ("honderd_potjes", "Honderd potjes gespeeld", 100),
    ("vijf_spellen", "Vijf verschillende spellen gespeeld", 5),
    ("vijfentwintig_spellen", "Vijfentwintig verschillende spellen gespeeld", 25),
    ("vijftig_spellen", "Vijftig verschillende spellen gespeeld", 50),
    ("honderd_spellen", "Alle spellen gespeeld", 100),
]


def prestaties_van(vorderingen, totaal_spellen):
    potjes = sum(v["gespeeld"] for v in vorderingen)
    gespeeld = len(vorderingen)
    uit = []
    for code, tekst, grens in PRESTATIES:
        waarde = potjes if "potjes" in code else gespeeld
        if code == "honderd_spellen":
            waarde = gespeeld
            grens = totaal_spellen
        uit.append({"code": code, "tekst": tekst, "gehaald": waarde >= grens, "stand": min(waarde, grens), "grens": grens})
    return uit


# ---------------------------------------------------------------- bijwerken

def versie_check(forceer=False):
    if not forceer and _laatste_versie["laatste"] and time.time() - _laatste_versie["waarde"] < 3600:
        return _laatste_versie
    laatste, fout = None, None
    try:
        verzoek = urllib.request.Request(
            "https://api.github.com/repos/{}/releases/latest".format(REPO),
            headers={"User-Agent": "speelhal", "Accept": "application/vnd.github+json"},
        )
        with urllib.request.urlopen(verzoek, timeout=10) as antwoord:
            laatste = json.load(antwoord).get("tag_name") or ""
    except (urllib.error.URLError, ValueError, TimeoutError) as reden:
        fout = str(reden)
    eigen = versie()
    nieuwer = bool(laatste) and laatste.lstrip("vV") != eigen.lstrip("vV")
    _laatste_versie.update({"waarde": time.time(), "laatste": laatste, "nieuwer": nieuwer, "fout": fout})
    return _laatste_versie


def werk_bij():
    # Haalt de nieuwste stand van GitHub en start de server daarna opnieuw in
    # dezelfde map. Sessies blijven werken: die staan in de database, niet in het geheugen.
    if not _update_slot.acquire(blocking=False):
        return {"ok": False, "uitleg": "Er loopt al een bijwerking."}
    try:
        log = os.path.join(DATA, "bijwerken.log")
        regels = []
        for opdracht in (["git", "-C", WORTEL, "fetch", "--prune", "--tags"], ["git", "-C", WORTEL, "reset", "--hard", "origin/HEAD"]):
            uit = subprocess.run(opdracht, capture_output=True, text=True, timeout=180)
            regels.append("$ {}\n{}\n{}".format(" ".join(opdracht), uit.stdout.strip(), uit.stderr.strip()).strip())
            if uit.returncode != 0:
                with open(log, "a", encoding="utf-8") as f:
                    f.write("\n".join(regels) + "\n")
                return {"ok": False, "uitleg": "Bijwerken mislukte: {}".format(uit.stderr.strip()[:400] or "onbekende fout")}
        with open(log, "a", encoding="utf-8") as f:
            f.write("\n".join(regels) + "\n")
        _laatste_versie.update({"waarde": 0, "laatste": None, "nieuwer": False, "fout": None})
        threading.Timer(1.0, herstart).start()
        return {"ok": True, "uitleg": "Bijgewerkt naar versie {}. De server start opnieuw.".format(versie())}
    except (subprocess.SubprocessError, OSError) as fout:
        return {"ok": False, "uitleg": "Bijwerken mislukte: {}".format(fout)}
    finally:
        _update_slot.release()


def herstart():
    try:
        os.execv(sys.executable, [sys.executable] + sys.argv)
    except OSError:
        os._exit(3)


# ---------------------------------------------------------------- de server

class Fout(Exception):
    def __init__(self, status, uitleg):
        self.status, self.uitleg = status, uitleg


class Handler(BaseHTTPRequestHandler):
    server_version = "Speelhal/" + versie()
    protocol_version = "HTTP/1.1"

    # ---- hulpjes
    def log_message(self, format, *argumenten):  # noqa: A002 - naam van de standaardklasse
        sys.stderr.write("%s %s\n" % (self.address_string(), format % argumenten))

    def stuur_json(self, gegevens, status=200, koekje=None):
        romp = json.dumps(gegevens, ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(romp)))
        self.send_header("Cache-Control", "no-store")
        if koekje:
            self.send_header("Set-Cookie", koekje)
        self.end_headers()
        self.wfile.write(romp)

    def stuur_bestand(self, pad):
        if not os.path.isfile(pad):
            return self.stuur_json({"fout": "niet gevonden"}, 404)
        soort = mimetypes.guess_type(pad)[0] or "application/octet-stream"
        with open(pad, "rb") as f:
            romp = f.read()
        self.send_response(200)
        self.send_header("Content-Type", soort if not soort.startswith("text/") else soort + "; charset=utf-8")
        self.send_header("Content-Length", str(len(romp)))
        self.send_header("Cache-Control", "no-cache")
        self.end_headers()
        self.wfile.write(romp)

    def stuur_spelpagina(self, spel_id):
        # Elk spel hoeft alleen spel.json en spel.js te leveren; de schil eromheen
        # (titel, uitleg, score, klok, opnieuw) ziet er voor alle spellen gelijk uit.
        spel = next((s for s in lees_spellen() if s["id"] == spel_id), None)
        if spel is None:
            raise Fout(404, "Dat spel bestaat niet.")
        besturing = ", ".join(spel["besturing"]) or "muis"
        romp = SPELPAGINA.format(
            naam=html.escape(spel["naam"]),
            icoon=html.escape(spel.get("icoon", "")),
            uitleg=html.escape(spel.get("uitleg", "")),
            besturing=html.escape(besturing),
            id=html.escape(spel_id),
            versie=html.escape(versie()),
        ).encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(romp)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(romp)

    def veilig_pad(self, wortel, rest):
        pad = os.path.normpath(os.path.join(wortel, rest.lstrip("/")))
        if pad != wortel and not pad.startswith(wortel + os.sep):
            raise Fout(403, "Dat pad mag niet.")
        return pad

    def lees_json(self):
        lengte = int(self.headers.get("Content-Length") or 0)
        if lengte > 100_000:
            raise Fout(413, "Dat is te groot.")
        if not lengte:
            return {}
        try:
            return json.loads(self.rfile.read(lengte).decode("utf-8"))
        except (ValueError, UnicodeDecodeError):
            raise Fout(400, "Geen geldige JSON.")

    def gebruiker(self):
        koekjes = self.headers.get("Cookie") or ""
        token = ""
        for stuk in koekjes.split(";"):
            naam, _, waarde = stuk.strip().partition("=")
            if naam == "speelhal_sessie":
                token = waarde
        if not token:
            return None
        with db() as v:
            rij = v.execute(
                "SELECT g.id, g.naam, g.rol FROM sessies s JOIN gebruikers g ON g.id = s.gebruiker_id"
                " WHERE s.token = ? AND s.vervalt > ?",
                (token, nu()),
            ).fetchone()
        return dict(rij) if rij else None

    def eis_gebruiker(self):
        rij = self.gebruiker()
        if not rij:
            raise Fout(401, "Log eerst in.")
        return rij

    def eis_beheerder(self):
        rij = self.eis_gebruiker()
        if rij["rol"] != "beheerder":
            raise Fout(403, "Alleen de beheerder mag dit.")
        return rij

    # ---- GET
    def do_GET(self):
        try:
            self.verwerk_get()
        except Fout as fout:
            self.stuur_json({"fout": fout.uitleg}, fout.status)

    def verwerk_get(self):
        pad = self.path.split("?")[0]
        query = {}
        if "?" in self.path:
            for stuk in self.path.split("?", 1)[1].split("&"):
                sleutel, _, waarde = stuk.partition("=")
                query[urllib.parse.unquote(sleutel)] = urllib.parse.unquote(waarde)

        if pad == "/api/spellen":
            gespeeld = set()
            ik = self.gebruiker()
            if ik:
                with db() as v:
                    gespeeld = {r["spel_id"] for r in v.execute("SELECT spel_id FROM vorderingen WHERE gebruiker_id = ?", (ik["id"],))}
            return self.stuur_json({
                "spellen": [{**s, "gespeeld": s["id"] in gespeeld} for s in lees_spellen()],
                "soorten": list(SOORTEN),
                "versie": versie(),
            })

        if pad == "/api/ik":
            ik = self.gebruiker()
            return self.stuur_json({"ingelogd": bool(ik), **(ik or {}), "versie": versie()})

        if pad == "/api/overzicht":
            ik = self.eis_gebruiker()
            with db() as v:
                rijen = [dict(r) for r in v.execute("SELECT * FROM vorderingen WHERE gebruiker_id = ? ORDER BY laatste DESC", (ik["id"],))]
                potjes = v.execute("SELECT COUNT(*) FROM uitslagen WHERE gebruiker_id = ?", (ik["id"],)).fetchone()[0]
                vandaag = v.execute(
                    "SELECT COUNT(*) FROM uitslagen WHERE gebruiker_id = ? AND wanneer > ?", (ik["id"], nu() - 86400)
                ).fetchone()[0]
            namen = {s["id"]: s for s in lees_spellen()}
            for rij in rijen:
                rij["naam"] = namen.get(rij["spel_id"], {}).get("naam", rij["spel_id"])
            return self.stuur_json({
                "vorderingen": rijen,
                "potjes": potjes,
                "vandaag": vandaag,
                "prestaties": prestaties_van(rijen, len(lees_spellen()) or 100),
                "versie": versie(),
            })

        if pad == "/api/ranglijst":
            spel = query.get("spel", "")
            if not spel_bestaat(spel):
                raise Fout(404, "Dat spel bestaat niet.")
            soort = next((s["scoreSoort"] for s in lees_spellen() if s["id"] == spel), "punten")
            kolom = {"punten": "beste_score DESC", "tijd": "beste_tijd_ms ASC", "zetten": "beste_zetten ASC", "gewonnen": "gewonnen DESC"}[soort]
            with db() as v:
                rijen = [
                    dict(r)
                    for r in v.execute(
                        "SELECT g.naam, v.beste_score, v.beste_tijd_ms, v.beste_zetten, v.gewonnen, v.gespeeld"
                        " FROM vorderingen v JOIN gebruikers g ON g.id = v.gebruiker_id"
                        " WHERE v.spel_id = ? AND (v.beste_score IS NOT NULL OR v.beste_tijd_ms IS NOT NULL OR v.beste_zetten IS NOT NULL)"
                        " ORDER BY " + kolom + " LIMIT 10",
                        (spel,),
                    )
                ]
            return self.stuur_json({"spel": spel, "scoreSoort": soort, "ranglijst": rijen})

        if pad == "/api/versie":
            self.eis_beheerder()
            return self.stuur_json({"versie": versie(), "repo": REPO, **versie_check()})

        if pad == "/api/beheer/overzicht":
            self.eis_beheerder()
            with db() as v:
                gebruikers = [dict(r) for r in v.execute(
                    "SELECT g.id, g.naam, g.rol, g.gemaakt, g.laatste_login,"
                    " (SELECT COUNT(*) FROM uitslagen u WHERE u.gebruiker_id = g.id) AS potjes"
                    " FROM gebruikers g ORDER BY g.gemaakt")]
            return self.stuur_json({
                "gebruikers": gebruikers,
                "spellen": len(lees_spellen()),
                "versie": versie(),
                "repo": REPO,
                **versie_check(),
            })

        if pad == "/api/beheer/spellen":
            self.eis_beheerder()
            return self.stuur_json({"spellen": lees_spellen()})

        if pad == "/api/maken/sjablonen":
            self.eis_beheerder()
            return self.stuur_json({
                "sjablonen": [
                    {"id": sleutel, "titel": waarde["titel"], "uitleg": waarde["uitleg"], "velden": waarde["velden"]}
                    for sleutel, waarde in spellenmaker.SJABLONEN.items()
                ],
                "eigen_spellen": [s["id"] for s in lees_spellen() if s.get("eigen")],
                "eigen": spellenmaker.lees_maker_invoer(EIGEN),
            })

        # ---- korte vaste links naar een spel (bijv. /tammi)
        schoon = pad.strip("/").lower()
        if schoon and "/" not in schoon and schoon in KORTE_LINKS:
            self.send_response(302)
            self.send_header("Location", "/spel/{}/".format(KORTE_LINKS[schoon]))
            self.send_header("Content-Length", "0")
            self.end_headers()
            return

        # ---- statische bestanden
        if pad in ("/", "/index.html"):
            return self.stuur_bestand(os.path.join(WEB, "index.html"))
        if pad in ("/maken", "/maken/"):
            return self.stuur_bestand(os.path.join(WEB, "maken.html"))
        if pad == "/speelhal-spel.js":
            return self.stuur_bestand(os.path.join(WEB, "spel.js"))
        if pad.startswith("/spel/"):
            rest = pad[len("/spel/"):]
            spel_id, _, binnen = rest.partition("/")
            if not spel_bestaat(spel_id):
                raise Fout(404, "Dat spel bestaat niet.")
            if not binnen:
                binnen = "index.html"
            map_ = spel_map(spel_id)
            if binnen == "index.html" and not os.path.isfile(os.path.join(map_, "index.html")):
                return self.stuur_spelpagina(spel_id)
            return self.stuur_bestand(self.veilig_pad(map_, binnen))
        if pad.startswith("/docs/"):
            return self.stuur_bestand(self.veilig_pad(os.path.join(WORTEL, "docs"), pad[len("/docs/"):]))
        return self.stuur_bestand(self.veilig_pad(WEB, pad[1:]))

    # ---- POST
    def do_POST(self):
        try:
            if (self.headers.get(KOPJE) or "") != "1":
                raise Fout(400, "Dit verzoek mist het verwachte kopje.")
            pad = self.path.split("?")[0]
            gegevens = self.lees_json()

            if pad == "/api/registreer":
                naam = str(gegevens.get("naam", "")).strip()
                wachtwoord = str(gegevens.get("wachtwoord", ""))
                if not NAAM_PATROON.match(naam):
                    raise Fout(400, "Kies een naam van 3 tot 24 letters, cijfers, punt, streep of laag streepje.")
                if len(wachtwoord) < 8:
                    raise Fout(400, "Kies een wachtwoord van minstens 8 tekens.")
                zout = secrets.token_hex(16)
                with db() as v:
                    bestaat = v.execute("SELECT 1 FROM gebruikers WHERE naam = ? COLLATE NOCASE", (naam,)).fetchone()
                    if bestaat:
                        raise Fout(409, "Die naam is al bezet.")
                    rol = "beheerder" if v.execute("SELECT COUNT(*) FROM gebruikers").fetchone()[0] == 0 else "speler"
                    v.execute(
                        "INSERT INTO gebruikers (naam, rol, hash, zout, gemaakt) VALUES (?,?,?,?,?)",
                        (naam, rol, afdruk(wachtwoord, zout), zout, nu()),
                    )
                return self.inloggen(naam, wachtwoord, nieuw=True)

            if pad == "/api/inloggen":
                return self.inloggen(str(gegevens.get("naam", "")).strip(), str(gegevens.get("wachtwoord", "")))

            if pad == "/api/uitloggen":
                self.gebruiker()
                self.stuur_json({"ok": True}, koekje="speelhal_sessie=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax")
                return

            if pad == "/api/uitslag":
                ik = self.eis_gebruiker()
                spel = str(gegevens.get("spel", ""))
                if not spel_bestaat(spel):
                    raise Fout(404, "Dat spel bestaat niet.")
                try:
                    score = max(-SCORE_MAX, min(SCORE_MAX, int(gegevens.get("score") or 0)))
                except (TypeError, ValueError):
                    raise Fout(400, "Score klopt niet.")
                tijd = gegevens.get("tijdMs")
                zetten = gegevens.get("zetten")
                tijd = max(0, int(tijd)) if isinstance(tijd, (int, float)) else None
                zetten = max(0, int(zetten)) if isinstance(zetten, (int, float)) else None
                gewonnen = 1 if gegevens.get("gewonnen") else 0
                detail = str(gegevens.get("detail") or "")[:300]
                vordering = self.boek_uitslag(ik["id"], spel, score, tijd, zetten, gewonnen, detail)
                return self.stuur_json({"ok": True, "vordering": vordering})

            if pad == "/api/maak-spel":
                self.eis_beheerder()
                soort = str(gegevens.get("soort", "")).strip()
                if soort not in spellenmaker.SJABLONEN:
                    raise Fout(400, "Kies eerst wat voor spel je wilt maken.")
                try:
                    spel, js = spellenmaker.maak(soort, gegevens)
                except ValueError as fout:
                    raise Fout(400, str(fout))
                # Een spel van de site met dezelfde naam mag niet overschreven worden.
                if any(s["id"] == spel["id"] and not s.get("eigen") for s in lees_spellen()):
                    raise Fout(409, "Er is al een spel met die naam. Kies een andere naam.")
                spellenmaker.schrijf(spel, js, EIGEN, dict(gegevens, soort=soort, id=spel["id"]))
                _spellen_slot["lijst"] = []  # de spellijst opnieuw laten opbouwen
                return self.stuur_json({"spel": spel, "url": "/spel/{}/".format(spel["id"])})

            if pad == "/api/beheer/wachtwoord":
                self.eis_beheerder()
                naam, nieuw = str(gegevens.get("naam", "")), str(gegevens.get("wachtwoord", ""))
                if len(nieuw) < 8:
                    raise Fout(400, "Kies een wachtwoord van minstens 8 tekens.")
                if not zet_wachtwoord(naam, nieuw):
                    raise Fout(404, "Die gebruiker bestaat niet.")
                return self.stuur_json({"ok": True, "uitleg": "Het wachtwoord van {} is vervangen.".format(naam)})

            if pad == "/api/beheer/rol":
                ik = self.eis_beheerder()
                naam, rol = str(gegevens.get("naam", "")), str(gegevens.get("rol", ""))
                if rol not in ("speler", "beheerder"):
                    raise Fout(400, "Onbekende rol.")
                if naam == ik["naam"] and rol != "beheerder":
                    raise Fout(400, "Je kunt je eigen beheerdersrol niet weghalen.")
                with db() as v:
                    uit = v.execute("UPDATE gebruikers SET rol = ? WHERE naam = ?", (rol, naam))
                    if not uit.rowcount:
                        raise Fout(404, "Die gebruiker bestaat niet.")
                return self.stuur_json({"ok": True})

            if pad == "/api/beheer/verwijder":
                ik = self.eis_beheerder()
                naam = str(gegevens.get("naam", ""))
                if naam == ik["naam"]:
                    raise Fout(400, "Je kunt je eigen account niet weghalen.")
                with db() as v:
                    uit = v.execute("DELETE FROM gebruikers WHERE naam = ?", (naam,))
                    if not uit.rowcount:
                        raise Fout(404, "Die gebruiker bestaat niet.")
                return self.stuur_json({"ok": True})

            if pad == "/api/beheer/update":
                self.eis_beheerder()
                return self.stuur_json(werk_bij())

            raise Fout(404, "Onbekend adres.")
        except Fout as fout:
            self.stuur_json({"fout": fout.uitleg}, fout.status)

    # ---- inloggen en boeken
    def inloggen(self, naam, wachtwoord, nieuw=False):
        with db() as v:
            rij = v.execute("SELECT * FROM gebruikers WHERE naam = ? COLLATE NOCASE", (naam,)).fetchone()
            if not rij or not wachtwoord_goed(rij, wachtwoord):
                raise Fout(401, "Naam of wachtwoord klopt niet.")
            token = secrets.token_urlsafe(32)
            v.execute("INSERT INTO sessies (token, gebruiker_id, gemaakt, vervalt) VALUES (?,?,?,?)",
                      (token, rij["id"], nu(), nu() + SESSIE_DAGEN * 86400))
            v.execute("UPDATE gebruikers SET laatste_login = ? WHERE id = ?", (nu(), rij["id"]))
            v.execute("DELETE FROM sessies WHERE vervalt < ?", (nu(),))
        self.stuur_json(
            {"ok": True, "naam": rij["naam"], "rol": rij["rol"], "nieuw": nieuw, "versie": versie()},
            koekje="speelhal_sessie={}; Path=/; HttpOnly; SameSite=Lax; Max-Age={}".format(token, SESSIE_DAGEN * 86400),
        )

    def boek_uitslag(self, gebruiker_id, spel, score, tijd, zetten, gewonnen, detail):
        soort = next((s["scoreSoort"] for s in lees_spellen() if s["id"] == spel), "punten")
        with db() as v:
            rij = v.execute("SELECT * FROM vorderingen WHERE gebruiker_id = ? AND spel_id = ?", (gebruiker_id, spel)).fetchone()
            if rij is None:
                v.execute(
                    "INSERT INTO vorderingen (gebruiker_id, spel_id, gespeeld, gewonnen, beste_score, beste_tijd_ms,"
                    " beste_zetten, som_score, eerste, laatste) VALUES (?,?,?,?,?,?,?,?,?,?)",
                    (gebruiker_id, spel, 1, gewonnen, score, tijd, zetten, score, nu(), nu()),
                )
                beste = True
                record = True
            else:
                beste_score = rij["beste_score"]
                beste_tijd = rij["beste_tijd_ms"]
                beste_zetten = rij["beste_zetten"]
                beste = False
                record = False
                if soort == "punten" and score and (beste_score is None or score > beste_score):
                    record = True
                if soort == "tijd" and tijd is not None and (beste_tijd is None or tijd < beste_tijd):
                    record = True
                if soort == "zetten" and zetten is not None and (beste_zetten is None or zetten < beste_zetten):
                    record = True
                if soort == "gewonnen" and gewonnen:
                    record = True
                if tijd is not None and (beste_tijd is None or tijd < beste_tijd):
                    beste_tijd, beste = tijd, True
                if zetten is not None and (beste_zetten is None or zetten < beste_zetten):
                    beste_zetten, beste = zetten, True
                if score and (beste_score is None or score > beste_score):
                    beste_score, beste = score, True
                v.execute(
                    "UPDATE vorderingen SET gespeeld = gespeeld + 1, gewonnen = gewonnen + ?, beste_score = ?,"
                    " beste_tijd_ms = ?, beste_zetten = ?, som_score = som_score + ?, laatste = ?"
                    " WHERE gebruiker_id = ? AND spel_id = ?",
                    (gewonnen, beste_score, beste_tijd, beste_zetten, score, nu(), gebruiker_id, spel),
                )
            v.execute(
                "INSERT INTO uitslagen (gebruiker_id, spel_id, score, detail, wanneer) VALUES (?,?,?,?,?)",
                (gebruiker_id, spel, score, detail, nu()),
            )
            uit = dict(v.execute("SELECT * FROM vorderingen WHERE gebruiker_id = ? AND spel_id = ?", (gebruiker_id, spel)).fetchone())
        # "beste" betekent: er is íets verbeterd. "record" betekent: het meetlint van
        # dit spel zelf is verbeterd (punten hoger, tijd of zetten lager) -- dat is wat
        # de speler als "nieuw record" te zien krijgt.
        uit["beste"] = beste
        uit["record"] = record
        uit["scoreSoort"] = soort
        return uit


def main():
    ontleder = argparse.ArgumentParser(description="Speelhal")
    ontleder.add_argument("--poort", type=int, default=POORT)
    ontleder.add_argument("--zet-beheerder", metavar="NAAM")
    ontleder.add_argument("--zet-wachtwoord", metavar="NAAM")
    keuze = ontleder.parse_args()
    maak_tabellen()

    if keuze.zet_beheerder:
        with db() as v:
            if not v.execute("UPDATE gebruikers SET rol = 'beheerder' WHERE naam = ?", (keuze.zet_beheerder,)).rowcount:
                sys.exit("Die gebruiker bestaat niet.")
        print("{} is nu beheerder.".format(keuze.zet_beheerder))
        return

    if keuze.zet_wachtwoord:
        nieuw = os.environ.get("SPEELHAL_WACHTWOORD") or getpass.getpass("Nieuw wachtwoord: ")
        if len(nieuw) < 8:
            sys.exit("Kies een wachtwoord van minstens 8 tekens.")
        if not zet_wachtwoord(keuze.zet_wachtwoord, nieuw):
            sys.exit("Die gebruiker bestaat niet.")
        print("Wachtwoord van {} vervangen.".format(keuze.zet_wachtwoord))
        return

    server = ThreadingHTTPServer(("0.0.0.0", keuze.poort), Handler)
    aantal = len(lees_spellen())
    print("Speelhal {} op http://0.0.0.0:{} -- {} spellen, database {}".format(versie(), keuze.poort, aantal, DB_PAD))
    if not aantal:
        print("Let op: er staan nog geen spellen in games/.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nGestopt.")


if __name__ == "__main__":
    main()
