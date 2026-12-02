// Rekenen: optellen tot 1000: Rekenspel met optellen tot 1000.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var MAX = 1000;
  var score, goed, fout, tijd, klaar, vraag, antwoord, klokLoop;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:600px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(klad);
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.inputMode = "numeric"; invoer.autocomplete = "off";
  invoer.style.cssText = "font:700 1.5rem system-ui;padding:.6rem 1rem;border:1px solid #e6e8f0;border-radius:12px;width:220px;text-align:center";

  function maak() {
    var a = 1 + Math.floor(Math.random() * (MAX - 1));
    if (MAX >= 100) a = Math.max(a, Math.floor(MAX * 0.1));
    var b = 1 + Math.floor(Math.random() * (MAX - a));
    return { vraag: a + " + " + b + " = ?", antwoord: a + b };
  }

  function nieuweVraag() {
    var som = maak();
    vraag = som.vraag; antwoord = som.antwoord;
    invoer.value = ""; invoer.placeholder = "typ je antwoord";
    teken(); invoer.focus();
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
    var ruw = invoer.value.trim();
    if (ruw === "") return;
    var x = Number(String(ruw).replace(",", "."));
    if (isFinite(x) && x === antwoord) {
      goed++; score += 10; Speelhal.bezig(score); nieuweVraag();
    } else {
      fout++; score = Math.max(0, score - 3); Speelhal.bezig(score);
      invoer.value = ""; invoer.placeholder = "probeer nog";
    }
  }

  function einde() {
    klaar = true;
    clearInterval(klokLoop);
    scherm.innerHTML = "";
    klad.textContent = "Klaar: " + score + " punten -- " + goed + " goed, " + fout + " fout.";
    Speelhal.klaar({ score: score, tijdMs: 60000, zetten: goed + fout, gewonnen: goed > fout, detail: goed + " goed, " + fout + " fout" });
  }

  function teken() {
    scherm.innerHTML = "";
    var vak = document.createElement("div");
    vak.style.cssText = "font:700 1.9rem system-ui;text-align:center";
    vak.textContent = vraag;
    scherm.appendChild(vak);
    scherm.appendChild(invoer);
    var knop = document.createElement("button");
    knop.className = "knopje klein"; knop.textContent = "Antwoorden";
    knop.addEventListener("click", geefAntwoord);
    scherm.appendChild(knop);
  }

  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") geefAntwoord(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
