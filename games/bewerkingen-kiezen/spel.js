// Bewerkingen kiezen: vul de ontbrekende bewerking in.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var score, goed, fout, tijd, klaar, som, antwoord, juiste, klokLoop;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:14px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);
  var LABELS = { "+": "+", "-": "\u2212", "x": "\u00d7", ":": "\u00f7" };

  function nieuweSom() {
    var k = Math.floor(Math.random() * 4);
    var a, b;
    if (k === 3) { b = 2 + Math.floor(Math.random() * 9); a = b * (2 + Math.floor(Math.random() * 9)); }
    else { a = 2 + Math.floor(Math.random() * 12); b = 2 + Math.floor(Math.random() * 9); }
    var op = ["+", "-", "x", ":"][k];
    if (op === "+") antwoord = a + b;
    else if (op === "-") { if (a < b) { var t = a; a = b; b = t; } antwoord = a - b; }
    else if (op === "x") antwoord = a * b;
    else antwoord = a / b;
    juiste = op;
    som = a + " ? " + b + " = " + antwoord;
    teken();
  }

  function kies(op) {
    if (klaar) return;
    if (op === juiste) { goed++; score += 10; Speelhal.bezig(score); nieuweSom(); }
    else { fout++; score = Math.max(0, score - 4); Speelhal.bezig(score); }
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
    var v = document.createElement("div");
    v.style.cssText = "font:700 2rem system-ui";
    v.textContent = som;
    scherm.appendChild(v);
    var rij = document.createElement("div");
    rij.style.cssText = "display:flex;gap:10px";
    ["+", "-", "x", ":"].forEach(function (op) {
      var b = document.createElement("button");
      b.className = "knopje";
      b.textContent = LABELS[op];
      b.addEventListener("click", function () { kies(op); });
      rij.appendChild(b);
    });
    scherm.appendChild(rij);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
