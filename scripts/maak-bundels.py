#!/usr/bin/env python3
"""Bundelt spellen die elkaars variant zijn tot één spel met een keuzemenu.

Van de 3.172 spellen zijn er veel elkaars variant: sudoku in zeven maten,
galgje met veertig thema's, rekenen met bijna tweehonderd sommen. Die zetten we
per groep bij elkaar in één spel. Het spel zelf toont dan eerst een keuzemenu en
laadt de gekozen variant. De losse varianten blijven bestaan en blijven
bereikbaar; ze staan alleen niet meer los in het rooster.

Gebruik:  python3 scripts/maak-bundels.py [--droog]
"""
import argparse
import json
import os
import re
import shutil
import sys

WORTEL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SPELLEN = os.path.join(WORTEL, "games")

# Een stukje dat achter veel verschillende spellen voorkomt is een thema
# (autosport, de-ruimte, eten-en-drinken) en geen deel van de spelnaam.
THEMA_DREMPEL = 8
MATEN = re.compile(
    r"^(\d+x\d+|\d+|groot|klein|makkelijk|moeilijk|midden|extra|snel|langzaam|"
    r"met-letters|met-symbolen|met-cijfers|met-kleuren|met-hints|met-thema|met-tips|"
    r"groep-[0-9]|niveau-[0-9]|deel-[0-9]|klassiek|basis)$")
# twee stukjes die samen een maat of niveau zijn (tot-100, groep-3, deel-2)
MATEN2 = re.compile(r"^(tot-[0-9]+|groep-[0-9]+|niveau-[0-9]+|deel-[0-9]+|van-[0-9]+|"
                    r"met-letters|met-symbolen|met-cijfers|met-kleuren|met-hints|met-thema|met-tips)$")
PRETTIER = {
    "10x10": "10×10", "12x12": "12×12", "16x16": "16×16", "18x18": "18×18",
    "20x20": "20×20", "4x4": "4×4", "5x5": "5×5", "6x6": "6×6", "7x7": "7×7",
    "8x8": "8×8", "9x9": "9×9",
}
MIN_LEDEN = 4
# Woorden die geen spelnaam zijn: maten, aantallen, manieren en genres. Zonder
# deze lijst zou "bordspel-dammen" bij bordspel komen en niet bij dammen.
STOPWOORDEN = set("""met van in op de het en tot bij aan uit voor naar zonder tegen per om te als dan
die dat deze dit er is zijn word wordt kan kun moet mag heeft hebben hoe wat wie waar welk welke
welke hoeveel raad raadt raden kies kiezen zoek zoeken kijk kijken maak maken doe doen zet zetten
vul vullen klik klikken sleep slepen oefen oefenen leer leren speel spelen help helpen gebruik
gebruiken win verlies start stop ga gaan kom komen geef geven neem nemen leg leggen pak pakken
gooi gooien tel tellen vind vinden zie zien blijf blijven
bord bordspel bordspellen spel spelletje spellen puzzel puzzels variant varianten
groot grote klein kleine extra nog meer minder heel zeer super mini midden drie twee vier vijf tien
twintig snel snelle langzaam langzame makkelijk makkelijke moeilijk moeilijke expert basis klassiek
klassieke simpel simpele moeilijkste donker donkere licht lichte dag nacht ochtend avond kleur kleuren
thema themas tips hints hulp hulpjes hulpstukken niveau niveaus level levels ronde rondes deel serie
reeks editie versie spelers speler twee-spelers een-speler samen alleen tegen de klok tijd punten
munten geld-geld munten score scores stap stappen zet zetten beurt beurten kaart kaarten tegel tegels
blok blokken vak vakken cel cellen rij rijen kolom kolommen diagonaal diagonaal-lijnen lijn lijnen
eerste tweede derde laatste volgende vorige nieuw nieuwe oud oude lang kort hoog laag breed smal
""".split())
# Woorden die geen thema zijn maar bij de spelnaam horen.
GEEN_THEMA = {"getallen"}
# Een stam die op zo'n woord eindigt is geen spelnaam ("memory met", "tafel van").
VERBINDERS = {"met", "van", "in", "op", "de", "het", "en", "tot", "bij", "aan", "uit", "voor", "naar"}
# Een enkele familie waar de stam alleen niet mooi leest.
NAAM_OVERRIDE = {"tafel": "Tafels oefenen", "pac-man": "Pac-Man"}


def lees_spellen():
    spellen = []
    for naam in sorted(os.listdir(SPELLEN)):
        map_ = os.path.join(SPELLEN, naam)
        bestand = os.path.join(map_, "spel.json")
        if not (os.path.isdir(map_) and os.path.isfile(bestand) and os.path.isfile(os.path.join(map_, "spel.js"))):
            continue
        with open(bestand, encoding="utf-8") as f:
            spel = json.load(f)
        spel["_map"] = map_
        spellen.append(spel)
    return spellen


def thema_staarten(ids):
    """Staarten die achter veel verschillende spellen voorkomen."""
    drager = {}
    for i in ids:
        delen = i.split("-")
        for n in (1, 2, 3, 4):
            if len(delen) > n:
                staart = "-".join(delen[-n:])
                if staart.isdigit() or staart in GEEN_THEMA:
                    continue
                drager.setdefault(staart, set()).add("-".join(delen[:-n]))
    return {s for s, koppen in drager.items() if len(koppen) >= THEMA_DREMPEL}


def splits(naam, themas):
    """Splitst een spel-id in de stam (het spel) en het achtervoegsel (de variant)."""
    delen = naam.split("-")
    staart = []
    veranderd = True
    while veranderd and len(delen) > 1:
        veranderd = False
        for n in (4, 3, 2, 1):
            if len(delen) > n and "-".join(delen[-n:]) in themas:
                # Als de stam daarna op een verbindingswoord zou eindigen
                # ("memory met", "rekenen met") is dit geen thema maar deel
                # van de spelnaam; dan laten we het staan.
                if len(delen) - n <= 4 and delen[-n - 1] in VERBINDERS:
                    continue
                staart = delen[-n:] + staart
                delen = delen[:-n]
                veranderd = True
                break
        if veranderd:
            continue
        if len(delen) > 2 and MATEN2.match("-".join(delen[-2:])):
            staart = delen[-2:] + staart
            delen = delen[:-2]
            veranderd = True
            continue
        if MATEN.match(delen[-1]):
            staart = delen[-1:] + staart
            delen = delen[:-1]
            veranderd = True
    return "-".join(delen), staart


def mooi(tekst):
    """maakt-van-dit -> Maakt van dit"""
    woorden = []
    for woord in tekst.split("-"):
        woorden.append(PRETTIER.get(woord, woord))
    uit = " ".join(woorden)
    return uit[:1].upper() + uit[1:]


def bevat(naam, kern):
    """Komt het kernwoord als los stuk (of losse stukken) in de naam voor?"""
    delen = naam.split("-")
    stuk = kern.split("-")
    for i in range(len(delen) - len(stuk) + 1):
        if delen[i:i + len(stuk)] == stuk:
            return True
    # Aan elkaar geschreven varianten: schaakpuzzels hoort bij schaak, molenspel
    # bij molen. Alleen bij woorden van vier letters of meer, anders zou "space"
    # bij "pac" horen.
    if len(stuk) == 1 and len(kern) >= 4:
        for d in delen:
            if d.startswith(kern) or d.endswith(kern):
                return True
    return False


def goede_stam(stam):
    """Een stam van alleen verbindings- of vulwoorden is geen spelnaam ("met")."""
    return any(d not in STOPWOORDEN and d not in VERBINDERS for d in stam.split("-"))


def kernwoorden(ids, themas):
    """Stukjes van een of twee woorden die bij veel spellen de spelnaam zijn."""
    tel = {}
    for i in ids:
        delen = i.split("-")
        for n in (2, 1):
            for k in range(len(delen) - n + 1):
                kern = "-".join(delen[k:k + n])
                if (kern in themas or kern in STOPWOORDEN or kern.isdigit()
                        or MATEN.match(kern) or MATEN2.match(kern)):
                    continue
                tel[kern] = tel.get(kern, 0) + 1
    return {k: c for k, c in tel.items() if c >= MIN_LEDEN}


KOP = """// {naam} -- alle varianten bij elkaar in één spel.
//
// Dit spel is een verzameling: je kiest eerst een variant uit het menu en die
// variant wordt dan in een eigen kader geladen. De scores komen bij dit spel
// terecht, niet bij elke variant apart.
(function () {{
  "use strict";

  var SPELEN = {spelen};

  var vlak = document.getElementById("vlak");
  vlak.classList.add("bundel-vlak");
  vlak.innerHTML =
    '<div class="bundel">' +
      '<div class="bundel-balk">' +
        '<input id="bundel-zoek" type="search" placeholder="Zoek een variant..." autocomplete="off">' +
        '<span id="bundel-telling" class="klad"></span>' +
      "</div>" +
      '<div id="bundel-rooster" class="bundel-rooster"></div>' +
    "</div>" +
    '<div id="bundel-spel" class="bundel-spel verborgen">' +
      '<div class="bundel-kop">' +
        '<button id="bundel-terug" class="knopje klein">\\u2190 Overzicht</button>' +
        '<strong id="bundel-kies"></strong>' +
      "</div>" +
      '<iframe id="bundel-frame" title="Spel" src="about:blank"></iframe>' +
    "</div>";

  var rooster = document.getElementById("bundel-rooster");
  var frame = document.getElementById("bundel-frame");
  var spelvak = document.getElementById("bundel-spel");
  var menu = vlak.querySelector(".bundel");
  var versie = (function () {{
    var eigen = document.currentScript && document.currentScript.src || "";
    var m = /\\?v=([^&]+)/.exec(eigen);
    return m ? m[1] : "1";
  }})();

  function toon(lijst) {{
    document.getElementById("bundel-telling").textContent =
      lijst.length + " van " + SPELEN.length + " varianten";
    rooster.innerHTML = "";
    lijst.forEach(function (spel) {{
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "bundelkaart";
      knop.innerHTML = '<span class="teken">' + (spel.icoon || "\\u{{1F3AE}}") + "</span>" +
        "<span><strong>" + spel.naam + "</strong>" +
        (spel.uitleg ? "<small>" + spel.uitleg + "</small>" : "") + "</span>";
      knop.addEventListener("click", function () {{ kies(spel); }});
      rooster.appendChild(knop);
    }});
  }}

  function zoek() {{
    var vraag = document.getElementById("bundel-zoek").value.trim().toLowerCase();
    if (!vraag) {{ toon(SPELEN); return; }}
    toon(SPELEN.filter(function (s) {{
      return (s.naam + " " + (s.uitleg || "")).toLowerCase().indexOf(vraag) >= 0;
    }}));
  }}

  function kies(spel) {{
    document.getElementById("bundel-kies").textContent = spel.icoon + "  " + spel.naam;
    frame.src = "/spel/" + spel.id + "/?v=" + encodeURIComponent(versie);
    spelvak.classList.remove("verborgen");
    menu.classList.add("verborgen");
    frame.focus();
  }}

  function terug() {{
    frame.src = "about:blank";
    spelvak.classList.add("verborgen");
    menu.classList.remove("verborgen");
  }}

  document.getElementById("bundel-zoek").addEventListener("input", zoek);
  document.getElementById("bundel-terug").addEventListener("click", terug);

  // Het gekozen spel meldt zijn score aan dit spel; die geven we door aan de
  // speelhal, zodat er één score per verzameling ontstaat.
  window.addEventListener("message", function (gebeurtenis) {{
    var gegevens = gebeurtenis.data || {{}};
    if (!gegevens.speelhal || !window.Speelhal) return;
    if (gegevens.speelhal === "bezig") window.Speelhal.bezig(gegevens.score);
    else if (gegevens.speelhal === "klaar") window.Speelhal.klaar(gegevens);
  }});

  // Opnieuw (het knopje in de balk van de speelhal) zet het menu weer voor.
  window.spelOpnieuw = terug;
  toon(SPELEN);
}})();
"""


def schrijf_bundel(stam, leden, verzameling_id, droog):
    """Schrijft spel.json, spel.js en bundel.json van de verzameling."""
    eerst = leden[0]
    soorten = {}
    for lid in leden:
        soorten[lid["soort"]] = soorten.get(lid["soort"], 0) + 1
    soort = max(soorten, key=lambda k: soorten[k])
    score = {}
    for lid in leden:
        score[lid["scoreSoort"]] = score.get(lid["scoreSoort"], 0) + 1
    scoresoort = max(score, key=lambda k: score[k])
    naam = NAAM_OVERRIDE.get(stam) or mooi(stam).replace(" In ", " in ").replace(" Van ", " van ").replace(" Op ", " op ").replace(" Het ", " het ").replace(" De ", " de ").replace(" En ", " en ")
    spel = {
        "id": verzameling_id,
        "naam": naam,
        "soort": soort,
        "icoon": eerst["icoon"],
        "uitleg": "Alle {} varianten bij elkaar. Kies er een uit het menu; "
                  "je scores tellen bij dit spel.".format(len(leden)),
        "besturing": ["muis"],
        "scoreSoort": scoresoort,
    }
    leden_json = [{"id": l["id"], "naam": l["naam"], "icoon": l.get("icoon", ""), "uitleg": l.get("uitleg", "")}
                  for l in leden if l["id"] != verzameling_id]
    map_ = os.path.join(SPELLEN, verzameling_id)
    if droog:
        print("  [droog] {} met {} leden: {}".format(verzameling_id, len(leden), naam))
        return
    os.makedirs(map_, exist_ok=True)
    # eerst het spel zelf, dan de gegevens: zo bestaat er nooit een half spel
    with open(os.path.join(map_, "spel.js"), "w", encoding="utf-8") as f:
        f.write(KOP.format(naam=naam, spelen=json.dumps(leden_json, ensure_ascii=False, indent=2)))
    with open(os.path.join(map_, "spel.json"), "w", encoding="utf-8") as f:
        json.dump(spel, f, ensure_ascii=False, indent=2)
        f.write("\n")
    with open(os.path.join(map_, "bundel.json"), "w", encoding="utf-8") as f:
        json.dump({"id": verzameling_id, "naam": naam,
                   "leden": [l["id"] for l in leden if l["id"] != verzameling_id]}, f,
                  ensure_ascii=False, indent=2)
        f.write("\n")


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--droog", action="store_true", help="alleen laten zien wat er zou gebeuren")
    args = p.parse_args()

    spellen = lees_spellen()
    zonder_bundel = [s for s in spellen if not os.path.isfile(os.path.join(s["_map"], "bundel.json"))]
    themas = thema_staarten([s["id"] for s in zonder_bundel])

    per_stam = {}
    for spel in zonder_bundel:
        stam, staart = splits(spel["id"], themas)
        per_stam.setdefault(stam, []).append((spel, staart))

    families = [(s, l) for s, l in per_stam.items() if len(l) >= MIN_LEDEN and goede_stam(s)]
    families.sort(key=lambda x: -len(x[1]))

    # Wat hier nog niet in een familie zit, hoort er vaak toch bij: "killer-sudoku"
    # is ook sudoku en "arrow-sudoku" ook. En spellen die bijna hetzelfde heten maar
    # geen lange reeks maten hebben (pac-man, dammen, doolhof, schaak) vormen samen
    # een nieuwe familie op hun kernwoord.
    stammen = {s: list(l) for s, l in families}
    in_familie = {spel["id"] for _, l in families for spel, _ in l}
    rest = [s for s in zonder_bundel if s["id"] not in in_familie]
    los = []
    for spel in rest:
        passend = [s for s in stammen if bevat(spel["id"], s)]
        if passend:
            beste = sorted(passend, key=lambda s: (-len(s.split("-")), -len(stammen[s])))[0]
            stammen[beste].append((spel, []))
        else:
            los.append(spel)
    if los:
        kernen = kernwoorden([s["id"] for s in los], themas)
        per_kern = {}
        for spel in los:
            kandidaten = [k for k in kernen if bevat(spel["id"], k)]
            if not kandidaten:
                continue
            beste = sorted(kandidaten, key=lambda k: (-kernen[k], -len(k.split("-"))))[0]
            per_kern.setdefault(beste, []).append((spel, []))
        for kern, koppels in per_kern.items():
            if len(koppels) >= MIN_LEDEN and kern not in stammen and goede_stam(kern):
                stammen[kern] = koppels
    families = [(s, l) for s, l in stammen.items() if len(l) >= MIN_LEDEN and goede_stam(s)]
    families.sort(key=lambda x: -len(x[1]))

    print("{} verzamelingen, samen {} spellen van de {}".format(
        len(families), sum(len(l) for _, l in families), len(spellen)))

    verhuisd = []
    for stam, koppels in families:
        koppels.sort(key=lambda kv: (len(kv[1]), kv[0]["naam"]))
        verzameling_id = stam
        leden = [k[0] for k in koppels]
        # Zit de stam zelf al als spel in de map, dan schuift dat spel op naar
        # "<stam>-klassiek" zodat de verzameling de mooie naam kan gebruiken.
        # Alleen echte spellen tellen hier: een verzameling mag nooit in zichzelf
        # terechtkomen.
        if stam in [s["id"] for s in zonder_bundel]:
            nieuw = stam + "-basis"
            n = 2
            while os.path.isdir(os.path.join(SPELLEN, nieuw)):
                nieuw = "{}-basis-{}".format(stam, n)
                n += 1
            print("  {} schuift op naar {}".format(stam, nieuw))
            with open(os.path.join(SPELLEN, stam, "spel.json"), encoding="utf-8") as f:
                basis = json.load(f)
            if not args.droog:
                shutil.move(os.path.join(SPELLEN, stam), os.path.join(SPELLEN, nieuw))
                basis["id"] = nieuw
                with open(os.path.join(SPELLEN, nieuw, "spel.json"), "w", encoding="utf-8") as f:
                    json.dump(basis, f, ensure_ascii=False, indent=2)
                    f.write("\n")
            verhuisd.append((stam, nieuw))
            leden.insert(0, {"id": nieuw, "naam": basis["naam"], "icoon": basis.get("icoon", ""),
                             "soort": basis.get("soort", "puzzel"), "scoreSoort": basis.get("scoreSoort", "punten"),
                             "uitleg": basis.get("uitleg", "")})
        schrijf_bundel(stam, leden, verzameling_id, args.droog)

    if verhuisd and not args.droog:
        print("\nOpgeschoven spellen: {}".format(", ".join("{} -> {}".format(a, b) for a, b in verhuisd)))


if __name__ == "__main__":
    main()
