// Woordentrap: maak woorden die steeds een letter langer worden.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["BORD", "VORK", "MES", "LEPEL", "PAN", "POT", "KETEL", "OVEN", "GLAS", "KOPJE", "KOM", "ZEEF", "MIXER", "DEKSEL", "SPATEL", "TREKTER", "GARDE", "KANEEL", "PEPER", "SUIKER", "MELK", "BOTER", "BROOD", "KAAS", "TOMAAT", "WORTEL", "AARDAPPEL", "KOELKAST", "FORNUIS"];
  var LENGTES = [3, 4, 5, 6, 7];
  var kop = document.createElement("p"); kop.className = "klad"; kop.style.minHeight = "1.2em";
  var trap = document.createElement("p"); trap.style.cssText = "font-size:1.2rem;font-weight:700;text-align:center;letter-spacing:.1rem;";
  var invoer = document.createElement("input"); invoer.type = "text"; invoer.autocomplete = "off";
  invoer.style.cssText = "font-size:1.2rem;padding:.5rem .7rem;border:1px solid #e6e8f0;border-radius:9px;text-align:center;text-transform:uppercase;";
  var ok = document.createElement("button"); ok.type = "button"; ok.className = "knopje klein"; ok.textContent = "Klaar";
  vlak.appendChild(kop); vlak.appendChild(trap); vlak.appendChild(invoer); vlak.appendChild(ok);
  var index, score, begin, klaar, goed;
  function nieuw() { index = 0; score = 0; begin = Date.now(); klaar = false; goed = []; Speelhal.bezig(0); stap(); }
  function stap() {
    if (index >= LENGTES.length) return eindig();
    kop.textContent = "Maak een woord van " + LENGTES[index] + " letters uit het thema.";
    trap.textContent = goed.join("  >  ");
    invoer.value = "";
  }
  function check() {
    if (klaar) return;
    var w = invoer.value.trim().toUpperCase();
    if (w.length === LENGTES[index] && WOORDEN.indexOf(w) >= 0) {
      score += LENGTES[index] * 10; Speelhal.bezig(score); goed.push(w); index++; stap();
    } else { invoer.value = ""; kop.textContent = "Dat klopt niet, probeer een ander woord van " + LENGTES[index] + " letters."; }
  }
  ok.addEventListener("click", check);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") check(); });
  function eindig() { klaar = true; Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: true, detail: "trap af" }); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
