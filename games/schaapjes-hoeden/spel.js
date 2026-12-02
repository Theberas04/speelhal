// Schaapjes hoeden: houd de kudde bij elkaar.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 460, Ho = 400;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = Ho;
  doek.style.touchAction = "none";
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var MIDX = W / 2, MIDY = Ho / 2 + 20, STRAAL = 120;
  var schapen, hond, score, tijd, loop, klokLoop, klaar;

  function nieuw() {
    schapen = [];
    for (var i = 0; i < 6; i++) schapen.push({ x: MIDX + (Math.random() - 0.5) * 80, y: MIDY + (Math.random() - 0.5) * 80, vx: 0, vy: 0 });
    hond = { x: MIDX, y: 40, actief: false };
    score = 0; tijd = 30; klaar = false;
    Speelhal.bezig(0); teken();
    clearInterval(loop); clearInterval(klokLoop);
    loop = setInterval(stap, 33);
    klokLoop = setInterval(function () { tel(); tijd--; if (tijd <= 0) einde(); }, 1000);
  }

  function tel() {
    if (klaar) return;
    var binnen = schapen.filter(function (s) { return Math.hypot(s.x - MIDX, s.y - MIDY) <= STRAAL; }).length;
    score += binnen * 5;
    Speelhal.bezig(score);
  }

  function stap() {
    if (klaar) return;
    schapen.forEach(function (s) {
      s.vx += (Math.random() - 0.5) * 0.6;
      s.vy += (Math.random() - 0.5) * 0.6;
      if (hond.actief) {
        var dx = s.x - hond.x, dy = s.y - hond.y, d = Math.hypot(dx, dy);
        if (d < 70 && d > 0.1) { s.vx += dx / d * 0.9; s.vy += dy / d * 0.9; }
      }
      s.vx *= 0.9; s.vy *= 0.9;
      s.x = Math.max(14, Math.min(W - 14, s.x + s.vx));
      s.y = Math.max(14, Math.min(Ho - 14, s.y + s.vy));
    });
    teken();
  }

  function wijs(e) {
    var r = doek.getBoundingClientRect();
    var t = e.touches ? e.touches[0] : e;
    hond.x = (t.clientX - r.left) * (W / r.width);
    hond.y = (t.clientY - r.top) * (Ho / r.height);
    hond.actief = true;
  }
  doek.addEventListener("pointermove", wijs);
  doek.addEventListener("pointerdown", wijs);
  doek.addEventListener("pointerup", function () { hond.actief = false; });
  doek.addEventListener("pointerleave", function () { hond.actief = false; });

  function einde() {
    klaar = true;
    clearInterval(loop); clearInterval(klokLoop);
    Speelhal.klaar({ score: score, gewonnen: score >= 350, detail: score + " punten met de kudde" });
  }

  function teken() {
    stift.fillStyle = "#e8f5d8";
    stift.fillRect(0, 0, W, Ho);
    stift.strokeStyle = "#7cb342";
    stift.setLineDash([8, 6]); stift.lineWidth = 3;
    stift.beginPath(); stift.arc(MIDX, MIDY, STRAAL, 0, Math.PI * 2); stift.stroke();
    stift.setLineDash([]);
    stift.fillStyle = "#1b1f2a"; stift.font = "700 15px system-ui";
    stift.fillText("Tijd: " + tijd + "s   Punten: " + score, 12, 24);
    schapen.forEach(function (s) {
      stift.fillStyle = "#ffffff";
      stift.beginPath(); stift.ellipse(s.x, s.y, 13, 10, 0, 0, Math.PI * 2); stift.fill();
      stift.strokeStyle = "#c9cdd6"; stift.stroke();
      stift.fillStyle = "#4b5563";
      stift.beginPath(); stift.arc(s.x + 9, s.y - 4, 4, 0, Math.PI * 2); stift.fill();
    });
    stift.fillStyle = "#8d6e63";
    stift.beginPath(); stift.arc(hond.x, hond.y, 9, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#5d4037";
    stift.beginPath(); stift.arc(hond.x - 7, hond.y - 5, 5, 0, Math.PI * 2); stift.fill();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
