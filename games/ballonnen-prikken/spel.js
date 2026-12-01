// Ballonnen prikken: prik ze voordat ze wegzweven.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 480, Ho = 420;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = Ho;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var ballonnen, geboren, score, geprikt, ontsnapt, loop, klaar;

  var KLEUREN = ["#ef476f", "#f59e0b", "#22c55e", "#3b82f6", "#a855f7"];

  function nieuw() {
    ballonnen = []; geboren = 0; score = 0; geprikt = 0; ontsnapt = 0; klaar = false;
    Speelhal.bezig(0);
    teken();
    clearInterval(loop);
    loop = setInterval(stap, 33);
  }

  function nieuwe() {
    if (geboren >= 20) return;
    geboren++;
    ballonnen.push({
      x: 40 + Math.random() * (W - 80),
      y: Ho + 30,
      r: 20 + Math.random() * 12,
      v: 1.1 + Math.random() * 0.9,
      kleur: KLEUREN[Math.floor(Math.random() * KLEUREN.length)]
    });
  }

  function stap() {
    if (klaar) return;
    if (geboren < 20 && Math.random() < 0.06) nieuwe();
    ballonnen.forEach(function (b) { b.y -= b.v; });
    var voor = ballonnen.length;
    ballonnen = ballonnen.filter(function (b) { return b.y > -30; });
    ontsnapt += voor - ballonnen.length;
    if (geboren >= 20 && ballonnen.length === 0) return einde();
    teken();
  }

  doek.addEventListener("click", function (e) {
    if (klaar) return;
    var r = doek.getBoundingClientRect();
    var mx = e.clientX - r.left, my = e.clientY - r.top;
    for (var i = ballonnen.length - 1; i >= 0; i--) {
      var b = ballonnen[i];
      if ((mx - b.x) * (mx - b.x) + (my - b.y) * (my - b.y) <= b.r * b.r) {
        ballonnen.splice(i, 1);
        score += 10; geprikt++;
        Speelhal.bezig(score);
        return;
      }
    }
  });

  function einde() {
    klaar = true;
    clearInterval(loop);
    Speelhal.klaar({ score: score, zetten: geboren, gewonnen: geprikt > 10, detail: geprikt + " geprikt, " + ontsnapt + " ontsnapt" });
  }

  function teken() {
    var lucht = stift.createLinearGradient(0, 0, 0, Ho);
    lucht.addColorStop(0, "#dbeafe");
    lucht.addColorStop(1, "#fef3c7");
    stift.fillStyle = lucht;
    stift.fillRect(0, 0, W, Ho);
    ballonnen.forEach(function (b) {
      stift.strokeStyle = "#94a3b8";
      stift.beginPath();
      stift.moveTo(b.x, b.y + b.r);
      stift.lineTo(b.x, b.y + b.r + 22);
      stift.stroke();
      stift.fillStyle = b.kleur;
      stift.beginPath();
      stift.ellipse(b.x, b.y, b.r * 0.85, b.r, 0, 0, Math.PI * 2);
      stift.fill();
      stift.fillStyle = "rgba(255,255,255,0.5)";
      stift.beginPath();
      stift.ellipse(b.x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.18, b.r * 0.28, 0, 0, Math.PI * 2);
      stift.fill();
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
