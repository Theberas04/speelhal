#!/usr/bin/env python3
"""De spellenmaker: zelf spellen maken zonder dat er een AI aan te pas komt.

Elk sjabloon hier is een gewoon programma: je vult een formulier in en dit
bestand maakt daar een compleet spel van (spel.json + spel.js). Geen model, geen
internet, geen verrassingen -- dezelfde invoer geeft altijd hetzelfde spel.

De spellen die de maker schrijft komen in `games-eigen/` te staan, niet in
`games/`. Dat is met opzet: `games/` hoort bij de site en wordt bij het bijwerken
van GitHub overschreven, `games-eigen/` is van de eigenaar en blijft staan.

Gebruik:  python3 engine/spellenmaker.py --lijst
"""
import json
import os
import random
import re
import shutil
import subprocess
import sys

WORTEL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# ------------------------------------------------------------------ hulpjes


def veilige_id(naam):
    """Van een naam een mapnaam maken: alleen letters, cijfers en streepjes."""
    schoon = naam.strip().lower()
    for oud, nieuw in ((" ", "-"), ("_", "-"), ("'", ""), ("\"", ""), ("/", "-"), (".", "")):
        schoon = schoon.replace(oud, nieuw)
    schoon = re.sub(r"[^a-z0-9\-]+", "", schoon)
    schoon = re.sub(r"-{2,}", "-", schoon).strip("-")
    return schoon or "spel"


def regels(tekst):
    """Een tekstvak omzetten in een lijst schone regels."""
    return [r.strip() for r in (tekst or "").replace("\r", "").split("\n") if r.strip()]


def splits(regel, aantal=None):
    """Een regel splitsen op | en de stukken schoonmaken."""
    stukken = [s.strip() for s in regel.split("|")]
    if aantal is not None:
        while len(stukken) < aantal:
            stukken.append("")
        stukken = stukken[:aantal]
    return stukken


def getal(waarde, standaard, laag, hoog):
    try:
        n = int(str(waarde).strip())
    except (TypeError, ValueError):
        return standaard
    return max(laag, min(hoog, n))


# ------------------------------------------------------------------ sjablonen
# Elk sjabloon levert een dict met "spel" (spel.json) en "js" (spel.js).

STIJL = ""  # de stijl van de gemaakte spellen staat in web/spel.css (klassen met eigen-)


def _spel(spel_id, naam, soort, icoon, uitleg, besturing, scoresoort):
    return {
        "id": spel_id,
        "naam": naam,
        "soort": soort,
        "icoon": icoon,
        "uitleg": uitleg,
        "besturing": besturing,
        "scoreSoort": scoresoort,
    }


def sjabloon_vragen(gegevens, spel_id):
    """Een quiz: elke regel is 'vraag | goed antwoord | fout | fout | fout'."""
    vragen = []
    for regel in regels(gegevens.get("vragen")):
        stukken = splits(regel)
        if len(stukken) < 3:
            continue
        vraag, antwoorden = stukken[0], [s for s in stukken[1:] if s]
        if not vraag or len(antwoorden) < 2:
            continue
        vragen.append({"vraag": vraag, "antwoorden": antwoorden[:4]})
    if not vragen:
        raise ValueError("Vul minstens één vraag in, in de vorm: vraag | goed antwoord | fout | fout")
    naam = gegevens.get("naam") or "Mijn quiz"
    js = """
(function () {
  "use strict";
  document.body.setAttribute("data-eigen-stijl", "");
  var VRAGEN = __VRAGEN__;
  var vlak = document.getElementById("vlak");
  vlak.innerHTML = '<div class="eigen-vlak"><div class="eigen-paneel">' +
    '<p class="eigen-vraag" id="vraag"></p><div id="antwoorden"></div>' +
    '<p class="klad" id="stand"></p></div></div>';
  var vraagvak = document.getElementById("vraag");
  var antwoordvak = document.getElementById("antwoorden");
  var stand = document.getElementById("stand");
  var i = 0, goed = 0, klaar = false;

  function toon() {
    var v = VRAGEN[i];
    vraagvak.textContent = v.vraag;
    stand.textContent = "Vraag " + (i + 1) + " van " + VRAGEN.length + " - goed: " + goed;
    antwoordvak.innerHTML = "";
    var orde = v.antwoorden.map(function (a, n) { return { tekst: a, goed: n === 0 }; });
    for (var k = orde.length - 1; k > 0; k--) { var r = Math.floor(Math.random() * (k + 1)); var t = orde[k]; orde[k] = orde[r]; orde[r] = t; }
    orde.forEach(function (a) {
      var knop = document.createElement("button");
      knop.className = "eigen-antwoord"; knop.type = "button"; knop.textContent = a.tekst;
      knop.addEventListener("click", function () { kies(knop, a.goed); });
      antwoordvak.appendChild(knop);
    });
  }
  function kies(knop, isGoed) {
    if (klaar) return;
    knop.classList.add(isGoed ? "eigen-goed" : "eigen-fout");
    if (isGoed) { goed++; Speelhal.bezig(goed); }
    klaar = true;
    window.setTimeout(function () {
      klaar = false; i++;
      if (i >= VRAGEN.length) { einde(); return; }
      toon();
    }, isGoed ? 700 : 1300);
  }
  function einde() {
    vraagvak.textContent = "Klaar!";
    antwoordvak.innerHTML = "";
    stand.innerHTML = "Je had <b>" + goed + "</b> van de " + VRAGEN.length + " goed." +
      (goed === VRAGEN.length ? " <span class='eigen-goed'>Alles goed!</span>" : "");
    Speelhal.klaar({ score: goed, gewonnen: goed > VRAGEN.length / 2, detail: goed + " van " + VRAGEN.length });
  }
  window.spelOpnieuw = function () { i = 0; goed = 0; klaar = false; Speelhal.klaar = Speelhal.klaar; toon(); };
  if (!VRAGEN.length) { vraagvak.textContent = "Dit spel heeft nog geen vragen."; return; }
  toon();
})();
""".replace("__VRAGEN__", json.dumps(vragen, ensure_ascii=False, indent=1))
    spel = _spel(spel_id, naam, "denken", gegevens.get("icoon") or "❓",
                 gegevens.get("uitleg") or "Kies bij elke vraag het goede antwoord.",
                 ["muis", "vinger"], "punten")
    return spel, js


def sjabloon_memory(gegevens, spel_id):
    """Memory: elke regel is 'teken | naam' (de naam mag je weglaten)."""
    paren = []
    for regel in regels(gegevens.get("paren")):
        stukken = splits(regel, 2)
        if not stukken[0]:
            continue
        paren.append({"teken": stukken[0], "naam": stukken[1] or stukken[0]})
    if not paren:
        raise ValueError("Vul minstens één paar in, in de vorm: teken | naam")
    naam = gegevens.get("naam") or "Mijn memory"
    kolommen = getal(gegevens.get("kolommen"), 4, 2, 8)
    js = """
(function () {
  "use strict";
  document.body.setAttribute("data-eigen-stijl", "");
  var PAREN = __PAREN__;
  var KOLOMMEN = __KOLOMMEN__;
  var vlak = document.getElementById("vlak");
  vlak.innerHTML = '<div class="eigen-vlak"><div class="eigen-paneel">' +
    '<p class="klad" id="stand"></p><div class="eigen-kaarten" id="raster"></div></div></div>';
  var raster = document.getElementById("raster");
  var stand = document.getElementById("stand");
  raster.style.gridTemplateColumns = "repeat(" + KOLOMMEN + ", 1fr)";
  var kaarten = [], open = [], zetten = 0, gevonden = 0, bezig = false;

  function nieuw() {
    kaarten = [];
    PAREN.forEach(function (p, n) {
      kaarten.push({ paar: n, teken: p.teken, naam: p.naam });
      kaarten.push({ paar: n, teken: p.teken, naam: p.naam });
    });
    for (var k = kaarten.length - 1; k > 0; k--) { var r = Math.floor(Math.random() * (k + 1)); var t = kaarten[k]; kaarten[k] = kaarten[r]; kaarten[r] = t; }
    open = []; zetten = 0; gevonden = 0; bezig = false;
    teken();
    Speelhal.bezig(0);
  }
  function teken() {
    raster.innerHTML = "";
    stand.textContent = "Zetten: " + zetten + " - paren: " + gevonden + " van " + PAREN.length;
    kaarten.forEach(function (k, n) {
      var vak = document.createElement("div");
      vak.className = "eigen-kaart" + (k.weg ? " weg" : (k.open ? " open" : ""));
      vak.textContent = k.open ? k.teken : "?";
      vak.addEventListener("click", function () { klik(n); });
      raster.appendChild(vak);
    });
  }
  function klik(n) {
    if (bezig) return;
    var k = kaarten[n];
    if (k.open || k.weg) return;
    k.open = true; open.push(n); teken();
    if (open.length < 2) return;
    zetten++;
    var a = kaarten[open[0]], b = kaarten[open[1]];
    if (a.paar === b.paar) {
      a.weg = true; b.weg = true; gevonden++; open = [];
      Speelhal.bezig(gevonden);
      teken();
      if (gevonden === PAREN.length) {
        stand.innerHTML = "Alles gevonden in <b>" + zetten + "</b> zetten!";
        Speelhal.klaar({ score: Math.max(0, PAREN.length * 10 - zetten), zetten: zetten, gewonnen: true });
      }
    } else {
      bezig = true;
      window.setTimeout(function () {
        a.open = false; b.open = false; open = []; bezig = false; teken();
      }, 800);
    }
  }
  window.spelOpnieuw = nieuw;
  if (!PAREN.length) { stand.textContent = "Dit spel heeft nog geen paren."; return; }
  nieuw();
})();
""".replace("__PAREN__", json.dumps(paren, ensure_ascii=False, indent=1)).replace("__KOLOMMEN__", str(kolommen))
    spel = _spel(spel_id, naam, "denken", gegevens.get("icoon") or "🃏",
                 gegevens.get("uitleg") or "Draai twee kaartjes om en zoek de paren bij elkaar.",
                 ["muis", "vinger"], "zetten")
    return spel, js


def sjabloon_raden(gegevens, spel_id):
    """Woorden raden: elke regel is 'woord | hint'."""
    woorden = []
    for regel in regels(gegevens.get("woorden")):
        stukken = splits(regel, 2)
        woord = re.sub(r"[^A-Za-z]", "", stukken[0]).upper()
        if not woord:
            continue
        woorden.append({"woord": woord, "hint": stukken[1] or ""})
    if not woorden:
        raise ValueError("Vul minstens één woord in, in de vorm: woord | hint")
    naam = gegevens.get("naam") or "Mijn woorden raden"
    levens = getal(gegevens.get("levens"), 10, 3, 15)
    js = """
(function () {
  "use strict";
  document.body.setAttribute("data-eigen-stijl", "");
  var WOORDEN = __WOORDEN__;
  var LEVENS = __LEVENS__;
  var LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  var vlak = document.getElementById("vlak");
  vlak.innerHTML = '<div class="eigen-vlak"><div class="eigen-paneel">' +
    '<p class="klad" id="hint"></p><div class="eigen-woord" id="woord"></div>' +
    '<p class="klad" id="stand"></p><div class="eigen-letters" id="eigen-letters"></div></div></div>';
  var hintvak = document.getElementById("hint");
  var woordvak = document.getElementById("woord");
  var stand = document.getElementById("stand");
  var lettervak = document.getElementById("eigen-letters");
  var i = 0, goed = 0, fout = 0, geweest = {}, klaar = false;

  function toon() {
    var w = WOORDEN[i];
    hintvak.textContent = w.hint ? "Hint: " + w.hint : "";
    stand.textContent = "Woord " + (i + 1) + " van " + WOORDEN.length + " - fout: " + fout + " van " + LEVENS;
    woordvak.innerHTML = "";
    w.woord.split("").forEach(function (c) {
      var vak = document.createElement("span");
      vak.textContent = geweest[c] || (c === " " ? " " : "");
      woordvak.appendChild(vak);
    });
    lettervak.innerHTML = "";
    LETTERS.forEach(function (c) {
      var knop = document.createElement("button");
      knop.className = "eigen-letter" + (geweest[c] !== undefined ? " geweest" : "");
      knop.type = "button"; knop.textContent = c;
      knop.addEventListener("click", function () { raad(c); });
      lettervak.appendChild(knop);
    });
  }
  function raad(c) {
    if (klaar || geweest[c] !== undefined) return;
    var w = WOORDEN[i];
    geweest[c] = w.woord.indexOf(c) >= 0;
    if (!geweest[c]) fout++;
    toon();
    var gedaan = w.woord.split("").every(function (x) { return x === " " || geweest[x] === true; });
    if (gedaan) {
      goed++; Speelhal.bezig(goed); klaar = true;
      window.setTimeout(function () { klaar = false; i++; if (i >= WOORDEN.length) { einde(); return; } fout = 0; geweest = {}; toon(); }, 700);
    } else if (fout >= LEVENS) {
      klaar = true;
      stand.innerHTML = "Helaas, het woord was <b>" + w.woord + "</b>.";
      window.setTimeout(function () { klaar = false; i++; if (i >= WOORDEN.length) { einde(); return; } fout = 0; geweest = {}; toon(); }, 1800);
    }
  }
  function einde() {
    hintvak.textContent = "Klaar!";
    woordvak.innerHTML = ""; lettervak.innerHTML = "";
    stand.innerHTML = "Je raadde <b>" + goed + "</b> van de " + WOORDEN.length + " woorden.";
    Speelhal.klaar({ score: goed, gewonnen: goed > WOORDEN.length / 2 });
  }
  window.spelOpnieuw = function () { i = 0; goed = 0; fout = 0; geweest = {}; klaar = false; toon(); };
  if (!WOORDEN.length) { hintvak.textContent = "Dit spel heeft nog geen woorden."; return; }
  toon();
})();
""".replace("__WOORDEN__", json.dumps(woorden, ensure_ascii=False, indent=1)).replace("__LEVENS__", str(levens))
    spel = _spel(spel_id, naam, "woord", gegevens.get("icoon") or "🔤",
                 gegevens.get("uitleg") or "Raad het woord letter voor letter.",
                 ["muis", "vinger"], "punten")
    return spel, js


def maak_sommen(soort, tot, aantal, hoogste_som):
    """Rekenopgaven maken -- geen AI, gewoon rekenen."""
    sommen = []
    r = random.Random("speelhal-" + soort + "-" + str(tot))
    while len(sommen) < aantal:
        if soort == "plus":
            a = r.randint(1, tot); b = r.randint(1, tot - a) if tot - a >= 1 else 0
            sommen.append({"a": a, "b": b, "teken": "+", "uit": a + b})
        elif soort == "min":
            a = r.randint(2, tot); b = r.randint(1, a - 1)
            sommen.append({"a": a, "b": b, "teken": "-", "uit": a - b})
        elif soort == "keer":
            a = r.randint(2, max(2, hoogste_som)); b = r.randint(2, max(2, hoogste_som))
            sommen.append({"a": a, "b": b, "teken": "×", "uit": a * b})
        else:
            b = r.randint(2, max(2, hoogste_som)); uit = r.randint(2, max(2, hoogste_som))
            sommen.append({"a": b * uit, "b": b, "teken": ":", "uit": uit})
    return sommen


def sjabloon_sommen(gegevens, spel_id):
    soort = gegevens.get("bewerking") or "plus"
    if soort not in ("plus", "min", "keer", "deel"):
        soort = "plus"
    tot = getal(gegevens.get("tot"), 100, 10, 10000)
    aantal = getal(gegevens.get("aantal"), 15, 5, 50)
    hoogste = getal(gegevens.get("hoogste"), 12, 2, 100)
    sommen = maak_sommen(soort, tot, aantal, hoogste)
    naam = gegevens.get("naam") or "Mijn rekensommen"
    js = """
(function () {
  "use strict";
  document.body.setAttribute("data-eigen-stijl", "");
  var SOMMEN = __SOMMEN__;
  var vlak = document.getElementById("vlak");
  vlak.innerHTML = '<div class="eigen-vlak"><div class="eigen-paneel">' +
    '<p class="eigen-vraag" id="som"></p>' +
    '<div class="eigen-cijfers" id="knoppen"></div>' +
    '<p class="klad" id="stand"></p></div></div>';
  var somvak = document.getElementById("som");
  var knoppen = document.getElementById("knoppen");
  var stand = document.getElementById("stand");
  var i = 0, goed = 0, klaar = false;

  function kandidaten(uit) {
    var set = {};
    set[uit] = 1;
    var poging = 0;
    while (Object.keys(set).length < 4 && poging++ < 200) {
      var af = (Math.floor(Math.random() * 21) - 10);
      if (af === 0) af = 7;
      var k = uit + af;
      if (k >= 0) set[k] = 1;
    }
    var lijst = Object.keys(set).map(Number);
    for (var k = lijst.length - 1; k > 0; k--) { var r = Math.floor(Math.random() * (k + 1)); var t = lijst[k]; lijst[k] = lijst[r]; lijst[r] = t; }
    return lijst;
  }
  function toon() {
    var s = SOMMEN[i];
    somvak.textContent = s.a + " " + s.teken + " " + s.b + " = ?";
    stand.textContent = "Som " + (i + 1) + " van " + SOMMEN.length + " - goed: " + goed;
    knoppen.innerHTML = "";
    kandidaten(s.uit).forEach(function (k) {
      var knop = document.createElement("button");
      knop.type = "button"; knop.textContent = k;
      knop.addEventListener("click", function () { kies(knop, k === s.uit); });
      knoppen.appendChild(knop);
    });
  }
  function kies(knop, isGoed) {
    if (klaar) return;
    klaar = true;
    knop.style.background = isGoed ? "linear-gradient(180deg,#8fdc9b,#4aa862)" : "linear-gradient(180deg,#f0a09a,#d9645a)";
    if (isGoed) { goed++; Speelhal.bezig(goed); }
    window.setTimeout(function () {
      klaar = false; i++;
      if (i >= SOMMEN.length) { einde(); return; }
      toon();
    }, isGoed ? 600 : 1200);
  }
  function einde() {
    somvak.textContent = "Klaar!";
    knoppen.innerHTML = "";
    stand.innerHTML = "Je had <b>" + goed + "</b> van de " + SOMMEN.length + " goed.";
    Speelhal.klaar({ score: goed, gewonnen: goed > SOMMEN.length / 2 });
  }
  window.spelOpnieuw = function () { i = 0; goed = 0; klaar = false; toon(); };
  if (!SOMMEN.length) { somvak.textContent = "Dit spel heeft nog geen sommen."; return; }
  toon();
})();
""".replace("__SOMMEN__", json.dumps(sommen, ensure_ascii=False))
    spel = _spel(spel_id, naam, "getal", gegevens.get("icoon") or "➗",
                 gegevens.get("uitleg") or "Reken de som uit en kies het goede antwoord.",
                 ["muis", "vinger"], "punten")
    return spel, js


SJABLONEN = {
    "vragen": {
        "titel": "Vragenlijst (quiz)",
        "vakveld": "vragen",
        "uitleg": "Elke regel is een vraag, met daarachter het goede antwoord (eerst) en de foute antwoorden. "
                  "Zet streepjes tussen de stukken: vraag | goed | fout | fout | fout",
        "velden": [
            {"naam": "naam", "label": "Naam van het spel", "soort": "tekst", "standaard": "Mijn quiz"},
            {"naam": "icoon", "label": "Plaatje (één teken)", "soort": "tekst", "standaard": "❓", "kort": True},
            {"naam": "uitleg", "label": "Uitleg onder de titel", "soort": "tekst",
             "standaard": "Kies bij elke vraag het goede antwoord."},
            {"naam": "vragen", "label": "De vragen", "soort": "vak", "regels": 10,
             "voorbeeld": "Wat is de hoofdstad van Nederland? | Amsterdam | Rotterdam | Utrecht | Den Haag\n"
                          "Hoeveel poten heeft een spin? | 8 | 6 | 4 | 10"},
        ],
        "maak": sjabloon_vragen,
    },
    "memory": {
        "titel": "Memory (paren zoeken)",
        "vakveld": "paren",
        "uitleg": "Elke regel is een paar: het teken en (los, optioneel) de naam. "
                  "Je mag overal eigen tekens of plaatjes gebruiken.",
        "velden": [
            {"naam": "naam", "label": "Naam van het spel", "soort": "tekst", "standaard": "Mijn memory"},
            {"naam": "icoon", "label": "Plaatje (één teken)", "soort": "tekst", "standaard": "🃏", "kort": True},
            {"naam": "kolommen", "label": "Kaartjes naast elkaar", "soort": "getal", "standaard": 4},
            {"naam": "uitleg", "label": "Uitleg onder de titel", "soort": "tekst",
             "standaard": "Draai twee kaartjes om en zoek de paren bij elkaar."},
            {"naam": "paren", "label": "De paren", "soort": "vak", "regels": 10,
             "voorbeeld": "🍎 | appel\n🍌 | banaan\n🐶 | hond\n🚗 | auto"},
        ],
        "maak": sjabloon_memory,
    },
    "raden": {
        "titel": "Woorden raden (galgje)",
        "vakveld": "woorden",
        "uitleg": "Elke regel is een woord en (los, optioneel) een hint. Alleen letters tellen mee.",
        "velden": [
            {"naam": "naam", "label": "Naam van het spel", "soort": "tekst", "standaard": "Mijn woorden raden"},
            {"naam": "icoon", "label": "Plaatje (één teken)", "soort": "tekst", "standaard": "🔤", "kort": True},
            {"naam": "levens", "label": "Hoeveel fouten mag je maken?", "soort": "getal", "standaard": 10},
            {"naam": "uitleg", "label": "Uitleg onder de titel", "soort": "tekst",
             "standaard": "Raad het woord letter voor letter."},
            {"naam": "woorden", "label": "De woorden", "soort": "vak", "regels": 10,
             "voorbeeld": "APPEL | een vrucht, meestal rood of groen\nFIETS | je trapt erop\nREGENBOOG | zeven kleuren aan de lucht"},
        ],
        "maak": sjabloon_raden,
    },
    "sommen": {
        "titel": "Rekensommen",
        "uitleg": "De maker rekent zelf de sommen uit; je kiest alleen soort, grootte en aantal.",
        "velden": [
            {"naam": "naam", "label": "Naam van het spel", "soort": "tekst", "standaard": "Mijn rekensommen"},
            {"naam": "icoon", "label": "Plaatje (één teken)", "soort": "tekst", "standaard": "➗", "kort": True},
            {"naam": "bewerking", "label": "Soort sommen", "soort": "keuze",
             "keuzes": [["plus", "Erbij (plus)"], ["min", "Eraf (min)"], ["keer", "Keer (×)"], ["deel", "Delen (:)"]]},
            {"naam": "tot", "label": "Getallen tot (bij plus en min)", "soort": "getal", "standaard": 100},
            {"naam": "hoogste", "label": "Hoogste getal (bij keer en delen)", "soort": "getal", "standaard": 12},
            {"naam": "aantal", "label": "Hoeveel sommen", "soort": "getal", "standaard": 15},
        ],
        "maak": sjabloon_sommen,
    },
}


def maak(soort, gegevens):
    """Een spel maken. Geeft (spel.json, spel.js) terug."""
    if soort not in SJABLONEN:
        raise ValueError("Onbekend sjabloon: {}".format(soort))
    naam = (gegevens.get("naam") or SJABLONEN[soort]["velden"][0]["standaard"]).strip()
    spel_id = veilige_id(gegevens.get("id") or naam)
    spel, js = SJABLONEN[soort]["maak"](dict(gegevens, naam=naam), spel_id)
    return spel, js


def schrijf(spel, js, map_eigen, gegevens=None):
    """Het spel op schijf zetten. Eerst spel.js, dan spel.json (nooit half werk)."""
    doel = os.path.join(map_eigen, spel["id"])
    os.makedirs(doel, exist_ok=True)
    with open(os.path.join(doel, "spel.js"), "w", encoding="utf-8") as f:
        f.write(js)
    with open(os.path.join(doel, "spel.json"), "w", encoding="utf-8") as f:
        json.dump(spel, f, ensure_ascii=False, indent=2)
        f.write("\n")
    if gegevens is not None:
        # De invoer bewaren we erbij, zodat het spel later aan te passen is
        # zonder alles opnieuw te typen.
        with open(os.path.join(doel, "maak.json"), "w", encoding="utf-8") as f:
            json.dump({"soort": gegevens.get("soort"), "gegevens": gegevens}, f, ensure_ascii=False, indent=2)
            f.write("\n")
    return doel


def controleer(map_van_spel, spel, js):
    """Kijken of een gemaakt spel echt klopt. Geeft een lijst met fouten terug."""
    fouten = []
    for sleutel in ("id", "naam", "soort", "icoon", "uitleg", "besturing", "scoreSoort"):
        if not spel.get(sleutel):
            fouten.append("spel.json mist '{}'".format(sleutel))
    if spel.get("soort") not in ("arcade", "puzzel", "woord", "bord", "kaart", "denken", "getal"):
        fouten.append("soort '{}' bestaat niet".format(spel.get("soort")))
    for verboden in ("localStorage", "sessionStorage", "fetch(", "XMLHttpRequest", "alert(", "confirm(", "prompt("):
        if verboden in js:
            fouten.append("spel.js gebruikt {}, dat mag niet".format(verboden))
    if "Speelhal.klaar(" not in js:
        fouten.append("spel.js meldt de score niet aan de speelhal")
    js_pad = os.path.join(map_van_spel, "spel.js") if map_van_spel else ""
    if js_pad and os.path.isfile(js_pad) and shutil.which("node"):
        uit = subprocess.run(["node", "--check", js_pad], capture_output=True, text=True)
        if uit.returncode != 0:
            regel = (uit.stderr.strip().splitlines() or [""])
            fouten.append("spel.js is geen geldige JavaScript: {}".format(regel[0]))
    return fouten


def lees_plan(pad):
    """Een planbestand lezen: een lijst spellen, met de gegevens erin of in losse bestanden."""
    with open(pad, encoding="utf-8") as f:
        plan = json.load(f)
    if isinstance(plan, dict):
        plan = plan.get("spellen") or plan.get("games") or []
    basis = os.path.dirname(os.path.abspath(pad))
    spellen = []
    for stuk in plan:
        spec = dict(stuk)
        vakveld = SJABLONEN.get(spec.get("soort"), {}).get("vakveld")
        bron = spec.pop("bestand", None)
        if bron and vakveld:
            with open(os.path.join(basis, bron), encoding="utf-8") as f:
                spec[vakveld] = f.read()
        spellen.append(spec)
    return spellen


def maak_en_schrijf(spec, uit, droog=False, kracht=False, controleer_ook=True):
    """Eén spel maken en wegschrijven: (spel, doel, fouten)."""
    soort = spec.get("soort")
    if soort not in SJABLONEN:
        raise ValueError("onbekend sjabloon '{}' (kies uit: {})".format(soort, ", ".join(sorted(SJABLONEN))))
    spel, js = maak(soort, spec)
    doel = os.path.join(uit, spel["id"])
    if os.path.isdir(doel) and not kracht:
        raise ValueError("{} bestaat al (gebruik --kracht om te overschrijven)".format(spel["id"]))
    if not droog:
        schrijf(spel, js, uit, dict(spec, soort=soort, id=spel["id"]))
    # Narekenen kan pas als het spel op schijf staat (node leest het bestand).
    fouten = controleer(doel, spel, js) if controleer_ook else []
    return spel, doel, fouten


OPDRACHTVELDEN = {
    "naam": {"help": "naam van het spel"},
    "id": {"help": "mapnaam (standaard: van de naam gemaakt)"},
    "icoon": {"help": "een tekentje als plaatje"},
    "uitleg": {"help": "de regel onder de titel"},
    "bestand": {"help": "bestand met de regels (vraag | goed | fout | fout)"},
    "vak": {"help": "de regels meteen meegeven, met \\n ertussen"},
    "kolommen": {"help": "memory: kaartjes naast elkaar", "type": int},
    "levens": {"help": "woorden raden: hoeveel fouten mag je maken", "type": int},
    "bewerking": {"help": "sommen: plus, min, keer of deel"},
    "tot": {"help": "sommen: getallen tot (plus en min)", "type": int},
    "hoogste": {"help": "sommen: hoogste getal (keer en delen)", "type": int},
    "aantal": {"help": "sommen: hoeveel sommen", "type": int},
}


def _voeg_algemene_opties(parser):
    parser.add_argument("--uit", default=os.path.join(WORTEL, "games"),
                        help="map waar de spellen komen (standaard: games/)")
    parser.add_argument("--droog", action="store_true", help="alleen laten zien wat er zou gebeuren")
    parser.add_argument("--kracht", action="store_true", help="een bestaand spel overschrijven")
    parser.add_argument("--geen-controle", action="store_true", help="het resultaat niet narekenen")


def main(argv=None):
    import argparse
    parser = argparse.ArgumentParser(
        prog="spellenmaker.py",
        description="Spellen maken zonder AI: sjablonen en generatoren, geen model en geen internet.",
        epilog="Voorbeeld: python3 engine/spellenmaker.py maak --soort vragen --naam Dierenquiz --bestand dieren.txt",
    )
    sub = parser.add_subparsers(dest="opdracht")
    sub.add_parser("lijst", help="laten zien wat je kunt maken")
    een = sub.add_parser("maak", help="een spel maken")
    een.add_argument("--soort", required=True, choices=sorted(SJABLONEN), help="wat voor spel")
    for naam, extra in OPDRACHTVELDEN.items():
        een.add_argument("--" + naam, **extra)
    _voeg_algemene_opties(een)
    plan = sub.add_parser("plan", help="een planbestand vol spellen in een keer maken")
    plan.add_argument("planbestand", help="JSON met een lijst spellen")
    _voeg_algemene_opties(plan)
    args = parser.parse_args(argv)

    if args.opdracht in (None, "lijst"):
        print("Soorten spellen die de maker kan maken:\n")
        for sleutel, sjabloon in SJABLONEN.items():
            print("  {:<9} {}".format(sleutel, sjabloon["titel"]))
            print("            {}".format(sjabloon["uitleg"]))
            velden = ", ".join(v["naam"] for v in sjabloon["velden"] if v["naam"] != "naam")
            print("            velden: naam, {}\n".format(velden))
        if args.opdracht is None:
            print(__doc__)
        return 0

    try:
        if args.opdracht == "plan":
            specs = lees_plan(args.planbestand)
        else:
            spec = {"soort": args.soort}
            for naam in OPDRACHTVELDEN:
                waarde = getattr(args, naam, None)
                if waarde not in (None, ""):
                    spec[naam] = waarde
            if args.soort in ("vragen", "memory", "raden") and not (spec.get("bestand") or spec.get("vak")):
                raise ValueError("{} heeft gegevens nodig: gebruik --bestand of --vak".format(args.soort))
            bron = spec.pop("bestand", None)
            if bron:
                with open(bron, encoding="utf-8") as f:
                    spec[SJABLONEN[args.soort]["vakveld"]] = f.read()
            specs = [spec]
    except (OSError, ValueError) as fout:
        print("Fout: {}".format(fout), file=sys.stderr)
        return 2

    goed, mis = [], []
    for spec in specs:
        naam = spec.get("naam") or spec.get("id") or "?"
        try:
            spel, _, fouten = maak_en_schrijf(spec, args.uit, args.droog, args.kracht, not args.geen_controle)
        except (ValueError, OSError) as fout:
            mis.append((naam, str(fout)))
            print("  mis  {}: {}".format(naam, fout), file=sys.stderr)
            continue
        if fouten:
            mis.append((naam, "; ".join(fouten)))
            print("  mis  {}: {}".format(naam, "; ".join(fouten)), file=sys.stderr)
            continue
        goed.append(spel["id"])
        print("  {}  {} ({}) -> {}/".format("zou" if args.droog else "ok ", spel["naam"], spel["soort"], spel["id"]))

    print("\n{} van de {} spellen {}{}.".format(
        len(goed), len(specs),
        "zouden gemaakt worden" if args.droog else "gemaakt",
        "" if args.droog else " in {}".format(args.uit)))
    if mis:
        print("{} mislukt:".format(len(mis)))
        for naam, fout in mis:
            print("  - {}: {}".format(naam, fout))
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
