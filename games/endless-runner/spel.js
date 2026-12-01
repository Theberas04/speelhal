// Endless runner: blijf rennen en spring over de blokken.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 520, Ho = 340, GROND = Ho - 50;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = Ho;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var fy, vy, opGrond, blokken, score, loop, klaar, tick, tem;

  function nieuw() {
    fy = GROND; vy = 0; opGrond = true; blokken = [];
    score = 0; tick = 0; klaar = false; tem = 3;
    Speelhal.bezig(0);
    teken();
    clearInterval(loop);
    loop = setInterval(stap, 25);
  }

  function spring() {
    if (klaar || !opGrond) return;
    vy = -10.4;
    opGrond = false;
  }

  function stap() {
    if (klaar) return;
    tick++;
    vy += 0.62;
    fy += vy;
    if (fy >= GROND) { fy = GROND; vy = 0; opGrond = true; }
    if (Math.random() < 0.02 + tick / 40000) {
      blokken.push({ x: W + 20, h: 26 + Math.random() * 34 });
    }
    blokken.forEach(function (b) { b.x -= tem; });
    blokken = blokken.filter(function (b) { return b.x > -40; });
    for (var i = 0; i < blokken.length; i++) {
      var b = blokken[i];
      if (b.x < 118 && b.x + 24 > 74 && fy > GROND - b.h) return einde();
    }
    if (tick % 90 === 0 && tem < 7) tem += 0.5;
    score = Math.floor(tick / 3);
    Speelhal.bezig(score);
    teken();
  }

  function einde() {
    klaar = true;
    clearInterval(loop);
    Speelhal.klaar({ score: score, gewonnen: false, detail: "afstand " + score });
  }

  function teken() {
    stift.fillStyle = "#bfdbfe";
    stift.fillRect(0, 0, W, Ho);
    stift.fillStyle = "#e5e7eb";
    stift.fillRect(0, GROND, W, Ho - GROND);
    stift.fillStyle = "#16a34a";
    stift.fillRect(0, GROND, W, 6);
    blokken.forEach(function (b) {
      stift.fillStyle = "#475569";
      stift.fillRect(b.x, GROND - b.h, 24, b.h);
    });
    stift.fillStyle = "#1d4ed8";
    stift.fillRect(74, fy - 34, 44, 34);
    stift.fillStyle = "#1e3a8a";
    stift.fillRect(74, fy - 34, 44, 8);
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === " " || k === "arrowup" || k === "w") spring();
  });
  doek.addEventListener("click", spring);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
