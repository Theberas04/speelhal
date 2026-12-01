// Getallenreeksen: Wat komt er hierna?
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
  invoer.inputMode = "numeric";
  invoer.autocomplete = "off";
  invoer.style.cssText = "font:700 1.5rem system-ui;padding:.5rem .9rem;border:1px solid #e6e8f0;border-radius:10px;width:240px;text-align:center";

  // De vragenmaker: elke keer een nieuwe opgave.
  var GEN = function () {
    var soort = Math.floor(Math.random() * 4);
    var reeks = [];
    if (soort === 0) {
      var a = 1 + Math.floor(Math.random() * 10), d = 2 + Math.floor(Math.random() * 8);
      for (var i = 0; i < 6; i++) reeks.push(a + i * d);
      return { vraag: reeks.join(", ") + ", ?", antwoord: a + 6 * d };
    }
    if (soort === 1) {
      var a2 = 1 + Math.floor(Math.random() * 4), r = 2 + Math.floor(Math.random() * 3);
      for (var j = 0; j < 5; j++) reeks.push(a2 * Math.pow(r, j));
      return { vraag: reeks.join(", ") + ", ?", antwoord: a2 * Math.pow(r, 5) };
    }
    if (soort === 2) {
      var s = 1 + Math.floor(Math.random() * 5);
      for (var k = 0; k < 5; k++) reeks.push((s + k) * (s + k));
      return { vraag: reeks.join(", ") + ", ?", antwoord: (s + 5) * (s + 5) };
    }
    var f = [1, 1];
    while (f.length < 7) f.push(f[f.length - 1] + f[f.length - 2]);
    return { vraag: f.slice(0, 6).join(", ") + ", ?", antwoord: f[6] };
  };

  function isGoed(ruw) {
    var x = Number(ruw);
    return isFinite(x) && x === antwoord;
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
