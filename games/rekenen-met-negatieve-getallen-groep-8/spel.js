// Rekenen met negatieve getallen (groep 8): zoveel mogelijk sommen goed.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var GEN = function () {
  var a = 1 + Math.floor(Math.random() * 1500);
  var b = a + 1 + Math.floor(Math.random() * 1500);
  var k = Math.random();
  if (k < 0.4) return { vraag: a + " - " + b + " = ?", antwoord: a - b };
  var c = 1 + Math.floor(Math.random() * 1500);
  var d = 1 + Math.floor(Math.random() * 1500);
  if (k < 0.7) return { vraag: "-" + c + " + " + d + " = ?", antwoord: -c + d };
  return { vraag: d + " + (-" + c + ") = ?", antwoord: d - c };
};
  var STAPEL = false;
  var TOL = 0.001;
  var score, goed, fout, tijd, klaar, antwoord, klokLoop;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:600px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(klad);
  var vraagVak = document.createElement("div");
  vraagVak.style.cssText = "font:700 1.7rem monospace;text-align:center;white-space:pre;min-height:2.4rem";
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.inputMode = "numeric"; invoer.autocomplete = "off";
  invoer.setAttribute("aria-label", "antwoord");
  invoer.style.cssText = "font:700 1.5rem system-ui;padding:.5rem .9rem;border:1px solid #e6e8f0;border-radius:10px;width:240px;text-align:center";
  scherm.appendChild(vraagVak); scherm.appendChild(invoer);

  function nieuweVraag() {
    var q = GEN();
    antwoord = q.antwoord;
    vraagVak.textContent = (STAPEL && q.stapel) ? q.stapel.join("\n") : q.vraag;
    invoer.value = ""; invoer.placeholder = "typ je antwoord"; invoer.focus();
  }
  function isGoed(ruw) {
    var x = Number(String(ruw).replace(",", "."));
    return isFinite(x) && Math.abs(x - antwoord) <= TOL;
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
    if (isGoed(ruw)) {
      goed++; score += 10; Speelhal.bezig(score); nieuweVraag();
    } else {
      fout++; score = Math.max(0, score - 3); Speelhal.bezig(score);
      invoer.value = ""; invoer.placeholder = "probeer nog";
    }
  }
  function einde() {
    klaar = true; clearInterval(klokLoop); scherm.innerHTML = "";
    klad.textContent = "Klaar: " + score + " punten -- " + goed + " goed, " + fout + " fout.";
    Speelhal.klaar({ score: score, tijdMs: (60 - Math.max(0, tijd)) * 1000, zetten: goed + fout, gewonnen: goed > fout, detail: goed + " goed, " + fout + " fout" });
  }
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") geefAntwoord(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();