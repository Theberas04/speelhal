// Anagrammen -- hussel de letters van de woorden weer goed.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["tulp", "roos", "narcis", "dahlia", "crocus", "lelie", "anjer", "begonia", "klaproos", "madelief", "hyacint", "zonnebloem"];
  var woord, gehusseld, score, tijd, klaar, klokLoop, gedaan;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(klad);
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.autocapitalize = "off";
  invoer.style.cssText = "font:600 1.3rem system-ui;padding:.6rem .8rem;border:1px solid #e6e8f0;border-radius:10px;text-align:center;max-width:90%";
  invoer.placeholder = "typ het woord";

  function hussel(w) {
    var letters = w.split(""), uit, n = 0;
    do { uit = letters.slice().sort(function () { return Math.random() - 0.5; }).join(""); n++; } while ((uit === w || uit === w.split("").reverse().join("")) && w.length > 1 && n < 20);
    return uit;
  }
  function nieuw() {
    score = 0; tijd = 60; klaar = false; gedaan = 0;
    Speelhal.bezig(0);
    volgendWoord();
    clearInterval(klokLoop);
    klokLoop = setInterval(function () {
      if (klaar) return;
      tijd--; klad.textContent = "Nog " + tijd + " seconden -- score " + score;
      if (tijd <= 0) einde();
    }, 1000);
  }
  function volgendWoord() {
    var vrij = WOORDEN.filter(function (w) { return !w.__gedaan; });
    if (!vrij.length) return einde();
    woord = vrij[Math.floor(Math.random() * vrij.length)];
    gehusseld = hussel(woord);
    invoer.value = "";
    teken();
    invoer.focus();
  }
  function raad() {
    if (klaar) return;
    var inleg = invoer.value.trim().toLowerCase();
    if (inleg === woord) {
      score += woord.length * 5; gedaan++; woord.__gedaan = true;
      Speelhal.bezig(score);
      klad.textContent = "Goed! Score " + score;
      volgendWoord();
    } else { invoer.value = ""; invoer.placeholder = "nog niet..."; }
  }
  function einde() {
    if (klaar) return;
    klaar = true; clearInterval(klokLoop);
    scherm.innerHTML = "";
    klad.textContent = "Klaar: " + score + " punten (" + gedaan + " woorden).";
    Speelhal.klaar({ score: score, tijdMs: 60 * 1000, zetten: gedaan, gewonnen: gedaan > 0, detail: gedaan + " woorden geraden" });
  }
  function teken() {
    scherm.innerHTML = "";
    var letters = document.createElement("div");
    letters.style.cssText = "font:700 2rem system-ui;letter-spacing:.3rem;text-transform:uppercase";
    letters.textContent = gehusseld;
    scherm.appendChild(letters);
    scherm.appendChild(invoer);
    var knop = document.createElement("button");
    knop.className = "knopje klein"; knop.textContent = "Raden";
    knop.addEventListener("click", raad);
    scherm.appendChild(knop);
  }
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") raad(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
