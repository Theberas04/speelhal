// Rekenen: hoe verder je komt, hoe moeilijker de sommen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var score, goed, fout, tijd, klaar, som, antwoord, klokLoop;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:520px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);
  var invoer = document.createElement("input");
  invoer.type = "text";
  invoer.inputMode = "numeric";
  invoer.style.cssText = "font:700 1.5rem system-ui;padding:.5rem .9rem;border:1px solid #e6e8f0;border-radius:10px;width:150px;text-align:center";

  function nieuweSom() {
    var niveau = 1 + Math.floor(goed / 5);
    var a, b, soort = Math.random();
    if (niveau < 2) {
      a = 2 + Math.floor(Math.random() * 18); b = 2 + Math.floor(Math.random() * 18);
      som = a + " + " + b; antwoord = a + b;
    } else if (soort < 0.34) {
      a = 3 + Math.floor(Math.random() * (10 * niveau)); b = 2 + Math.floor(Math.random() * 9 * niveau);
      som = a + " + " + b; antwoord = a + b;
    } else if (soort < 0.68) {
      a = 10 + Math.floor(Math.random() * (12 * niveau)); b = 2 + Math.floor(Math.random() * (5 + niveau));
      som = a + " - " + b; antwoord = a - b;
    } else {
      a = 2 + Math.floor(Math.random() * (4 + niveau)); b = 2 + Math.floor(Math.random() * (4 + niveau));
      som = a + " x " + b; antwoord = a * b;
    }
    invoer.value = "";
    teken();
  }

  function nieuw() {
    score = 0; goed = 0; fout = 0; tijd = 60; klaar = false;
    Speelhal.bezig(0);
    klad.textContent = "Nog 60 seconden.";
    nieuweSom();
    clearInterval(klokLoop);
    klokLoop = setInterval(function () {
      tijd--;
      klad.textContent = "Nog " + tijd + " seconden -- " + goed + " goed, " + fout + " fout";
      if (tijd <= 0) einde();
    }, 1000);
  }

  function antwoordGeven() {
    if (klaar || invoer.value.trim() === "") return;
    if (Number(invoer.value.trim()) === antwoord) {
      goed++;
      score += 10 + Math.floor(goed / 5) * 5;
      Speelhal.bezig(score);
      nieuweSom();
    } else {
      fout++;
      score = Math.max(0, score - 5);
      Speelhal.bezig(score);
      invoer.value = "";
      invoer.placeholder = "probeer nog";
    }
  }

  function einde() {
    klaar = true;
    clearInterval(klokLoop);
    scherm.innerHTML = "";
    klad.textContent = "Klaar: " + score + " punten (" + goed + " goed, " + fout + " fout).";
    Speelhal.klaar({ score: score, gewonnen: goed > fout, detail: goed + " goed, " + fout + " fout" });
  }

  function teken() {
    scherm.innerHTML = "";
    var vraag = document.createElement("div");
    vraag.style.cssText = "font:700 2.2rem system-ui";
    vraag.textContent = som + " = ?";
    scherm.appendChild(vraag);
    scherm.appendChild(invoer);
    var knop = document.createElement("button");
    knop.className = "knopje klein";
    knop.textContent = "Antwoorden";
    knop.addEventListener("click", antwoordGeven);
    scherm.appendChild(knop);
    invoer.focus();
  }

  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") antwoordGeven(); });

  window.spelOpnieuw = function () { nieuw(); };
  nieuw();
})();
