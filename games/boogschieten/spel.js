// Boogschieten: mik en raak de roos met je pijlen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 520, Ho = 400, BX = 60, BY = Ho / 2, TX = W - 90;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = Ho;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var pijl, score, pijlen, loop, klaar, mik;

  function nieuw() {
    pijl = null; score = 0; pijlen = 0; klaar = false;
    mik = { x: W / 2, y: Ho / 2 };
    Speelhal.bezig(0);
    teken();
    clearInterval(loop);
    loop = setInterval(stap, 22);
  }

  function schiet() {
    if (klaar || pijl || pijlen >= 6) return;
    var h = Math.atan2(mik.y - BY, mik.x - BX);
    var snelheid = 12;
    pijl = { x: BX, y: BY, vx: Math.cos(h) * snelheid, vy: Math.sin(h) * snelheid };
    pijlen++;
  }

  function ring(y) {
    var d = Math.abs(y - BY);
    if (d < 16) return 50;
    if (d < 34) return 30;
    if (d < 58) return 15;
    return 0;
  }

  function stap() {
    if (klaar || !pijl) { teken(); return; }
    pijl.x += pijl.vx;
    pijl.y += pijl.vy;
    if (pijl.x >= TX) {
      score += ring(pijl.y);
      Speelhal.bezig(score);
      pijl = null;
      if (pijlen >= 6) return einde();
    } else if (pijl.x < 0 || pijl.y < 0 || pijl.y > Ho) {
      pijl = null;
      if (pijlen >= 6) return einde();
    }
    teken();
  }

  function einde() {
    klaar = true;
    clearInterval(loop);
    Speelhal.klaar({ score: score, zetten: pijlen, gewonnen: score >= 100, detail: score + " punten met " + pijlen + " pijlen" });
  }

  function teken() {
    stift.fillStyle = "#14532d";
    stift.fillRect(0, 0, W, Ho);
    stift.fillStyle = "#166534";
    stift.fillRect(0, Ho - 60, W, 60);
    var ringen = [[58, "#f8fafc"], [44, "#38bdf8"], [30, "#ef4444"], [16, "#facc15"]];
    ringen.forEach(function (r) {
      stift.fillStyle = r[1];
      stift.beginPath(); stift.arc(TX, BY, r[0], 0, Math.PI * 2); stift.fill();
    });
    stift.strokeStyle = "#a16207";
    stift.lineWidth = 4;
    stift.beginPath(); stift.arc(BX, BY, 26, -1, 1, false); stift.stroke();
    stift.lineWidth = 1;
    var h = Math.atan2(mik.y - BY, mik.x - BX);
    stift.strokeStyle = "rgba(255,255,255,0.6)";
    stift.beginPath(); stift.moveTo(BX, BY); stift.lineTo(BX + Math.cos(h) * 120, BY + Math.sin(h) * 120); stift.stroke();
    if (pijl) {
      stift.strokeStyle = "#fef3c7";
      stift.lineWidth = 3;
      stift.beginPath(); stift.moveTo(pijl.x, pijl.y); stift.lineTo(pijl.x - pijl.vx, pijl.y - pijl.vy); stift.stroke();
      stift.lineWidth = 1;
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
