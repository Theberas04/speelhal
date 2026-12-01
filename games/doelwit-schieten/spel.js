// Doelwit schieten: mik met de muis en raak de bewegende doelwitten.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 480, Ho = 380;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = Ho;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var mik, doelen, score, geboren, loop, klaar, geflitst;

  var DOEL = 12;

  function nieuw() {
    mik = { x: W / 2, y: Ho / 2 };
    doelen = []; score = 0; geboren = 0; klaar = false; geflitst = 0;
    Speelhal.bezig(0);
    teken();
    clearInterval(loop);
    loop = setInterval(stap, 33);
  }

  function spawn() {
    if (geboren >= DOEL) return;
    geboren++;
    doelen.push({
      x: 50 + Math.random() * (W - 100),
      y: 50 + Math.random() * (Ho - 100),
      r: 22,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2
    });
  }

  function stap() {
    if (klaar) return;
    if (Math.random() < 0.05) spawn();
    doelen.forEach(function (d) {
      d.x += d.vx; d.y += d.vy;
      if (d.x < d.r || d.x > W - d.r) d.vx *= -1;
      if (d.y < d.r || d.y > Ho - d.r) d.vy *= -1;
    });
    if (geboren >= DOEL && doelen.length === 0) return einde();
    teken();
  }

  function schiet() {
    if (klaar) return;
    for (var i = doelen.length - 1; i >= 0; i--) {
      var d = doelen[i];
      if (Math.sqrt((d.x - mik.x) * (d.x - mik.x) + (d.y - mik.y) * (d.y - mik.y)) < d.r) {
        doelen.splice(i, 1);
        score += 10; geflitst++;
        Speelhal.bezig(score);
        return;
      }
    }
  }

  function einde() {
    klaar = true;
    clearInterval(loop);
    Speelhal.klaar({ score: score, zetten: geflitst, gewonnen: score >= 80, detail: geflitst + " van " + DOEL + " geraakt" });
  }

  function teken() {
    stift.fillStyle = "#0b1020";
    stift.fillRect(0, 0, W, Ho);
    doelen.forEach(function (d) {
      stift.fillStyle = "#ef476f";
      stift.beginPath(); stift.arc(d.x, d.y, d.r, 0, Math.PI * 2); stift.fill();
      stift.fillStyle = "#fca5a5";
      stift.beginPath(); stift.arc(d.x, d.y, d.r * 0.4, 0, Math.PI * 2); stift.fill();
    });
    stift.strokeStyle = "#38bdf8";
    stift.beginPath(); stift.arc(mik.x, mik.y, 16, 0, Math.PI * 2); stift.stroke();
    stift.beginPath();
    stift.moveTo(mik.x - 22, mik.y); stift.lineTo(mik.x - 6, mik.y);
    stift.moveTo(mik.x + 6, mik.y); stift.lineTo(mik.x + 22, mik.y);
    stift.moveTo(mik.x, mik.y - 22); stift.lineTo(mik.x, mik.y - 6);
    stift.moveTo(mik.x, mik.y + 6); stift.lineTo(mik.x, mik.y + 22);
    stift.stroke();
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
