// Woordladder: muziek. Verander steeds een letter en kom bij het doelwoord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ALLES = ["noot", "boot", "bout", "bont", "bond", "boon", "boom", "baan", "maan", "maat", "mast", "mist",
    "mits", "muts", "muis", "mees", "meel", "deel", "deur", "geur", "geel", "veel", "veld", "held", "hout",
    "hond", "hand", "land", "band", "berg", "borg", "dorp", "durf", "darm", "warm", "walm", "wals", "hals",
    "kool", "koel", "keel", "kiel", "viel", "wiel", "wiet", "niet", "nier", "dier", "doos", "boos", "baas",
    "kaas", "klas", "klus", "klos", "kous", "mout", "rot", "rat", "pit", "pot"];
  var WOORDEN = ALLES.filter(function (w, i) { return ALLES.indexOf(w) === i; });
  var start, doel, huidig, stappen, klaar, geschiedenis;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:.7rem;align-items:center;max-width:520px;text-align:center";
  var kop = document.createElement("div");
  kop.style.cssText = "font:600 1.05rem system-ui";
  var stappenEl = document.createElement("div");
  stappenEl.style.cssText = "font-weight:700;letter-spacing:.15rem";
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.autocapitalize = "off";
  invoer.style.cssText = "font:600 1.2rem system-ui;padding:.5rem .8rem;border:1px solid #e6e8f0;border-radius:10px;text-align:center";
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Zet";
  var klad = document.createElement("p");
  klad.className = "klad";
  scherm.appendChild(kop); scherm.appendChild(stappenEl); scherm.appendChild(invoer); scherm.appendChild(knop); scherm.appendChild(klad);
  vlak.appendChild(scherm);

  function verschil(a, b) {
    var n = 0;
    if (a.length !== b.length) return 99;
    for (var i = 0; i < a.length; i++) if (a.charAt(i) !== b.charAt(i)) n += 1;
    return n;
  }
  function buren(woord) { return WOORDEN.filter(function (w) { return verschil(w, woord) === 1; }); }

  function nieuw() {
    start = doel = null;
    for (var poging = 0; poging < 80 && !doel; poging++) {
      var s = WOORDEN[Math.floor(Math.random() * WOORDEN.length)], cur = s, pad = [cur];
      for (var k = 0; k < 4; k++) {
        var b = buren(cur);
        if (!b.length) break;
        cur = b[Math.floor(Math.random() * b.length)];
        pad.push(cur);
      }
      if (pad.length >= 3 && verschil(cur, s) > 1) { start = s; doel = cur; }
    }
    if (!doel) { start = "noot"; doel = "bout"; }
    huidig = start; stappen = 0; klaar = false; geschiedenis = [start];
    invoer.value = "";
    klad.textContent = "Elke stap mag maar één letter veranderen en moet een bestaand woord zijn.";
    Speelhal.bezig(0);
    teken();
  }

  function zet() {
    if (klaar) return;
    var w = invoer.value.trim().toLowerCase();
    invoer.value = "";
    if (WOORDEN.indexOf(w) < 0 || verschil(w, huidig) !== 1) {
      klad.textContent = "Dat mag niet. Verander precies één letter en maak een bestaand woord.";
      return;
    }
    huidig = w; stappen += 1; geschiedenis.push(w);
    Speelhal.bezig(stappen);
    klad.textContent = "";
    teken();
    if (huidig === doel) {
      klaar = true;
      klad.textContent = "Gehaald in " + stappen + " stappen!";
      Speelhal.klaar({ score: stappen, zetten: stappen, gewonnen: true, detail: stappen + " stappen" });
    }
  }

  function teken() {
    kop.textContent = "Van " + start + " naar " + doel;
    stappenEl.textContent = geschiedenis.join(" \u2192 ") + "   (stappen: " + stappen + ")";
  }

  knop.addEventListener("click", zet);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") zet(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
