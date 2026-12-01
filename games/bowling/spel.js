// Bowling: gooi de kegels om
// Bowling -- Tien keer gooien.
// Soort: arcade. De score telt als: punten.
// Besturing: muis.
// Bowling hoort bij de Speelhal en werkt alleen binnen #vlak.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 340; doek.height = 480;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  var pins, bal, worpen, score, levend, raf;
  function bouwPins() {
    pins = [];
    for (var rij = 0; rij < 4; rij++) for (var i = 0; i <= rij; i++) {
      pins.push({ x: 170 + i * 26 - rij * 13, y: 96 + rij * 30, r: 9, levend: true });
    }
  }
  function nieuw() {
    bouwPins(); bal = null; worpen = 10; score = 0; levend = true; Speelhal.bezig(0);
    klad.textContent = "Klik om te rollen. " + worpen + " worpen.";
    if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(lus);
  }
  function punt(e) { var r = doek.getBoundingClientRect(); return { x: (e.clientX - r.left) * 340 / r.width, y: (e.clientY - r.top) * 480 / r.height }; }
  doek.style.cursor = "pointer";
  doek.addEventListener("click", function (e) {
    if (!levend || bal || worpen <= 0) return;
    var p = punt(e); worpen--;
    bal = { x: 170, y: 450, vx: (p.x - 170) * 0.006, vy: -7 };
  });
  function stap() {
    if (!bal) return;
    bal.x += bal.vx; bal.y += bal.vy;
    for (var i = 0; i < pins.length; i++) {
      var p = pins[i];
      if (!p.levend) continue;
      var dx = bal.x - p.x, dy = bal.y - p.y;
      if (dx * dx + dy * dy < (p.r + 8) * (p.r + 8)) { p.levend = false; score += 10; Speelhal.bezig(score); }
    }
    if (bal.y < 20 || bal.x < 8 || bal.x > 332 || bal.y > 470) {
      bal = null;
      if (worpen <= 0) return einde();
      bouwPins(); klad.textContent = "Nog " + worpen + " worpen.";
    }
  }
  function einde() { levend = false; Speelhal.klaar({ score: score, gewonnen: score >= 50, detail: score + " punten" }); }
  function lus() { if (!levend) return; stap(); teken(); raf = requestAnimationFrame(lus); }
  function teken() {
    stift.fillStyle = "#e9d8b8"; stift.fillRect(0, 0, 340, 480);
    stift.fillStyle = "#c9a877"; stift.fillRect(20, 20, 300, 440);
    pins.forEach(function (p) {
      if (!p.levend) return;
      stift.fillStyle = "#fff"; stift.beginPath(); stift.arc(p.x, p.y, p.r, 0, 6.284); stift.fill();
      stift.strokeStyle = "#999"; stift.lineWidth = 1; stift.stroke();
    });
    if (bal) { stift.fillStyle = "#2563eb"; stift.beginPath(); stift.arc(bal.x, bal.y, 10, 0, 6.284); stift.fill(); }
    stift.fillStyle = "#1b1f2a"; stift.font = "700 16px system-ui"; stift.fillText("Score " + score + "   worpen " + worpen, 16, 462);
  }
  window.spelOpnieuw = nieuw; nieuw();
})();
