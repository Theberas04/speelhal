// Hockey mikken: schiet de puck in de hoek
// Hockey mikken -- Schiet in de hoek.
// Soort: arcade. De score telt als: punten.
// Besturing: muis, vegen.
// Hockey mikken hoort bij de Speelhal en werkt alleen binnen #vlak.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 600; doek.height = 380;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  var GOAL = { x: 470, y: 40, w: 110, h: 80 }, start = { x: 110, y: 300 };
  var puck = null, richting = null, slepen = false, schoten, score, levend, raf;
  function nieuw() {
    puck = null; slepen = false; richting = null; schoten = 5; score = 0; levend = true; Speelhal.bezig(0);
    klad.textContent = "Sleep vanaf de puck en laat los. " + schoten + " schoten.";
    if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(lus);
  }
  function punt(e) { var r = doek.getBoundingClientRect(); return { x: (e.clientX - r.left) * 600 / r.width, y: (e.clientY - r.top) * 380 / r.height }; }
  doek.style.cursor = "crosshair";
  doek.addEventListener("mousedown", function (e) { if (schoten > 0 && !puck) { slepen = true; richting = punt(e); } });
  doek.addEventListener("mousemove", function (e) { if (slepen) richting = punt(e); });
  doek.addEventListener("mouseup", function () {
    if (!slepen) return; slepen = false; if (!richting) return;
    var dx = richting.x - start.x, dy = richting.y - start.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
    var kracht = Math.min(d, 240) * 0.085;
    puck = { x: start.x, y: start.y, vx: dx / d * kracht, vy: dy / d * kracht };
    schoten--;
  });
  function inGoal(x, y) { return x > GOAL.x && x < GOAL.x + GOAL.w && y > GOAL.y && y < GOAL.y + GOAL.h; }
  function stap() {
    if (!puck) return;
    puck.x += puck.vx; puck.y += puck.vy; puck.vx *= 0.985; puck.vy *= 0.985;
    if (inGoal(puck.x, puck.y)) {
      score += 20; Speelhal.bezig(score); puck = null;
      if (schoten <= 0) return einde();
      klad.textContent = "Doelpunt! Nog " + schoten + " schoten."; return;
    }
    if (Math.abs(puck.vx) + Math.abs(puck.vy) < 0.5 || puck.x < 0 || puck.x > 600 || puck.y < 0 || puck.y > 380) {
      puck = null; if (schoten <= 0) return einde();
      klad.textContent = "Mis. Nog " + schoten + " schoten.";
    }
  }
  function einde() { levend = false; Speelhal.klaar({ score: score, gewonnen: score > 0, detail: score + " punten" }); }
  function lus() { if (!levend) return; stap(); teken(); raf = requestAnimationFrame(lus); }
  function teken() {
    stift.fillStyle = "#eef4ff"; stift.fillRect(0, 0, 600, 380);
    stift.fillStyle = "#dbe7ff"; stift.fillRect(0, 0, 600, 20); stift.fillRect(0, 360, 600, 20);
    stift.fillStyle = "#7c3aed"; stift.fillRect(GOAL.x, GOAL.y, GOAL.w, GOAL.h);
    stift.strokeStyle = "#111"; stift.lineWidth = 4; stift.strokeRect(GOAL.x, GOAL.y, GOAL.w, GOAL.h);
    stift.fillStyle = "#2563eb"; stift.beginPath(); stift.arc(start.x, start.y, 9, 0, 6.284); stift.fill();
    if (slepen && richting) { stift.strokeStyle = "#0f9d58"; stift.lineWidth = 3; stift.beginPath(); stift.moveTo(start.x, start.y); stift.lineTo(richting.x, richting.y); stift.stroke(); }
    if (puck) { stift.fillStyle = "#1b1f2a"; stift.beginPath(); stift.arc(puck.x, puck.y, 8, 0, 6.284); stift.fill(); }
    stift.fillStyle = "#1b1f2a"; stift.font = "700 16px system-ui"; stift.fillText("Score " + score + "   schoten " + schoten, 14, 350);
  }
  window.spelOpnieuw = nieuw; nieuw();
})();
