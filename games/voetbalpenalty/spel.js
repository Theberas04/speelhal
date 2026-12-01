// Voetbalpenalty: schiet de bal langs de keeper
// Voetbalpenalty -- Schiet langs de keeper.
// Soort: arcade. De score telt als: punten.
// Besturing: muis.
// Voetbalpenalty hoort bij de Speelhal en werkt alleen binnen #vlak.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 640; doek.height = 380;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  var DOELLIJN = 600, keeperY = 210, keeperRicht = 1, bal = null, straffen, score, doelen, levend, raf;
  function nieuw() {
    bal = null; straffen = 5; score = 0; doelen = 0; keeperY = 210; levend = true; Speelhal.bezig(0);
    klad.textContent = "Klik in het doel om te schieten. " + straffen + " penalty's.";
    if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(lus);
  }
  function punt(e) { var r = doek.getBoundingClientRect(); return { x: (e.clientX - r.left) * 640 / r.width, y: (e.clientY - r.top) * 380 / r.height }; }
  doek.style.cursor = "pointer";
  doek.addEventListener("click", function (e) {
    if (!levend || bal || straffen <= 0) return;
    var p = punt(e);
    if (p.x < 470) return;
    straffen--;
    bal = { x: 90, y: 300, tx: p.x, ty: Math.max(152, Math.min(268, p.y)) };
  });
  function stap() {
    keeperY += keeperRicht * 3.2;
    if (keeperY > 258) { keeperY = 258; keeperRicht = -1; }
    if (keeperY < 162) { keeperY = 162; keeperRicht = 1; }
    if (!bal) return;
    var dx = bal.tx - bal.x, dy = bal.ty - bal.y, d = Math.sqrt(dx * dx + dy * dy);
    if (d < 12 || bal.x >= DOELLIJN) return evalueer();
    bal.x += dx / d * 10; bal.y += dy / d * 10;
  }
  function evalueer() {
    var gered = Math.abs(bal.y - keeperY) < 46;
    if (gered) klad.textContent = "Gered! Nog " + straffen + " penalty's.";
    else { score += 10; doelen++; Speelhal.bezig(score); klad.textContent = "Doelpunt! Nog " + straffen + " penalty's."; }
    bal = null;
    if (straffen <= 0) einde();
  }
  function einde() { levend = false; Speelhal.klaar({ score: score, gewonnen: doelen > 2, detail: doelen + " van 5 benut" }); }
  function lus() { if (!levend) return; stap(); teken(); raf = requestAnimationFrame(lus); }
  function teken() {
    stift.fillStyle = "#e9f7ea"; stift.fillRect(0, 0, 640, 380);
    stift.fillStyle = "#d7ecd9"; stift.fillRect(0, 300, 640, 80);
    stift.strokeStyle = "#fff"; stift.lineWidth = 4; stift.beginPath(); stift.arc(90, 300, 40, 0, 6.284); stift.stroke();
    stift.strokeStyle = "#b8c9b9"; stift.lineWidth = 6;
    stift.strokeRect(470, 150, 130, 120);
    stift.fillStyle = "#1b1f2a"; stift.beginPath();
    stift.roundRect ? stift.roundRect(DOELLIJN - 4, keeperY - 34, 12, 68, 4) : stift.rect(DOELLIJN - 4, keeperY - 34, 12, 68);
    stift.fill();
    if (bal) { stift.fillStyle = "#111"; stift.beginPath(); stift.arc(bal.x, bal.y, 9, 0, 6.284); stift.fill(); }
    stift.fillStyle = "#1b1f2a"; stift.font = "700 16px system-ui"; stift.fillText("Doelpunten " + doelen + "   nog " + straffen, 14, 26);
  }
  window.spelOpnieuw = nieuw; nieuw();
})();
