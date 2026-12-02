// Kies het juiste antwoord bij elke vraag.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [{"vraag": "Welke spelling is goed?", "opties": ["rekenen", "rekenne"], "goed": "rekenen"}, {"vraag": "Welke spelling is goed?", "opties": ["geschiedenis", "geschiedennis"], "goed": "geschiedenis"}, {"vraag": "Welke spelling is goed?", "opties": ["aardrijkskunde", "aardrijkskune"], "goed": "aardrijkskunde"}, {"vraag": "Welke spelling is goed?", "opties": ["biologie", "biologi"], "goed": "biologie"}, {"vraag": "Welke spelling is goed?", "opties": ["natuurkunde", "natuurkinde"], "goed": "natuurkunde"}, {"vraag": "Welke spelling is goed?", "opties": ["scheikunde", "scheikundde"], "goed": "scheikunde"}, {"vraag": "Welke spelling is goed?", "opties": ["wiskunde", "wiskunden"], "goed": "wiskunde"}, {"vraag": "Welke spelling is goed?", "opties": ["topografie", "topografiee"], "goed": "topografie"}, {"vraag": "Welke spelling is goed?", "opties": ["spelling", "spellingg"], "goed": "spelling"}, {"vraag": "Welke spelling is goed?", "opties": ["dictee", "dicte"], "goed": "dictee"}];
  var kader = document.createElement("div");
  kader.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px;width:100%";
  vlak.appendChild(kader);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var vraagEl, optieEl, tellerEl;
  var nr = 0, goed = 0, klaar = false, start = 0;
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function nieuw() {
    nr = 0; goed = 0; klaar = false; start = Date.now();
    kader.innerHTML = ""; klad.textContent = "";
    vraagEl = document.createElement("div");
    vraagEl.style.cssText = "font:600 1.2rem system-ui;text-align:center;min-height:3rem;display:flex;align-items:center;justify-content:center;padding:0 .4rem";
    kader.appendChild(vraagEl);
    optieEl = document.createElement("div");
    optieEl.style.cssText = "display:grid;gap:10px;width:100%";
    kader.appendChild(optieEl);
    tellerEl = document.createElement("div"); tellerEl.className = "klad"; kader.appendChild(tellerEl);
    Speelhal.bezig(0); toon();
  }
  function toon() {
    if (klaar) return;
    if (nr >= VRAGEN.length) return einde();
    var v = VRAGEN[nr];
    vraagEl.textContent = v.vraag;
    tellerEl.textContent = "vraag " + (nr + 1) + " van " + VRAGEN.length + " - goed: " + goed;
    optieEl.innerHTML = "";
    schud(v.opties).forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText += ";min-height:2.9rem;font-size:1.05rem";
      b.textContent = o;
      b.addEventListener("click", function () { kies(o === v.goed); });
      optieEl.appendChild(b);
    });
  }
  function kies(juist) {
    if (klaar) return;
    if (juist) { goed++; Speelhal.bezig(goed * 10); klad.textContent = "Goed!"; }
    else klad.textContent = "Helaas.";
    nr++; toon();
  }
  function einde() {
    klaar = true; kader.innerHTML = "";
    klad.textContent = "Klaar: " + goed + " van " + VRAGEN.length + " goed.";
    Speelhal.klaar({ score: goed * 10, tijdMs: Date.now() - start, zetten: nr, gewonnen: goed >= 6,
      detail: goed + " van " + VRAGEN.length + " goed" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
