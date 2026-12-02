// Anagrammen: feestdagen -- hussel de letters weer goed.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["kerstboom", "sinterklaas", "pepernoot", "vuurwerk", "paashaas", "oliebol", "cadeau", "slinger", "carnaval", "verjaardag"];
  var woord, gehusseld, score, tijd, klaar, klokLoop, gedaan, gedaanLijst;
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
    var letters = w.split(""), uit;
    do { uit = letters.sort(function () { return Math.random() - 0.5; }).join(""); } while (uit === w && w.length > 1);
    return uit;
  }
  function nieuw() {
    score = 0; tijd = 60; klaar = false; gedaan = 0;
    gedaanLijst = WOORDEN.map(function () { return false; });
    Speelhal.bezig(0); volgendWoord();
    clearInterval(klokLoop);
    klokLoop = setInterval(function () {
      tijd--; klad.textContent = "Nog " + tijd + " seconden -- score " + score;
      if (tijd <= 0) einde();
    }, 1000);
  }
  function volgendWoord() {
    var vrij = [];
    WOORDEN.forEach(function (w, i) { if (!gedaanLijst[i]) vrij.push(i); });
    if (!vrij.length) return einde();
    var idx = vrij[Math.floor(Math.random() * vrij.length)];
    woord = WOORDEN[idx];
    gehusseld = hussel(woord);
    invoer.value = "";
    teken(); invoer.focus();
  }
  function raad() {
    if (klaar) return;
    var inleg = invoer.value.trim().toLowerCase();
    if (inleg === woord) {
      score += woord.length * 5; gedaan++; gedaanLijst[WOORDEN.indexOf(woord)] = true;
      Speelhal.bezig(score); klad.textContent = "Goed! Score " + score;
      volgendWoord();
    } else { invoer.value = ""; invoer.placeholder = "nog niet..."; }
  }
  function einde() {
    klaar = true; clearInterval(klokLoop); scherm.innerHTML = "";
    klad.textContent = "Klaar: " + score + " punten (" + gedaan + " woorden).";
    Speelhal.klaar({ score: score, tijdMs: 60000, zetten: gedaan, gewonnen: gedaan > 0, detail: gedaan + " woorden geraden" });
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