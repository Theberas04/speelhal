// Kanon mikken: reken met de zwaartekracht en raak het doel.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 520, Ho = 400, GROND = Ho - 30, KX = 70, KY = GROND - 20;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = Ho;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var projectiel, doel, score, schoten, loop, klaar, mik;

  function nieuw() {
    projectiel = null;
    doel = { x: W - 110, y: Ho * 0.45, r: 32 };
    score = 0; schoten = 0; klaar = false;
    mik = { x: W / 2, y: Ho / 2 };
    Speelhal.bezig(0);
    teken();
    clearInterval(loop);
    loop = setInterval(stap, 20);
  }

  function schiet() {
    if (klaar || projectiel || schoten >= 5) return;
    var dx = mik.x - KX, dy = mik.y - KY;
    var len = Math.sqrt(dx * dx + dy * dy) || 1;
    var kracht = Math.min(14, len * 0.04 + 5);
    projectiel = { x: KX, y: KY, vx: dx / len * kracht, vy: dy / len * kracht };
    schoten++;
  }

  function stap() {
    if (klaar || !projectiel) { teken(); return; }
    projectiel.vy += 0.32;
    projectiel.x += projectiel.vx;
    projectiel.y += projectiel.vy;
    if (Math.sqrt((projectiel.x - doel.x) * (projectiel.x - doel.x) + (projectiel.y - doel.y) * (projectiel.y - doel.y)) < doel.r) {
      score += 20;
      Speelhal.bezig(score);
      projectiel = null;
      doel.x = 120 + Math.random() * (W - 220);
      doel.y = 60 + Math.random() * (GROND - 140);
      if (schoten >= 5) return einde();
      teken();
      return;
    }
    if (projectiel.x < -20 || projectiel.x > W + 20 || projectiel.y > Ho + 20) {
      projectiel = null;
      if (schoten >= 5) return einde();
    }
    teken();
  }

  function einde() {
    klaar = true;
    clearInterval(loop);
    Speelhal.klaar({ score: score, zetten: schoten, gewonnen: score >= 60, detail: score + " punten in " + schoten + " schoten" });
  }

  function teken() {
    var lucht = stift.createLinearGradient(0, 0, 0, Ho);
    lucht.addColorStop(0, "#0f172a");
    lucht.addColorStop(1, "#1e293b");
    stift.fillStyle = lucht;
    stift.fillRect(0, 0, W, Ho);
    stift.fillStyle = "#15803d";
    stift.fillRect(0, GROND, W, Ho - GROND);
    stift.fillStyle = "#64748b";
    stift.beginPath(); stift.arc(KX, KY, 16, 0, Math.PI * 2); stift.fill();
    var h = Math.atan2(mik.y - KY, mik.x - KX);
    stift.strokeStyle = "#e2e8f0";
    stift.lineWidth = 6;
    stift.beginPath(); stift.moveTo(KX, KY); stift.lineTo(KX + Math.cos(h) * 30, KY + Math.sin(h) * 30); stift.stroke();
    stift.lineWidth = 1;
    stift.fillStyle = "#ef476f";
    stift.beginPath(); stift.arc(doel.x, doel.y, doel.r, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#fef9c3";
    stift.beginPath(); stift.arc(doel.x, doel.y, doel.r * 0.4, 0, Math.PI * 2); stift.fill();
    if (projectiel) {
      stift.fillStyle = "#facc15";
      stift.beginPath(); stift.arc(projectiel.x, projectiel.y, 6, 0, Math.PI * 2); stift.fill();
    }
  }

  doek.addEventListener("mousemove", function (e) {
    var r = doek.getBoundingClientRect();
    mik.x = e.clientX - r.left; mik.y = e.clientY - r.top;
  });
  doek.addEventListener("click", schiet);
  document.addEventListener("keydown", function (e) {
    if (e.key === " ") schiet();
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
