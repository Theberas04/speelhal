// Dubbel springen: twee keer zoveel hoogte om hoge blokken te halen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 520, Ho = 380, GROND = Ho - 50;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = Ho;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var fy, vy, sprongen, blokken, score, loop, klaar, tick, tem;

  function nieuw() {
    fy = GROND; vy = 0; sprongen = 2; blokken = [];
    score = 0; tick = 0; klaar = false; tem = 3.4;
    Speelhal.bezig(0);
    teken();
    clearInterval(loop);
    loop = setInterval(stap, 25);
  }

  function spring() {
    if (klaar || sprongen <= 0) return;
    vy = -9.6;
    sprongen--;
  }

  function stap() {
    if (klaar) return;
    tick++;
    vy += 0.6;
    fy += vy;
    if (fy >= GROND) { fy = GROND; vy = 0; sprongen = 2; }
    if (Math.random() < 0.025 + tick / 40000) {
      blokken.push({ x: W + 20, h: 40 + Math.random() * 70 });
    }
    blokken.forEach(function (b) { b.x -= tem; });
    blokken = blokken.filter(function (b) { return b.x > -40; });
    for (var i = 0; i < blokken.length; i++) {
      var b = blokken[i];
      if (b.x < 118 && b.x + 26 > 74 && fy > GROND - b.h) return einde();
    }
    if (tick % 80 === 0 && tem < 8) tem += 0.5;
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
    var lucht = stift.createLinearGradient(0, 0, 0, Ho);
    lucht.addColorStop(0, "#312e81");
    lucht.addColorStop(1, "#5b21b6");
    stift.fillStyle = lucht;
    stift.fillRect(0, 0, W, Ho);
    stift.fillStyle = "#1e293b";
    stift.fillRect(0, GROND, W, Ho - GROND);
    blokken.forEach(function (b) {
      stift.fillStyle = "#f97316";
      stift.fillRect(b.x, GROND - b.h, 26, b.h);
    });
    stift.fillStyle = "#facc15";
    stift.beginPath();
    stift.arc(94, fy - 18, 16, 0, Math.PI * 2);
    stift.fill();
    // twee kleine vleugeltjes als teken van de dubbele sprong
    stift.fillStyle = "#fef9c3";
    stift.beginPath(); stift.ellipse(78, fy - 24, 10, 5, -0.5, 0, Math.PI * 2); stift.fill();
    stift.beginPath(); stift.ellipse(110, fy - 24, 10, 5, 0.5, 0, Math.PI * 2); stift.fill();
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === " " || k === "arrowup" || k === "w") spring();
  });
  doek.addEventListener("click", spring);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
