#!/usr/bin/env python3
# Toetsen voor de spellenmaker. Draaien: python3 tests/test_spellenmaker.py
#
# De spellenmaker maakt spellen zonder dat er een model aan te pas komt. Deze
# toetsen controleren per sjabloon dat de uitvoer klopt: een geldige spel.json,
# een spel.js dat de speelhal aanspreekt, en geen half werk.
import json
import os
import re
import sys
import unittest

WORTEL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(WORTEL, "engine"))
import spellenmaker  # noqa: E402

SOORTEN = ("arcade", "puzzel", "woord", "bord", "kaart", "denken", "getal")
SCORESOORTEN = ("punten", "tijd", "zetten", "gewonnen")

VOORBEELDEN = {
    "vragen": {"naam": "Proefquiz", "vragen": "Wat is 2+2? | 4 | 3 | 5\nHoofdstad van Nederland? | Amsterdam | Utrecht"},
    "memory": {"naam": "Proefmemory", "paren": "🍎 | appel\n🍌 | banaan\n🐶 | hond", "kolommen": "3"},
    "raden": {"naam": "Proefraden", "woorden": "APPEL | een vrucht\nFIETS | iets met wielen", "levens": "8"},
    "sommen": {"naam": "Proefsommen", "bewerking": "keer", "hoogste": "10", "aantal": "6"},
}


class SpellenmakerToets(unittest.TestCase):
    def test_elk_sjabloon_maakt_een_geldig_spel(self):
        for soort, gegevens in VOORBEELDEN.items():
            with self.subTest(soort=soort):
                spel, js = spellenmaker.maak(soort, gegevens)
                self.assertEqual(spel["id"], spellenmaker.veilige_id(spel["naam"]))
                self.assertTrue(spel["naam"])
                self.assertIn(spel["soort"], SOORTEN)
                self.assertIn(spel["scoreSoort"], SCORESOORTEN)
                self.assertTrue(spel["uitleg"], "een spel hoort een uitleg te hebben")
                self.assertGreater(len(js), 500, "een spel hoort echt code te zijn")

    def test_het_spel_praat_met_de_speelhal(self):
        for soort, gegevens in VOORBEELDEN.items():
            with self.subTest(soort=soort):
                _, js = spellenmaker.maak(soort, gegevens)
                self.assertIn("Speelhal.klaar(", js)
                self.assertIn("Speelhal.bezig(", js)
                self.assertIn("spelOpnieuw", js)

    def test_de_maker_gebruikt_geen_verboden_middelen(self):
        # Dezelfde regels als elk ander spel: geen opslag, geen netwerk, geen popups.
        for soort, gegevens in VOORBEELDEN.items():
            with self.subTest(soort=soort):
                _, js = spellenmaker.maak(soort, gegevens)
                for verboden in ("localStorage", "sessionStorage", "fetch(", "XMLHttpRequest",
                                 "alert(", "confirm(", "prompt("):
                    self.assertNotIn(verboden, js, "{} mag geen {} gebruiken".format(soort, verboden))

    def test_de_invoer_komt_in_het_spel_terecht(self):
        _, js = spellenmaker.maak("vragen", VOORBEELDEN["vragen"])
        self.assertIn("Amsterdam", js)
        self.assertIn("Wat is 2+2?", js)
        _, js2 = spellenmaker.maak("raden", VOORBEELDEN["raden"])
        self.assertIn("APPEL", js2)
        self.assertIn("iets met wielen", js2)

    def test_sommen_kloppen(self):
        spel, js = spellenmaker.maak("sommen", {"naam": "Tafels", "bewerking": "keer", "hoogste": "10", "aantal": "8"})
        sommen = json.loads(re.search(r"var SOMMEN = (\[.*?\]);", js, re.S).group(1))
        self.assertEqual(len(sommen), 8)
        for som in sommen:
            self.assertEqual(som["a"] * som["b"], som["uit"], "keer-som moet kloppen")
            self.assertLessEqual(max(som["a"], som["b"]), 10)

    def test_een_somsoort_die_niet_bestaat_wordt_erbij(self):
        # Een onbekende bewerking valt terug op plus in plaats van te klappen.
        _, js = spellenmaker.maak("sommen", {"naam": "Terugval", "bewerking": "dansen", "aantal": "4"})
        sommen = json.loads(re.search(r"var SOMMEN = (\[.*?\]);", js, re.S).group(1))
        self.assertTrue(all(s["teken"] == "+" for s in sommen))

    def test_een_leeg_formulier_geeft_een_nette_fout(self):
        for soort, veld in (("vragen", "vragen"), ("memory", "paren"), ("raden", "woorden")):
            with self.subTest(soort=soort):
                with self.assertRaises(ValueError):
                    spellenmaker.maak(soort, {"naam": "Leeg", veld: "   \n  \n"})

    def test_een_onbekend_sjabloon_wordt_geweigerd(self):
        with self.assertRaises(ValueError):
            spellenmaker.maak("bestaat-niet", {"naam": "Niets"})

    def test_de_mapnaam_is_veilig(self):
        self.assertEqual(spellenmaker.veilige_id("Tom's Grote Quiz!"), "toms-grote-quiz")
        self.assertEqual(spellenmaker.veilige_id("  ...  "), "spel")
        self.assertTrue(spellenmaker.veilige_id("../../etc/passwd").startswith("etc"))

    def test_de_invoer_wordt_bewaard(self):
        import tempfile
        map_ = tempfile.mkdtemp(prefix="spellenmaker-toets-")
        gegevens = {"soort": "vragen", "naam": "Bewaard", "vragen": "Vraag? | ja | nee"}
        spel, js = spellenmaker.maak("vragen", gegevens)
        spellenmaker.schrijf(spel, js, map_, dict(gegevens, soort="vragen", id=spel["id"]))
        self.assertTrue(os.path.isfile(os.path.join(map_, spel["id"], "spel.js")))
        self.assertTrue(os.path.isfile(os.path.join(map_, spel["id"], "spel.json")))
        # de ingevulde gegevens blijven erbij, zodat het spel later aan te passen is
        bewaard = json.load(open(os.path.join(map_, spel["id"], "maak.json"), encoding="utf-8"))
        self.assertEqual(bewaard["soort"], "vragen")
        self.assertEqual(bewaard["gegevens"]["vragen"], "Vraag? | ja | nee")

    def test_de_controle_keurt_een_goed_spel_goed(self):
        import tempfile
        map_ = tempfile.mkdtemp(prefix="spellenmaker-toets-")
        spel, js = spellenmaker.maak("vragen", VOORBEELDEN["vragen"])
        spellenmaker.schrijf(spel, js, map_, dict(VOORBEELDEN["vragen"], soort="vragen", id=spel["id"]))
        self.assertEqual(spellenmaker.controleer(os.path.join(map_, spel["id"]), spel, js), [])

    def test_de_controle_ziet_een_spel_zonder_score(self):
        spel, _ = spellenmaker.maak("vragen", VOORBEELDEN["vragen"])
        fouten = spellenmaker.controleer("", spel, "var x = 1;")
        self.assertTrue(any("score" in fout for fout in fouten))

    # ---- de opdrachtregel: dit is hoe de maker (en Hermes) de tool gebruikt

    def test_de_opdrachtregel_maakt_een_spel(self):
        import tempfile
        uit = tempfile.mkdtemp(prefix="spellenmaker-uit-")
        with tempfile.NamedTemporaryFile("w", suffix=".txt", delete=False, encoding="utf-8") as f:
            f.write(VOORBEELDEN["vragen"]["vragen"])
            bron = f.name
        try:
            code = spellenmaker.main(["maak", "--soort", "vragen", "--naam", "Toetsquiz",
                                      "--bestand", bron, "--uit", uit])
            self.assertEqual(code, 0)
            self.assertTrue(os.path.isfile(os.path.join(uit, "toetsquiz", "spel.json")))
            self.assertTrue(os.path.isfile(os.path.join(uit, "toetsquiz", "spel.js")))
        finally:
            os.unlink(bron)

    def test_de_opdrachtregel_maakt_een_plan_in_een_keer(self):
        import tempfile
        uit = tempfile.mkdtemp(prefix="spellenmaker-uit-")
        with tempfile.TemporaryDirectory() as vak:
            with open(os.path.join(vak, "dieren.txt"), "w", encoding="utf-8") as f:
                f.write("Welk dier blaft? | de hond | de kat | de koe\n")
            plan = [
                {"soort": "vragen", "naam": "Dierenquiz", "bestand": "dieren.txt"},
                {"soort": "sommen", "naam": "Tafels van 7", "bewerking": "keer", "hoogste": 10, "aantal": 6},
            ]
            pad = os.path.join(vak, "plan.json")
            with open(pad, "w", encoding="utf-8") as f:
                json.dump(plan, f)
            self.assertEqual(spellenmaker.main(["plan", pad, "--uit", uit]), 0)
            self.assertEqual(sorted(os.listdir(uit)), ["dierenquiz", "tafels-van-7"])

    def test_de_opdrachtregel_weigert_overschrijven_zonder_kracht(self):
        import tempfile
        uit = tempfile.mkdtemp(prefix="spellenmaker-uit-")
        twee = ["maak", "--soort", "sommen", "--naam", "Tafels", "--aantal", "5", "--uit", uit]
        self.assertEqual(spellenmaker.main(twee), 0)
        self.assertEqual(spellenmaker.main(twee), 1, "zonder --kracht mag een spel niet overschreven worden")
        self.assertEqual(spellenmaker.main(twee + ["--kracht"]), 0)

    def test_de_opdrachtregel_is_droog_te_gebruiken(self):
        import tempfile
        uit = tempfile.mkdtemp(prefix="spellenmaker-uit-")
        code = spellenmaker.main(["maak", "--soort", "sommen", "--naam", "Droog", "--aantal", "4",
                                  "--uit", uit, "--droog"])
        self.assertEqual(code, 0)
        self.assertEqual(os.listdir(uit), [], "met --droog mag er niets geschreven worden")

    def test_een_onbekende_soort_op_de_opdrachtregel_geeft_een_fout(self):
        with self.assertRaises(SystemExit):
            spellenmaker.main(["maak", "--soort", "bestaat-niet", "--naam", "Niets"])

    def test_alle_sjablonen_hebben_een_formulier(self):
        for soort, sjabloon in spellenmaker.SJABLONEN.items():
            with self.subTest(soort=soort):
                self.assertTrue(sjabloon["titel"])
                self.assertTrue(sjabloon["uitleg"])
                namen = [v["naam"] for v in sjabloon["velden"]]
                self.assertIn("naam", namen)
                # De naam van een veld mag nooit "soort" zijn: dat is de sleutel
                # waarmee de server het sjabloon kiest.
                self.assertNotIn("soort", namen)


if __name__ == "__main__":
    unittest.main(verbosity=2)
