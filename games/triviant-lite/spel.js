// Triviant-lite: de echte Trivial Pursuit-opzet. Zes categorieën op het rad, per
// categorie één vraag goed beantwoorden voor een schijfje, en met alle zes schijfjes
// nog één slotvraag goed beantwoorden om te winnen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CATS = ["Aardrijkskunde", "Geschiedenis", "Natuur", "Kunst", "Sport", "Wetenschap"];
  var VRAGEN = {
    Aardrijkskunde: [
      { v: "Wat is de hoofdstad van Frankrijk?", k: ["Parijs", "Lyon", "Marseille", "Nice"], j: 0 },
      { v: "Welke rivier stroomt door Egypte?", k: ["De Nijl", "De Amazone", "De Rijn", "De Donau"], j: 0 },
      { v: "Wat is het kleinste land ter wereld?", k: ["Vaticaanstad", "Monaco", "Malta", "Luxemburg"], j: 0 },
      { v: "In welk werelddeel ligt Peru?", k: ["Zuid-Amerika", "Afrika", "Azië", "Europa"], j: 0 }
    ],
    Geschiedenis: [
      { v: "In welk jaar viel de Berlijnse Muur?", k: ["1989", "1975", "1999", "1961"], j: 0 },
      { v: "Wie was de eerste mens op de maan?", k: ["Neil Armstrong", "Buzz Aldrin", "Joeri Gagarin", "John Glenn"], j: 0 },
      { v: "Wie schilderde de Nachtwacht?", k: ["Rembrandt", "Van Gogh", "Vermeer", "Monet"], j: 0 },
      { v: "Welk schip zonk in 1912?", k: ["De Titanic", "De Bismarck", "De Mayflower", "De Batavia"], j: 0 }
    ],
    Natuur: [
      { v: "Hoeveel poten heeft een spin?", k: ["Acht", "Zes", "Tien", "Vier"], j: 0 },
      { v: "Wat is het grootste dier op aarde?", k: ["De blauwe vinvis", "De olifant", "De giraffe", "De walrus"], j: 0 },
      { v: "Welke kleur heeft chlorofyl?", k: ["Groen", "Rood", "Blauw", "Geel"], j: 0 },
      { v: "Hoeveel magen heeft een koe?", k: ["Vier", "Twee", "Drie", "Één"], j: 0 }
    ],
    Kunst: [
      { v: "Hoeveel snaren heeft een standaard gitaar?", k: ["Zes", "Vijf", "Zeven", "Vier"], j: 0 },
      { v: "Wie componeerde de Negende Symfonie?", k: ["Beethoven", "Mozart", "Bach", "Chopin"], j: 0 },
      { v: "Van wie is het schilderij De Sterrennacht?", k: ["Van Gogh", "Picasso", "Dalí", "Monet"], j: 0 },
      { v: "Wat is een sonnet?", k: ["Een gedicht", "Een dans", "Een schilderij", "Een lied"], j: 0 }
    ],
    Sport: [
      { v: "Hoeveel spelers staan per team in het veld bij voetbal?", k: ["Elf", "Tien", "Negen", "Twaalf"], j: 0 },
      { v: "Hoe vaak wordt het WK voetbal gehouden?", k: ["Elke vier jaar", "Elke twee jaar", "Elk jaar", "Elke vijf jaar"], j: 0 },
      { v: "Hoeveel ringen heeft de olympische vlag?", k: ["Vijf", "Vier", "Zes", "Drie"], j: 0 },
      { v: "Bij welke sport hoort een 'birdie'?", k: ["Golf", "Tennis", "Hockey", "Voetbal"], j: 0 }
    ],
    Wetenschap: [
      { v: "Welk gas ademen planten in?", k: ["Koolstofdioxide", "Zuurstof", "Stikstof", "Waterstof"], j: 0 },
      { v: "Hoeveel is 7 keer 8?", k: ["56", "54", "64", "48"], j: 0 },
      { v: "Wat is de chemische formule van water?", k: ["H2O", "CO2", "O2", "NaCl"], j: 0 },
      { v: "Hoe snel is het licht ongeveer?", k: ["300.000 km/s", "3.000 km/s", "30.000 km/s", "3 miljoen km/s"], j: 0 }
    ]
  };
  var RING = CATS;                      // op elke plek van het rad hoort een categorie
  var pos, wig, beurt, klaar, gewonnen, log, begin, worpen, vraag, slotvraag, wacht;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center;max-width:660px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var NAAM = ["Jij", "Computer"];

  function nieuw() {
    pos = [0, 0]; wig = [{}, {}]; beurt = 0; klaar = false; gewonnen = false; log = []; begin = Date.now(); worpen = 0;
    vraag = null; slotvraag = false; wacht = false;
    klad.textContent = "Gooi en beantwoord een vraag uit de categorie waar je op staat. Verzamel alle zes schijfjes.";
    Speelhal.bezig(0); teken();
  }
  function telWig(p) { return Object.keys(wig[p]).length; }
  function kiesVraag(cat) { var a = VRAGEN[cat]; return a[Math.floor(Math.random() * a.length)]; }

  function gooi() {
    if (klaar || beurt !== 0 || wacht) return;
    worpen++;
    var ogen = 1 + Math.floor(Math.random() * 6);
    pos[0] = (pos[0] + ogen) % RING.length;
    var cat = RING[pos[0]];
    slotvraag = telWig(0) >= 6;
    vraag = kiesVraag(slotvraag ? CATS[Math.floor(Math.random() * CATS.length)] : cat);
    log.unshift("Jij gooit " + ogen + " naar " + cat + ".");
    wacht = true; teken();
  }
  function antwoord(i) {
    if (!wacht || !vraag) return;
    var goed = i === vraag.j;
    wacht = false;
    if (goed) {
      log.unshift("Goed! (" + vraag.k[vraag.j] + ")");
      if (slotvraag) { vraag = null; return afronden(true); }
      wig[0][RING[pos[0]]] = true;
      Speelhal.bezig(telWig(0) * 10);
      if (telWig(0) >= 6) klad.textContent = "Alle zes schijfjes! Beantwoord nog één vraag goed om te winnen.";
    } else { log.unshift("Helaas, het antwoord was: " + vraag.k[vraag.j] + "."); }
    vraag = null;
    teken(); volgende();
  }
  function volgende() { if (klaar) return; beurt = 1; teken(); setTimeout(computerBeurt, 500); }
  function computerBeurt() {
    if (klaar || beurt !== 1) return;
    worpen++;
    var ogen = 1 + Math.floor(Math.random() * 6);
    pos[1] = (pos[1] + ogen) % RING.length;
    var cat = RING[pos[1]];
    var final = telWig(1) >= 6;
    var goed = Math.random() < 0.6;
    log.unshift("Computer gooit " + ogen + " naar " + cat + (goed ? " en antwoordt goed." : " en mist."));
    if (goed) {
      if (final) return afronden(false);
      wig[1][cat] = true;
      if (telWig(1) >= 6) log.unshift("Computer heeft alle zes schijfjes!");
    }
    beurt = 0; teken();
  }
  function afronden(win) {
    klaar = true; gewonnen = win;
    klad.textContent = win ? "Alle schijfjes en de slotvraag goed: je wint!" : "De computer was je voor.";
    teken();
    Speelhal.klaar({ score: telWig(0) * 10 + (win ? 10 : 0), gewonnen: win, tijdMs: Date.now() - begin, zetten: worpen, detail: telWig(0) + " schijfjes" });
  }

  function teken() {
    scherm.innerHTML = "";
    var rad = document.createElement("div"); rad.className = "grid";
    rad.style.gridTemplateColumns = "repeat(6, 1fr)"; rad.style.gap = "4px"; rad.style.maxWidth = "600px";
    for (var i = 0; i < RING.length; i++) {
      var vak = document.createElement("div");
      var bg = "#fff";
      if (pos[0] === i) bg = "#c7d7ff"; else if (pos[1] === i) bg = "#f6cccc";
      vak.style.cssText = "min-height:52px;border-radius:8px;border:1px solid #e6e8f0;background:" + bg + ";font:700 .7rem system-ui;" +
        "display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:2px;";
      var nm = document.createElement("span"); nm.textContent = RING[i]; vak.appendChild(nm);
      var wk = document.createElement("span"); wk.textContent = (wig[0][RING[i]] ? "★" : "") + (wig[1][RING[i]] ? "♠" : ""); vak.appendChild(wk);
      rad.appendChild(vak);
    }
    scherm.appendChild(rad);
    var stand = document.createElement("div"); stand.style.cssText = "font:700 .9rem system-ui";
    stand.textContent = "Jij: " + telWig(0) + "/6 schijfjes  ·  computer: " + telWig(1) + "/6";
    scherm.appendChild(stand);

    if (!klaar && beurt === 0 && !wacht) {
      var gb = document.createElement("button"); gb.type = "button"; gb.className = "knopje klein";
      gb.textContent = "Gooien"; gb.addEventListener("click", gooi); scherm.appendChild(gb);
    }
    if (!klaar && wacht && vraag) {
      var kop = document.createElement("div"); kop.style.cssText = "font:700 1rem system-ui;text-align:center";
      kop.textContent = (slotvraag ? "Slotvraag: " : "") + vraag.v; scherm.appendChild(kop);
      var bord = document.createElement("div"); bord.style.cssText = "display:flex;flex-direction:column;gap:6px;width:100%;max-width:520px";
      vraag.k.forEach(function (optie, i) {
        var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein";
        b.textContent = optie; b.addEventListener("click", function () { antwoord(i); }); bord.appendChild(b);
      });
      scherm.appendChild(bord);
    }
    if (log.length) {
      var uit = document.createElement("div"); uit.style.cssText = "font:600 .82rem system-ui;color:#6b7280;white-space:pre-line;text-align:center";
      uit.textContent = log.slice(0, 5).join("\n"); scherm.appendChild(uit);
    }
  }

  window.spelRegels = {
    CATS: CATS, VRAGEN: VRAGEN, RING: RING, kiesVraag: kiesVraag, telWig: function (p) { return Object.keys(wig[p]).length; },
    geefWig: function (p, cat) { wig[p][cat] = true; }
  };
  window.spelOpnieuw = nieuw;
  nieuw();
})();
