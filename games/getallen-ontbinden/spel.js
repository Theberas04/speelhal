// Getallen ontbinden: Schrijf als product van priemgetallen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var score, goed, fout, tijd, klaar = false, vraag = "", antwoord = 0, doelGetallen, klokLoop;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);
  var invoer = document.createElement("input");
  invoer.type = "text";
  invoer.inputMode = "text";
  invoer.autocomplete = "off";
  invoer.style.cssText = "font:700 1.5rem system-ui;padding:.5rem .9rem;border:1px solid #e6e8f0;border-radius:10px;width:240px;text-align:center";

  // De vragenmaker: elke keer een nieuwe opgave.
  var GEN = function () {
    var priemen = [2, 3, 5, 7, 11, 13];
    var aantal = 3 + Math.floor(Math.random() * 2);
    var n = 1;
    for (var i = 0; i < aantal; i++) n *= priemen[Math.floor(Math.random() * priemen.length)];
    return { vraag: "Schrijf " + n + " als product van priemgetallen (bijvoorbeeld 2*2*3)", antwoord: n };
  };

  function isGoed(ruw) {
    var delen = ruw.split(/[*x\u00d7\u00b7\s]+/).filter(function (s) { return s !== ""; });
    if (!delen.length) return false;
    function isPriem(x) {
      if (x < 2) return false;
      for (var d = 2; d * d <= x; d++) if (x % d === 0) return false;
      return true;
    }
    var prod = 1;
    for (var i = 0; i < delen.length; i++) {
      var v = Number(delen[i]);
      if (!isFinite(v) || v < 2 || !isPriem(v)) return false;
      prod *= v;
    }
    return prod === antwoord;
  }

  function nieuweVraag() {
    var som = GEN();
    vraag = som.vraag;
    antwoord = som.antwoord;
    invoer.value = "";
    invoer.placeholder = "typ je antwoord";
    teken();
    invoer.focus();
  }

  function nieuw() {
    score = 0; goed = 0; fout = 0; tijd = 60; klaar = false;
    Speelhal.bezig(0);
    klad.textContent = "Nog " + tijd + " seconden.";
    nieuweVraag();
    clearInterval(klokLoop);
    klokLoop = setInterval(function () {
      tijd--;
      klad.textContent = "Nog " + tijd + " seconden -- " + goed + " goed, " + fout + " fout";
      if (tijd <= 0) einde();
    }, 1000);
  }

  function geefAntwoord() {
    if (klaar) return;
    var ruw = invoer.value.trim().replace(",", ".");
    if (ruw === "") return;
    if (isGoed(ruw)) {
      goed++;
      score += 10;
      Speelhal.bezig(score);
      nieuweVraag();
    } else {
      fout++;
      score = Math.max(0, score - 3);
      Speelhal.bezig(score);
      invoer.value = "";
      invoer.placeholder = "probeer nog";
    }
  }

  function einde() {
    klaar = true;
    clearInterval(klokLoop);
    scherm.innerHTML = "";
    klad.textContent = "Klaar: " + score + " punten -- " + goed + " goed, " + fout + " fout.";
    Speelhal.klaar({ score: score, tijdMs: (60 - Math.max(0, tijd)) * 1000, zetten: goed + fout,
      gewonnen: goed > fout, detail: goed + " goed, " + fout + " fout" });
  }

  function teken() {
    scherm.innerHTML = "";
    var vraagvak = document.createElement("div");
    vraagvak.style.cssText = "font:700 1.9rem system-ui;text-align:center";
    vraagvak.textContent = vraag;
    scherm.appendChild(vraagvak);
    scherm.appendChild(invoer);
    var knop = document.createElement("button");
    knop.className = "knopje klein";
    knop.textContent = "Antwoorden";
    knop.addEventListener("click", geefAntwoord);
    scherm.appendChild(knop);
  }

  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") geefAntwoord(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
