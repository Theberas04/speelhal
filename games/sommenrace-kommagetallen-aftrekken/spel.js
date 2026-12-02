// Sommenrace: kommagetallen aftrekken: los tien sommen zo snel mogelijk op.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var score, goed, fout, klaar = false, antwoord = 0, beginTijd = 0, AANTAL = 10;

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
    var a = Math.round((Math.random() * 30 + 10) * 10) / 10;
    var b = Math.round((Math.random() * 9 + 0.1) * 10) / 10;
    return { vraag: komma(a) + " - " + komma(b) + " = ?", antwoord: Math.round((a - b) * 100) / 100 };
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
    score = 0; goed = 0; fout = 0; klaar = false; beginTijd = Date.now();
    Speelhal.bezig(0);
    klad.textContent = "Los " + AANTAL + " sommen op; de klok loopt.";
    nieuweVraag();
  }

  function geefAntwoord() {
    if (klaar) return;
    var ruw = invoer.value.trim().replace(",", ".");
    if (ruw === "") return;
    var x = Number(ruw);
    if (isFinite(x) && Math.abs(x - antwoord) < 0.011) {
      goed++; score += 100; Speelhal.bezig(score);
      if (goed >= AANTAL) { einde(); return; }
      nieuweVraag();
    } else {
      fout++; score = Math.max(0, score - 20); Speelhal.bezig(score);
      invoer.value = ""; invoer.placeholder = "probeer nog";
    }
  }

  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") geefAntwoord(); });

  function einde() {
    klaar = true;
    var ms = Date.now() - beginTijd;
    klad.textContent = "Klaar in " + Math.round(ms / 1000) + " seconden -- " + goed + " goed, " + fout + " fout.";
    Speelhal.klaar({ score: score, tijdMs: ms, zetten: goed + fout, gewonnen: goed >= AANTAL,
      detail: goed + " van " + AANTAL + " goed" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
