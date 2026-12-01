// Noten lezen: welke noot staat er
// Noten lezen -- Welke noot staat er?
// Soort: arcade. De score telt als: punten.
// Besturing: muis.
// Noten lezen hoort bij de Speelhal en werkt alleen binnen #vlak.
// Opgebouwd volgens het spelcontract van de Speelhal.
// Alles staat in één IIFE met "use strict".
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 600; doek.height = 200;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  var LETTERS = ["C", "D", "E", "F", "G", "A", "B"];
  var Y = { C: 220, D: 210, E: 200, F: 190, G: 180, A: 170, B: 160 };
  var vraag, antwoord, gedaan, score, klaar, knoppen = [];
  var paneel = document.createElement("div");
  paneel.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center";
  vlak.appendChild(paneel);
  var knoppenrij = document.createElement("div"); knoppenrij.className = "grid";
  knoppenrij.style.gridTemplateColumns = "repeat(4, 84px)"; knoppenrij.style.gap = "10px";
  paneel.appendChild(knoppenrij);
  for (var i = 0; i < 4; i++) (function () {
    var k = document.createElement("button"); k.type = "button"; k.className = "knopje klein"; k.textContent = "";
    k.addEventListener("click", function () { if (k.textContent) kies(k.textContent); });
    knoppen.push(k); knoppenrij.appendChild(k);
  })();
  function nieuw() { gedaan = 0; score = 0; klaar = false; Speelhal.bezig(0); nieuweVraag(); }
  function nieuweVraag() {
    antwoord = LETTERS[Math.floor(Math.random() * LETTERS.length)];
    var opties = [antwoord];
    while (opties.length < 4) { var l = LETTERS[Math.floor(Math.random() * LETTERS.length)]; if (opties.indexOf(l) < 0) opties.push(l); }
    opties.sort(function () { return Math.random() - 0.5; });
    for (var i = 0; i < 4; i++) knoppen[i].textContent = opties[i];
    vraag = antwoord; teken();
  }
  function kies(l) {
    if (klaar) return;
    gedaan++;
    if (l === antwoord) { score += 10; Speelhal.bezig(score); klad.textContent = "Goed!"; }
    else { score = Math.max(0, score - 3); Speelhal.bezig(score); klad.textContent = "Mis, het was " + antwoord + "."; }
    if (gedaan >= 10) return einde();
    nieuweVraag();
  }
  function einde() { klaar = true; Speelhal.klaar({ score: score, gewonnen: score >= 60, detail: score + " punten" }); }
  function teken() {
    stift.fillStyle = "#fff"; stift.fillRect(0, 0, 600, 200);
    stift.strokeStyle = "#1b1f2a"; stift.lineWidth = 1.4;
    for (var i = 0; i < 5; i++) { stift.beginPath(); stift.moveTo(180, 150 + i * 12); stift.lineTo(420, 150 + i * 12); stift.stroke(); }
    var y = 150 + (Y[vraag] - 160) / 10 * 12;
    stift.fillStyle = "#7c3aed"; stift.beginPath(); stift.ellipse ? stift.ellipse(300, y, 9, 7, 0, 0, 6.284) : stift.arc(300, y, 8, 0, 6.284); stift.fill();
    stift.strokeStyle = "#7c3aed"; stift.beginPath(); stift.moveTo(309, y); stift.lineTo(309, y - 34); stift.stroke();
    stift.fillStyle = "#1b1f2a"; stift.font = "700 16px system-ui";
    stift.fillText("Welke noot? (" + gedaan + " van 10)", 200, 30);
  }
  window.spelOpnieuw = nieuw; nieuw();
})();
