// Anagrammen: hussel de letters weer goed.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["rekenen", "taal", "spelling", "lezen", "schrijven", "geschiedenis", "aardrijkskunde", "biologie", "muziek", "tekenen", "gym", "engels", "frans", "duits", "wiskunde", "natuurkunde", "scheikunde", "topografie", "dictee", "informatica"];
  var ronde, woord, score, klaar, start, gevonden;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center;max-width:560px;width:100%";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var lettersEl = document.createElement("div");
  lettersEl.style.cssText = "font:700 2rem system-ui;letter-spacing:.25rem;text-transform:uppercase;text-align:center;word-break:break-all";
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.autocapitalize = "off";
  invoer.style.cssText = "font:600 1.3rem system-ui;padding:.5rem .8rem;border:1px solid #e6e8f0;border-radius:10px;text-align:center;width:14rem";
  invoer.placeholder = "typ het woord";
  var knop = document.createElement("button"); knop.className = "knopje klein"; knop.textContent = "Raden";

  function meng(w) {
    var l = w.split(""), u;
    do { u = l.sort(function () { return Math.random() - 0.5; }).join(""); } while (u === w && w.length > 2);
    return u;
  }
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function nieuw() {
    score = 0; klaar = false; start = Date.now(); gevonden = 0;
    klad.textContent = ""; scherm.innerHTML = "";
    scherm.appendChild(lettersEl); scherm.appendChild(invoer); scherm.appendChild(knop);
    ronde = schud(WOORDEN).slice(0, 10);
    Speelhal.bezig(0); volgend();
  }
  function volgend() {
    if (!ronde.length) return einde();
    woord = ronde.shift();
    lettersEl.textContent = meng(woord);
    invoer.value = "";
    if (invoer.focus) { try { invoer.focus(); } catch (e) {} }
  }
  function raad() {
    if (klaar) return;
    if (invoer.value.trim().toLowerCase() === woord) {
      score += woord.length * 5; gevonden++; Speelhal.bezig(score); klad.textContent = "Goed!";
      volgend();
    } else { invoer.value = ""; klad.textContent = "Nog niet..."; }
  }
  function einde() {
    klaar = true; scherm.innerHTML = "";
    klad.textContent = "Klaar: " + score + " punten.";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - start, zetten: gevonden, gewonnen: true, detail: gevonden + " woorden goed" });
  }
  knop.addEventListener("click", raad);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") raad(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
