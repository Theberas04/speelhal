// Springen over gaten: ren en spring over de gaten in de weg.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 520, Ho = 340, GROND = Ho - 50;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = Ho;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var fy, vy, opGrond, gaten, score, loop, klaar, tick, tem;

  function nieuw() {
    fy = GROND; vy = 0; opGrond = true; gaten = [];
    score = 0; tick = 0; klaar = false; tem = 4;
    Speelhal.bezig(0);
    teken();
    clearInterval(loop);
    loop = setInterval(stap, 25);
  }

  function spring() { if (!klaar && opGrond) { vy = -10.4; opGrond = false; } }

  function opGat(x) {
    for (var i = 0; i < gaten.length; i++) {
      if (x >= gaten[i].x && x <= gaten[i].x + gaten[i].breedte) return true;
    }
    return false;
  }

  function stap() {
    if (klaar) return;
    tick++;
    if (tick % 60 === 0 || (gaten.length === 0)) {
      if (gaten.length === 0 || gaten[gaten.length - 1].x < W - 120) {
        gaten.push({ x: W + 40, breedte: 60 + Math.random() * 50 });
      }
    }
    gaten.forEach(function (g) { g.x -= tem; });
    gaten = gaten.filter(function (g) { return g.x + g.breedte > -20; });
    vy += 0.62;
    fy += vy;
    var steun = !opGat(74) && !opGat(118);
    if (fy >= GROND && steun) { fy = GROND; vy = 0; opGrond = true; }
    else if (fy >= GROND && !steun) opGrond = false;
    if (fy > Ho + 20) return einde();
    if (tick % 90 === 0 && tem < 8) tem += 0.5;
    score = Math.floor(tick / 3);
    Speelhal.bezig(score);
    teken();
  }

  function einde() {
    klaar = true;
    clearInterval(loop);
    Speelhal.klaar({ score: score, gewonnen: false, detail: "gevallen na " + score });
  }

  function teken() {
    stift.fillStyle = "#0f172a";
    stift.fillRect(0, 0, W, Ho);
    stift.fillStyle = "#334155";
    stift.fillRect(0, GROND, W, Ho - GROND);
    stift.fillStyle = "#0f172a";
    gaten.forEach(function (g) {
      stift.fillStyle = "#0b1020";
      stift.fillRect(g.x, GROND, g.breedte, Ho - GROND);
      stift.strokeStyle = "#f59e0b";
      stift.strokeRect(g.x, GROND, g.breedte, Ho - GROND);
    });
    stift.fillStyle = "#38bdf8";
    stift.beginPath();
    stift.arc(96, fy - 16, 16, 0, Math.PI * 2);
    stift.fill();
    stift.fillStyle = "#082f49";
    stift.fillRect(96 - 6, fy - 22, 4, 4);
    stift.fillRect(96 + 2, fy - 22, 4, 4);
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === " " || k === "arrowup" || k === "w") spring();
  });
  doek.addEventListener("click", spring);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
