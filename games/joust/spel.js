// Joust: fladder op je struisvogel, raap eieren en ontwijk de ridders.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 500, Ho = 400;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = Ho;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var vogel, eieren, vijanden, score, loop, klaar, tick;

  function nieuw() {
    vogel = { x: 90, y: Ho / 2, vy: 0 };
    eieren = [];
    vijanden = [];
    score = 0; klaar = false; tick = 0;
    for (var i = 0; i < 4; i++) eieren.push({ x: W + i * 150, y: 70 + Math.random() * (Ho - 140) });
    for (var j = 0; j < 2; j++) vijanden.push({ x: W + 240 + j * 220, y: 100 + Math.random() * (Ho - 200) });
    Speelhal.bezig(0);
    teken();
    clearInterval(loop);
    loop = setInterval(stap, 33);
  }

  function flap() { if (!klaar) vogel.vy = -5.2; }

  function stap() {
    if (klaar) return;
    tick++;
    vogel.vy += 0.35;
    vogel.y += vogel.vy;
    if (vogel.y < 16) { vogel.y = 16; vogel.vy = 0; }
    if (vogel.y > Ho - 16) return einde(false, "te diep gevallen");
    eieren.forEach(function (e) { e.x -= 2.6; });
    vijanden.forEach(function (v) { v.x -= 3; v.y += Math.sin(tick / 12 + v.x / 60) * 2; });
    if (eieren.length === 0 || eieren.every(function (e) { return e.x < W - 60; })) {
      eieren.push({ x: W + 40, y: 70 + Math.random() * (Ho - 140) });
    }
    vijanden = vijanden.filter(function (v) { return v.x > -30; });
    if (vijanden.length < 2) vijanden.push({ x: W + 40, y: 100 + Math.random() * (Ho - 200) });
    eieren.forEach(function (e) {
      if (Math.abs(e.x - vogel.x) < 22 && Math.abs(e.y - vogel.y) < 20) { e.x = -100; score += 10; Speelhal.bezig(score); }
    });
    eieren = eieren.filter(function (e) { return e.x >= 0; });
    for (var i = 0; i < vijanden.length; i++) {
      if (Math.abs(vijanden[i].x - vogel.x) < 24 && Math.abs(vijanden[i].y - vogel.y) < 20) {
        return einde(false, "geramd door een ridder");
      }
    }
    teken();
  }

  function einde(gewonnen, detail) {
    klaar = true;
    clearInterval(loop);
    Speelhal.klaar({ score: score, gewonnen: gewonnen, detail: detail });
  }

  function teken() {
    var lucht = stift.createLinearGradient(0, 0, 0, Ho);
    lucht.addColorStop(0, "#1e3a8a");
    lucht.addColorStop(1, "#7c3aed");
    stift.fillStyle = lucht;
    stift.fillRect(0, 0, W, Ho);
    eieren.forEach(function (e) {
      stift.fillStyle = "#fef9c3";
      stift.beginPath();
      stift.ellipse(e.x, e.y, 9, 12, 0, 0, Math.PI * 2);
      stift.fill();
    });
    vijanden.forEach(function (v) {
      stift.fillStyle = "#b91c1c";
      stift.beginPath(); stift.arc(v.x, v.y, 14, 0, Math.PI * 2); stift.fill();
      stift.fillStyle = "#ef4444";
      stift.beginPath(); stift.ellipse(v.x - 12, v.y - 6, 10, 5, -0.4, 0, Math.PI * 2); stift.fill();
    });
    stift.fillStyle = "#f8fafc";
    stift.beginPath(); stift.ellipse(vogel.x, vogel.y, 16, 11, 0, 0, Math.PI * 2); stift.fill();
    stift.beginPath(); stift.arc(vogel.x + 12, vogel.y - 8, 7, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#f59e0b";
    stift.beginPath();
    stift.moveTo(vogel.x + 18, vogel.y - 8);
    stift.lineTo(vogel.x + 30, vogel.y - 5);
    stift.lineTo(vogel.x + 18, vogel.y - 2);
    stift.closePath(); stift.fill();
    stift.fillStyle = "#334155";
    stift.fillRect(0, Ho - 14, W, 14);
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === " " || k === "arrowup" || k === "w") flap();
  });
  doek.addEventListener("click", flap);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
