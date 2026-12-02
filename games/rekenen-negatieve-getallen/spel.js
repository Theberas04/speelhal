// Rekenen: negatieve getallen: reken zo veel sommen goed als je kunt in een minuut.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var score, goed, fout, tijd, klaar = false, antwoord = 0, klokLoop;

  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);

  var somVak = document.createElement("div");
  somVak.style.cssText = "font:700 1.8rem system-ui;min-height:2.4rem";
  scherm.appendChild(somVak);

  var invoer = document.createElement("input");
  invoer.type = "text";
  invoer.inputMode = "numeric";
  invoer.autocomplete = "off";
  invoer.setAttribute("aria-label", "antwoord");
  invoer.style.cssText = "font:700 1.5rem system-ui;padding:.5rem .9rem;border:1px solid #e6e8f0;border-radius:10px;width:220px;text-align:center";
  scherm.appendChild(invoer);

  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function komma(x) { return ("" + x).replace(".", ","); }

  // De vragenmaker: telkens een nieuwe som.
  function maakSom() {
    var a = Math.floor(Math.random() * 101) - 50;
    var b = Math.floor(Math.random() * 101) - 50;
    var som = Math.random() < 0.5;
    var tekst;
    if (som) tekst = a + " + " + (b < 0 ? "(" + b + ")" : b) + " = ?";
    else tekst = a + " - " + (b < 0 ? "(" + b + ")" : b) + " = ?";
    return { vraag: tekst, antwoord: som ? a + b : a - b };
  }

  function nieuweVraag() {
    var s = maakSom();
    antwoord = s.antwoord;
    somVak.textContent = s.vraag;
    invoer.value = "";
    invoer.placeholder = "typ je antwoord";
    invoer.focus();
  }

  function nieuw() {
    score = 0; goed = 0; fout = 0; tijd = 60; klaar = false;
    Speelhal.bezig(0);
    clearInterval(klokLoop);
    klad.textContent = "Nog 60 seconden.";
    nieuweVraag();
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
    var x = Number(ruw);
    if (isFinite(x) && Math.abs(x - antwoord) < 0.011) {
      goed++; score += 10; Speelhal.bezig(score); nieuweVraag();
    } else {
      fout++; score = Math.max(0, score - 3); Speelhal.bezig(score);
      invoer.value = ""; invoer.placeholder = "probeer nog";
    }
  }

  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") geefAntwoord(); });

  function einde() {
    klaar = true;
    clearInterval(klokLoop);
    klad.textContent = "Klaar: " + score + " punten -- " + goed + " goed, " + fout + " fout.";
    Speelhal.klaar({ score: score, tijdMs: (60 - Math.max(0, tijd)) * 1000, zetten: goed + fout,
      gewonnen: goed > fout, detail: goed + " goed, " + fout + " fout" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
