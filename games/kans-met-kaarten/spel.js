// Kans met kaarten: Reken met een dek van 52.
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
    var opties = [
      { v: "harten", a: 13 }, { v: "schoppen", a: 13 }, { v: "ruiten", a: 13 }, { v: "klaveren", a: 13 },
      { v: "een koning", a: 4 }, { v: "een aas", a: 4 }, { v: "een plaatje (boer, vrouw, heer)", a: 12 },
      { v: "een rode kaart", a: 26 }, { v: "een zwarte kaart", a: 26 }, { v: "een kaart van 10 of hoger", a: 20 }
    ];
    var o = opties[Math.floor(Math.random() * opties.length)];
    return { vraag: "Een dek van 52 kaarten. Hoeveel kaarten zijn " + o.v + "?", antwoord: o.a };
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
