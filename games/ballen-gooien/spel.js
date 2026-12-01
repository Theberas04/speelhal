// Ballen gooien: gooi de blikken om
// Ballen gooien -- Raak de blikken.
// Soort: arcade. De score telt als: punten.
// Besturing: muis.
// Ballen gooien hoort bij de Speelhal en werkt alleen binnen #vlak.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 600; doek.height = 380;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  var GROND = 344, blikken, bal, worpen, score, levend, raf;
  function bouwBlikken() {
    blikken = [];
    for (var rij = 0; rij < 3; rij++) for (var i = 0; i <= 2 - rij; i++) {
      blikken.push({ x: 400 + i * 48 + rij * 24, y: GROND - 18 - rij * 22, w: 40, h: 18, levend: true });
    }
  }
  function nieuw() {
    bouwBlikken(); bal = null; worpen = 8; score = 0; levend = true; Speelhal.bezig(0);
    klad.textContent = "Klik om te gooien. " + worpen + " ballen.";
    if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(lus);
  }
  function punt(e) { var r = doek.getBoundingClientRect(); return { x: (e.clientX - r.left) * 600 / r.width, y: (e.clientY - r.top) * 380 / r.height }; }
  doek.style.cursor = "pointer";
  doek.addEventListener("click", function (e) {
    if (!levend || bal || worpen <= 0) return;
    var p = punt(e); worpen--;
    bal = { x: -16, y: Math.max(12, Math.min(368, p.y)), vx: 11 };
  });
  function stap() {
    if (!bal) return;
    bal.x += bal.vx;
    for (var i = 0; i < blikken.length; i++) {
      var b = blikken[i];
      if (!b.levend) continue;
      if (bal.x > b.x - 8 && bal.x < b.x + b.w + 8 && bal.y > b.y - 8 && bal.y < b.y + b.h + 8) {
        b.levend = false; score += 10; Speelhal.bezig(score); bal = null; break;
      }
    }
    if (bal && bal.x > 620) bal = null;
    if (!bal && worpen <= 0) return einde();
  }
  function einde() { levend = false; Speelhal.klaar({ score: score, gewonnen: score > 0, detail: score + " punten" }); }
  function lus() { if (!levend) return; stap(); teken(); raf = requestAnimationFrame(lus); }
  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, 600, 380);
    stift.fillStyle = "#cdb08a"; stift.fillRect(0, GROND, 600, 380 - GROND);
    blikken.forEach(function (b) {
      if (!b.levend) return;
      stift.fillStyle = "#2563eb"; stift.fillRect(b.x, b.y, b.w, b.h);
      stift.fillStyle = "#c9d6f5"; stift.fillRect(b.x, b.y + 6, b.w, 3);
    });
    if (bal) { stift.fillStyle = "#e0632b"; stift.beginPath(); stift.arc(bal.x, bal.y, 8, 0, 6.284); stift.fill(); }
    stift.fillStyle = "#1b1f2a"; stift.font = "700 16px system-ui"; stift.fillText("Score " + score + "   ballen " + worpen, 14, 26);
  }
  window.spelOpnieuw = nieuw; nieuw();
})();
