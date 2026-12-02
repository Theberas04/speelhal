#!/usr/bin/env python3
# Toetsen voor de Speelhal-server. Draaien: python3 tests/test_server.py
#
# De namen beginnen met een volgnummer omdat unittest op naam sorteert: zo loopt
# het inlezen van accounts in de volgorde die deze toetsen verwachten.
import html
import json
import os
import sys
import tempfile
import threading
import unittest
import unittest.mock
import urllib.error
import urllib.request
from http.cookiejar import CookieJar
from http.server import ThreadingHTTPServer

WORTEL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(WORTEL, "engine"))
os.environ["SPEELHAL_DATA"] = tempfile.mkdtemp(prefix="speelhal-toets-")
import server  # noqa: E402  (moet na het zetten van SPEELHAL_DATA)

WACHTWOORD = "geheim12345"


class Klant:
    # Een klant met een eigen koekjesla: dat is precies wat een browser doet.
    def __init__(self, poort):
        self.basis = "http://127.0.0.1:{}".format(poort)
        self.koekjes = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(CookieJar()))

    def verzoek(self, pad, gegevens=None, kopje=True):
        if gegevens is None:
            verzoek = urllib.request.Request(self.basis + pad)
        else:
            kop = {"Content-Type": "application/json"}
            if kopje:
                kop["X-Speelhal"] = "1"
            verzoek = urllib.request.Request(self.basis + pad, data=json.dumps(gegevens).encode(), method="POST", headers=kop)
        try:
            with self.koekjes.open(verzoek, timeout=10) as antwoord:
                return antwoord.status, json.load(antwoord)
        except urllib.error.HTTPError as fout:
            return fout.code, json.load(fout)

    def pagina(self, pad):
        with self.koekjes.open(self.basis + pad, timeout=10) as antwoord:
            return antwoord.status, antwoord.read().decode("utf-8", "replace")


class SpeelhalToets(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        server.maak_tabellen()
        cls.httpd = ThreadingHTTPServer(("127.0.0.1", 0), server.Handler)
        threading.Thread(target=cls.httpd.serve_forever, daemon=True).start()

    @classmethod
    def tearDownClass(cls):
        cls.httpd.shutdown()

    def klant(self):
        return Klant(self.httpd.server_address[1])

    def log_in(self, naam="baas", wachtwoord=WACHTWOORD):
        klant = self.klant()
        status, uit = klant.verzoek("/api/inloggen", {"naam": naam, "wachtwoord": wachtwoord})
        self.assertEqual(status, 200, uit)
        return klant

    # ---------------------------------------------------------- 01-05 spellen
    def test_01_spellen_zijn_gevonden_en_kloppen(self):
        status, uit = self.klant().verzoek("/api/spellen")
        self.assertEqual(status, 200)
        self.assertGreaterEqual(len(uit["spellen"]), 18, "minstens achttien spellen")
        for spel in uit["spellen"]:
            self.assertEqual(spel["id"], os.path.basename(os.path.join(WORTEL, "games", spel["id"])))
            self.assertIn(spel["soort"], server.SOORTEN)
            self.assertIn(spel["scoreSoort"], server.SCORESOORTEN)
            self.assertTrue(os.path.isfile(os.path.join(WORTEL, "games", spel["id"], "spel.js")))
            self.assertTrue(spel["naam"] and spel["uitleg"], spel["id"])

    def test_02_elke_spelpagina_wordt_getekend(self):
        for spel in server.lees_spellen():
            status, pagina = self.klant().pagina("/spel/{}/".format(spel["id"]))
            self.assertEqual(status, 200, spel["id"])
            for kenmerk in ("hud-score", "hud-opnieuw", "/speelhal-spel.js", "/schil.js", html.escape(spel["naam"])):
                self.assertIn(kenmerk, pagina, "{} mist {}".format(spel["id"], kenmerk))

    def test_03_een_spel_dat_niet_bestaat(self):
        klant = self.klant()
        self.assertEqual(klant.verzoek("/api/ranglijst?spel=onzin")[0], 404)
        with self.assertRaises(urllib.error.HTTPError) as gevangen:
            klant.pagina("/spel/onzin/")
        self.assertEqual(gevangen.exception.code, 404)

    def test_04_pad_buiten_de_spelmap_wordt_geweigerd(self):
        klant = self.klant()
        with self.assertRaises(urllib.error.HTTPError) as gevangen:
            klant.pagina("/spel/slangen/%2e%2e%2f%2e%2e%2fengine%2fserver.py")
        self.assertIn(gevangen.exception.code, (403, 404))

    def test_05_de_site_bestanden_komen_erbij(self):
        klant = self.klant()
        for pad in ("/portal.css", "/portal.js", "/spel.css", "/schil.js", "/speelhal-spel.js", "/"):
            self.assertEqual(klant.pagina(pad)[0], 200, pad)

    # ---------------------------------------------------------- 06-14 accounts
    def test_06_eerste_account_is_beheerder(self):
        status, uit = self.klant().verzoek("/api/registreer", {"naam": "baas", "wachtwoord": WACHTWOORD})
        self.assertEqual(status, 200, uit)
        self.assertEqual(uit["rol"], "beheerder")
        self.assertTrue(uit["nieuw"])

    def test_07_tweede_account_is_speler(self):
        status, uit = self.klant().verzoek("/api/registreer", {"naam": "speler", "wachtwoord": WACHTWOORD})
        self.assertEqual(status, 200, uit)
        self.assertEqual(uit["rol"], "speler")

    def test_08_korte_naam_en_kort_wachtwoord(self):
        klant = self.klant()
        self.assertEqual(klant.verzoek("/api/registreer", {"naam": "ab", "wachtwoord": WACHTWOORD})[0], 400)
        self.assertEqual(klant.verzoek("/api/registreer", {"naam": "goedenamen", "wachtwoord": "kort"})[0], 400)

    def test_09_dubbele_naam(self):
        self.assertEqual(self.klant().verzoek("/api/registreer", {"naam": "baas", "wachtwoord": WACHTWOORD})[0], 409)

    def test_10_inloggen_met_fout_wachtwoord(self):
        self.assertEqual(self.klant().verzoek("/api/inloggen", {"naam": "baas", "wachtwoord": "fout"})[0], 401)

    def test_11_zonder_kopje_geen_schrijfactie(self):
        klant = self.log_in()
        self.assertEqual(klant.verzoek("/api/uitslag", {"spel": "slangen", "score": 5}, kopje=False)[0], 400)

    def test_12_niet_ingelogd_geen_uitslag(self):
        self.assertEqual(self.klant().verzoek("/api/uitslag", {"spel": "slangen", "score": 5})[0], 401)

    def test_13_ik_weet_wie_er_is_ingelogd(self):
        self.assertEqual(self.klant().verzoek("/api/ik")[1]["ingelogd"], False)
        klant = self.log_in()
        uit = klant.verzoek("/api/ik")[1]
        self.assertTrue(uit["ingelogd"])
        self.assertEqual(uit["naam"], "baas")
        self.assertEqual(uit["rol"], "beheerder")

    def test_14_uitloggen_maakt_de_sessie_ongeldig(self):
        klant = self.log_in("speler")
        self.assertTrue(klant.verzoek("/api/ik")[1]["ingelogd"])
        klant.verzoek("/api/uitloggen", {})
        self.assertFalse(klant.verzoek("/api/ik")[1]["ingelogd"])

    # ---------------------------------------------------------- 15-17 bijhouden
    def test_15_uitslagen_worden_bijgehouden(self):
        klant = self.log_in()
        status, eerste = klant.verzoek("/api/uitslag", {"spel": "slangen", "score": 100, "tijdMs": 60000, "gewonnen": False})
        self.assertEqual(status, 200, eerste)
        self.assertTrue(eerste["vordering"]["record"], "het eerste potje is meteen een record")
        self.assertEqual(eerste["vordering"]["beste_score"], 100)

        status, tweede = klant.verzoek("/api/uitslag", {"spel": "slangen", "score": 40, "tijdMs": 30000})
        self.assertEqual(status, 200)
        self.assertFalse(tweede["vordering"]["record"], "slangen telt punten: een lagere score is geen record")
        self.assertEqual(tweede["vordering"]["beste_score"], 100, "de hoogste score blijft staan")
        self.assertEqual(tweede["vordering"]["beste_tijd_ms"], 30000, "de snelste tijd blijft staan")
        self.assertEqual(tweede["vordering"]["gespeeld"], 2)

        status, overzicht = klant.verzoek("/api/overzicht")
        self.assertEqual(status, 200)
        self.assertEqual(overzicht["potjes"], 2)
        self.assertEqual(len(overzicht["vorderingen"]), 1)
        self.assertEqual(overzicht["vorderingen"][0]["naam"], "Slangen")
        self.assertTrue(any(p["code"] == "eerste_stap" and p["gehaald"] for p in overzicht["prestaties"]))
        self.assertTrue(any(p["code"] == "vijf_spellen" and not p["gehaald"] for p in overzicht["prestaties"]))

    def test_16_ranglijst_van_een_spel(self):
        klant = self.log_in("speler")
        klant.verzoek("/api/uitslag", {"spel": "slangen", "score": 500, "tijdMs": 20000})
        status, rang = self.klant().verzoek("/api/ranglijst?spel=slangen")
        self.assertEqual(status, 200)
        self.assertEqual(rang["ranglijst"][0]["naam"], "speler")
        self.assertEqual(rang["ranglijst"][0]["beste_score"], 500)

    def test_17_bijhouden_van_tijd_en_zetten_kiest_de_juiste_maat(self):
        klant = self.log_in()
        # Mijnenveger telt tijd: de laagste tijd is daar de beste.
        klant.verzoek("/api/uitslag", {"spel": "mijnenveger", "score": 100, "tijdMs": 90000, "gewonnen": True})
        klant.verzoek("/api/uitslag", {"spel": "mijnenveger", "score": 100, "tijdMs": 45000, "gewonnen": True})
        status, rang = self.klant().verzoek("/api/ranglijst?spel=mijnenveger")
        self.assertEqual(rang["scoreSoort"], "tijd")
        self.assertEqual(rang["ranglijst"][0]["beste_tijd_ms"], 45000)

    # ---------------------------------------------------------- 18-20 beheer
    def test_18_beheer_alleen_voor_de_beheerder(self):
        speler = self.log_in("speler")
        self.assertEqual(speler.verzoek("/api/beheer/overzicht")[0], 403)
        self.assertEqual(speler.verzoek("/api/beheer/update", {})[0], 403)
        self.assertEqual(self.klant().verzoek("/api/beheer/overzicht")[0], 401)

    def test_19_beheerder_ziet_gebruikers_en_kan_wachtwoord_zetten(self):
        klant = self.log_in()
        status, uit = klant.verzoek("/api/beheer/overzicht")
        self.assertEqual(status, 200)
        self.assertEqual(uit["spellen"], len(server.lees_spellen()))
        self.assertEqual(uit["versie"], server.versie())
        namen = [g["naam"] for g in uit["gebruikers"]]
        self.assertIn("baas", namen)
        self.assertIn("speler", namen)
        self.assertTrue(all("hash" not in g and "zout" not in g for g in uit["gebruikers"]), "geen wachtwoorden in het antwoord")

        self.assertEqual(klant.verzoek("/api/beheer/wachtwoord", {"naam": "speler", "wachtwoord": "nieuw12345"})[0], 200)
        nieuw = self.klant()
        self.assertEqual(nieuw.verzoek("/api/inloggen", {"naam": "speler", "wachtwoord": "nieuw12345"})[0], 200)
        self.assertEqual(nieuw.verzoek("/api/inloggen", {"naam": "speler", "wachtwoord": WACHTWOORD})[0], 401)
        self.assertEqual(klant.verzoek("/api/beheer/rol", {"naam": "baas", "rol": "speler"})[0], 400, "eigen rol niet weghalen")
        self.assertEqual(klant.verzoek("/api/beheer/verwijder", {"naam": "baas"})[0], 400, "zichzelf niet weghalen")

    def test_20_bijwerken_zonder_git_faalt_netjes(self):
        with unittest.mock.patch.object(server.subprocess, "run") as nep:
            nep.return_value.returncode = 128
            nep.return_value.stdout = ""
            nep.return_value.stderr = "fatal: not a git repository"
            uit = server.werk_bij()
        self.assertFalse(uit["ok"])
        self.assertIn("mislukte", uit["uitleg"])

    def test_21_versie_en_bestanden(self):
        self.assertEqual(server.versie(), open(os.path.join(WORTEL, "version.txt")).read().strip())
        for pad in ("web/index.html", "web/portal.css", "web/portal.js", "web/spel.js", "web/schil.js",
                    "web/spel.css", "version.txt", "engine/server.py", "README.md"):
            self.assertTrue(os.path.isfile(os.path.join(WORTEL, pad)), pad)


if __name__ == "__main__":
    unittest.main(verbosity=2)
