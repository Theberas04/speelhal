// Romeinse cijfers: Van MCMXC tot 1990.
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
    function naarRomeins(x) {
      var paren = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"],
        [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
      var uit = "";
      for (var i = 0; i < paren.length; i++) {
        while (x >= paren[i][0]) { uit += paren[i][1]; x -= paren[i][0]; }
      }
      return uit;
    }
    var n = 1 + Math.floor(Math.random() * 399);
    if (Math.random() < 0.5) return { vraag: "Schrijf " + n + " in Romeinse cijfers", antwoord: naarRomeins(n) };
    return { vraag: "Wat is " + naarRomeins(n) + " in gewone cijfers?", antwoord: "" + n };
  };

  function isGoed(ruw) {
    var s = ruw.toUpperCase().replace(/[^IVXLCDM0-9]/g, "");
    return s === antwoord;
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
