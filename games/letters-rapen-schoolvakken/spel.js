// Letters rapen -- maak woorden met de gegeven letters.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var LETTERS = "a a a c d d e e e e e e e e e e f g i i i k k l l l m n n n n n r s s s t t t t u u z z";
  var DOELEN = ["taal", "lezen", "engels", "frans", "duits", "muziek", "dictee", "tekenen"];
  var MINLEN = 3;
  var kader = document.createElement("div");
  kader.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:600px;width:100%";
  vlak.appendChild(kader);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var letterEl, invoer, gevondenEl, gevonden, score, klaar, start, resterend, klok;
  function nieuw() {
    clearInterval(klok);
    gevonden = {}; score = 0; klaar = false; start = Date.now(); resterend = 90;
    kader.innerHTML = ""; klad.textContent = ""; Speelhal.bezig(0);
    letterEl = document.createElement("div");
    letterEl.style.cssText = "font:700 1.4rem system-ui;letter-spacing:.3rem;text-transform:uppercase;text-align:center;word-break:break-all";
    letterEl.textContent = LETTERS;
    invoer = document.createElement("input"); invoer.type = "text"; invoer.autocapitalize = "off";
    invoer.style.cssText = "font:600 1.3rem system-ui;padding:.5rem .8rem;border:1px solid #e6e8f0;border-radius:10px;text-align:center;width:13rem";
    invoer.placeholder = "typ een woord";
    var knop = document.createElement("button"); knop.className = "knopje klein"; knop.textContent = "Voeg toe";
    knop.addEventListener("click", proef);
    gevondenEl = document.createElement("div"); gevondenEl.className = "klad";
    gevondenEl.style.cssText += ";max-width:26rem;color:#0f9d58;font-weight:600";
    kader.appendChild(letterEl); kader.appendChild(invoer); kader.appendChild(knop); kader.appendChild(gevondenEl);
    klok = setInterval(function () {
      resterend--; klad.textContent = "Nog " + resterend + " seconden - gevonden: " + Object.keys(gevonden).length + " van " + DOELEN.length;
      if (resterend <= 0) einde();
    }, 1000);
    klad.textContent = "Nog " + resterend + " seconden - gevonden: 0 van " + DOELEN.length;
    if (invoer.focus) { try { invoer.focus(); } catch (e) {} }
  }
  function proef() {
    if (klaar) return;
    var w = invoer.value.trim().toLowerCase(); invoer.value = "";
    if (w.length < MINLEN || w.length > LETTERS.length) return;
    if (DOELEN.indexOf(w) >= 0 && !gevonden[w]) {
      gevonden[w] = true; score += w.length * 5; Speelhal.bezig(score);
      gevondenEl.textContent = Object.keys(gevonden).sort().join(", ");
      if (Object.keys(gevonden).length === DOELEN.length) einde();
    } else if (DOELEN.indexOf(w) >= 0) { klad.textContent = "Die had je al."; }
    else { klad.textContent = "Dat woord hoort er niet bij."; }
  }
  function einde() {
    klaar = true; clearInterval(klok);
    var n = Object.keys(gevonden).length;
    klad.textContent = "Klaar: " + n + " woorden.";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - start, zetten: n, gewonnen: n >= 3, detail: n + " woorden gevonden" });
  }
  invoer = null;
  window.spelOpnieuw = nieuw;
  nieuw();
})();
