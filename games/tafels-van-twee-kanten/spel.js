// Tafels van twee kanten: Ook 56 gedeeld door 7.
// Vul het antwoord in en druk op Enter of op de knop.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RONDES = 10;
  var TIJD = 0;             // seconden; 0 = geen tijdslimiet

  var score, goed, fout, ronde, klaar, start, vraag, antwoord, klokLoop, rest;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:520px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.inputMode = "numeric";
  invoer.style.cssText = "font:700 1.6rem system-ui;padding:.5rem .9rem;border:1px solid #e6e8f0;border-radius:10px;width:190px;text-align:center";

  function nieuweVraag() {
    var a = 2 + Math.floor(Math.random() * 11);
    var b = 2 + Math.floor(Math.random() * 11);
    if (Math.random() < 0.5) {
      vraag = a + " × " + b + " = ?";
      antwoord = a * b;
    } else {
      vraag = (a * b) + " ÷ " + a + " = ?";
      antwoord = b;
    }
    invoer.value = "";
    teken();
  }

  function nieuw() {
    score = 0; goed = 0; fout = 0; ronde = 0; klaar = false; rest = TIJD; start = performance.now();
    klad.textContent = "Soms keer, soms gedeeld door. Vul in en druk op Enter.";
    Speelhal.bezig(0);
    clearInterval(klokLoop);
    if (TIJD > 0) klokLoop = setInterval(function () { rest--; if (rest <= 0) einde(); else klad.textContent = "Nog " + rest + " seconden."; }, 1000);
    nieuweVraag();
  }

  function geef() {
    if (klaar) return;
    var w = invoer.value.trim();
    if (w === "") return;
    if (Number(w) === antwoord) { goed++; score += 10; Speelhal.bezig(score); }
    else { fout++; score = Math.max(0, score - 2); Speelhal.bezig(score); }
    ronde++;
    if (TIJD === 0 && ronde >= RONDES) { einde(); return; }
    nieuweVraag();
  }

  function einde() {
    klaar = true; clearInterval(klokLoop);
    var ms = Math.round(performance.now() - start);
    scherm.innerHTML = "";
    var slot = document.createElement("div");
    slot.style.cssText = "font:600 1.3rem system-ui";
    slot.textContent = "Klaar: " + goed + " goed, " + fout + " fout.";
    scherm.appendChild(slot);
    klad.textContent = "Druk op Opnieuw om nog eens te spelen.";
    Speelhal.klaar({ score: score, tijdMs: ms, zetten: goed + fout, gewonnen: goed > fout, detail: goed + " goed, " + fout + " fout" });
  }

  function teken() {
    scherm.innerHTML = "";
    var v = document.createElement("div");
    v.style.cssText = "font:700 2.2rem system-ui";
    v.textContent = vraag;
    scherm.appendChild(v);
    scherm.appendChild(invoer);
    var k = document.createElement("button");
    k.type = "button"; k.className = "knopje klein"; k.textContent = "Antwoorden";
    k.addEventListener("click", geef);
    scherm.appendChild(k);
    invoer.focus();
  }

  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") geef(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
