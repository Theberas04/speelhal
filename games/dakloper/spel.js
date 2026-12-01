// Dakloper: spring van dak naar dak en blijf op de gebouwen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 520, Ho = 380, GROND = Ho - 30;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = Ho;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var fy, vy, daken, score, loop, klaar, tick, tem;

  function nieuw() {
    daken = [{ x: 0, breedte: 200, top: GROND }];
    fy = GROND; vy = 0; score = 0; tick = 0; klaar = false; tem = 3;
    Speelhal.bezig(0);
    teken();
    clearInterval(loop);
    loop = setInterval(stap, 25);
  }

  function spring() { if (!klaar && opDak(fy)) { vy = -11; } }

  function opDak(feet) {
    for (var i = 0; i < daken.length; i++) {
      var d = daken[i];
      if (96 >= d.x - 18 && 96 <= d.x + d.breedte + 18 && feet >= d.top - 6 && feet <= d.top + 8) return true;
    }
    return false;
  }

  function dakTop(x) {
    for (var i = 0; i < daken.length; i++) {
      var d = daken[i];
      if (x >= d.x && x <= d.x + d.breedte) return d.top;
    }
    return null;
  }

  function stap() {
    if (klaar) return;
    tick++;
    daken.forEach(function (d) { d.x -= tem; });
    daken = daken.filter(function (d) { return d.x + d.breedte > -20; });
    var laatste = daken[daken.length - 1];
    if (!laatste || laatste.x + laatste.breedte < W - 60) {
      var top = Math.max(120, Math.min(GROND, (laatste ? laatste.top : GROND) + (Math.random() < 0.5 ? -70 : 70)));
      daken.push({ x: W + 40 + Math.random() * 60, breedte: 90 + Math.random() * 90, top: top });
    }
    vy += 0.62;
    fy += vy;
    var t = dakTop(96);
    if (t !== null && fy >= t && fy <= t + 26 && vy >= 0) { fy = t; vy = 0; }
    if (fy > Ho + 30) return einde();
    if (tick % 100 === 0 && tem < 7) tem += 0.5;
    score = Math.floor(tick / 4);
    Speelhal.bezig(score);
    teken();
  }

  function einde() {
    klaar = true;
    clearInterval(loop);
    Speelhal.klaar({ score: score, gewonnen: false, detail: "gevallen na " + score });
  }

  function teken() {
    stift.fillStyle = "#0b1020";
    stift.fillRect(0, 0, W, Ho);
    daken.forEach(function (d) {
      stift.fillStyle = "#334155";
      stift.fillRect(d.x, d.top, d.breedte, Ho - d.top);
      stift.fillStyle = "#64748b";
      stift.fillRect(d.x, d.top, d.breedte, 8);
      stift.fillStyle = "#facc15";
      for (var vx = d.x + 12; vx < d.x + d.breedte - 12; vx += 30) {
        stift.fillRect(vx, d.top + 24, 14, 14);
      }
    });
    stift.fillStyle = "#38bdf8";
    stift.fillRect(80, fy - 28, 32, 28);
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === " " || k === "arrowup" || k === "w") spring();
  });
  doek.addEventListener("click", spring);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
