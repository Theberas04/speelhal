// Mieren opruimen: verzamel de kruimels voor de mieren er zijn.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 460, Ho = 400;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = Ho;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var kruimels, mieren, score, tijd, loop, klokLoop, klaar, geboren;

  function nieuw() {
    kruimels = []; mieren = []; score = 0; tijd = 30; klaar = false; geboren = 0;
    for (var i = 0; i < 12; i++) voegKruimel();
    Speelhal.bezig(0); teken();
    clearInterval(loop); clearInterval(klokLoop);
    loop = setInterval(stap, 33);
    klokLoop = setInterval(function () { tijd--; if (tijd <= 0) einde(); }, 1000);
  }

  function voegKruimel() {
    kruimels.push({ x: 40 + Math.random() * (W - 80), y: 60 + Math.random() * (Ho - 100), r: 5 });
  }

  function stap() {
    if (klaar) return;
    if (geboren < 30 && Math.random() < 0.05) {
      geboren++;
      var kant = Math.random() < 0.5 ? -1 : 1;
      mieren.push({ x: kant < 0 ? -10 : W + 10, y: 60 + Math.random() * (Ho - 100), v: 0.6, doel: null });
    }
    mieren.forEach(function (m) {
      if (!m.doel) {
        var dichtst = null, dd = 1e9;
        kruimels.forEach(function (k) { var d = Math.hypot(k.x - m.x, k.y - m.y); if (d < dd) { dd = d; dichtst = k; } });
        m.doel = dichtst;
      }
      var k = m.doel;
      if (k) {
        var dx = k.x - m.x, dy = k.y - m.y, d = Math.hypot(dx, dy);
        if (d < 8) {
          var idx = kruimels.indexOf(k);
          if (idx >= 0) kruimels.splice(idx, 1);
          m.doel = null;
        } else { m.x += dx / d * m.v; m.y += dy / d * m.v; }
      }
    });
    teken();
  }

  doek.addEventListener("click", function (e) {
    if (klaar) return;
    var r = doek.getBoundingClientRect();
    var mx = (e.clientX - r.left) * (W / r.width), my = (e.clientY - r.top) * (Ho / r.height);
    for (var i = kruimels.length - 1; i >= 0; i--) {
      if (Math.hypot(kruimels[i].x - mx, kruimels[i].y - my) < 24) {
        kruimels.splice(i, 1); score += 10; Speelhal.bezig(score); return;
      }
    }
  });

  function einde() {
    klaar = true;
    clearInterval(loop); clearInterval(klokLoop);
    Speelhal.klaar({ score: score, gewonnen: score >= 120, detail: (score / 10) + " kruimels verzameld" });
  }

  function teken() {
    stift.fillStyle = "#fdf6e3"; stift.fillRect(0, 0, W, Ho);
    stift.fillStyle = "#1b1f2a"; stift.font = "700 15px system-ui";
    stift.fillText("Tijd: " + tijd + "s   Punten: " + score, 12, 22);
    kruimels.forEach(function (k) {
      stift.fillStyle = "#d98c3f";
      stift.beginPath(); stift.arc(k.x, k.y, k.r, 0, Math.PI * 2); stift.fill();
    });
    mieren.forEach(function (m) {
      stift.fillStyle = "#3b2a1a";
      stift.beginPath(); stift.arc(m.x, m.y, 5, 0, Math.PI * 2); stift.fill();
      stift.beginPath(); stift.arc(m.x - 7, m.y, 4, 0, Math.PI * 2); stift.fill();
      stift.beginPath(); stift.arc(m.x + 7, m.y, 4, 0, Math.PI * 2); stift.fill();
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
