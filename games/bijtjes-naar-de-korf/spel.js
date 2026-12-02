// Bijtjes naar de korf: tik een bij en breng hem thuis.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 460, Ho = 400, THUIS = { x: W / 2, y: 40 };
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = Ho;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var bijen, geboren, thuis, score, tijd, loop, klokLoop, klaar;

  function nieuw() {
    bijen = []; geboren = 0; thuis = 0; score = 0; tijd = 30; klaar = false;
    Speelhal.bezig(0); teken();
    clearInterval(loop); clearInterval(klokLoop);
    loop = setInterval(stap, 33);
    klokLoop = setInterval(function () { tijd--; if (tijd <= 0) einde(); }, 1000);
  }

  function nieuwe() {
    if (geboren >= 25) return;
    geboren++;
    bijen.push({ x: 40 + Math.random() * (W - 80), y: 90 + Math.random() * (Ho - 130),
      hx: (Math.random() - 0.5) * 1.2, hy: (Math.random() - 0.5) * 1.2, doel: false });
  }

  function stap() {
    if (klaar) return;
    if (geboren < 25 && Math.random() < 0.06) nieuwe();
    bijen.forEach(function (b) {
      if (b.doel) {
        var dx = THUIS.x - b.x, dy = THUIS.y - b.y, d = Math.hypot(dx, dy);
        if (d < 16) { b.weg = true; thuis++; score += 10; Speelhal.bezig(score); }
        else { b.x += dx / d * 2.4; b.y += dy / d * 2.4; }
      } else {
        b.x += b.hx; b.y += b.hy;
        if (b.x < 20 || b.x > W - 20) b.hx *= -1;
        if (b.y < 70 || b.y > Ho - 20) b.hy *= -1;
      }
    });
    bijen = bijen.filter(function (b) { return !b.weg; });
    if (geboren >= 25 && bijen.length === 0) return einde();
    teken();
  }

  doek.addEventListener("click", function (e) {
    if (klaar) return;
    var r = doek.getBoundingClientRect();
    var mx = (e.clientX - r.left) * (W / r.width), my = (e.clientY - r.top) * (Ho / r.height);
    bijen.forEach(function (b) { if (Math.hypot(b.x - mx, b.y - my) < 24) b.doel = true; });
  });

  function einde() {
    klaar = true;
    clearInterval(loop); clearInterval(klokLoop);
    Speelhal.klaar({ score: score, zetten: thuis, gewonnen: thuis >= 12, detail: thuis + " bijtjes thuis" });
  }

  function teken() {
    stift.fillStyle = "#fff7e0"; stift.fillRect(0, 0, W, Ho);
    // korf
    stift.fillStyle = "#e6a817";
    for (var i = 0; i < 3; i++) { stift.beginPath(); stift.ellipse(THUIS.x, THUIS.y + i * 12, 40 - i * 4, 12, 0, 0, Math.PI * 2); stift.fill(); }
    stift.fillStyle = "#2c3e50"; stift.font = "700 15px system-ui";
    stift.fillText("Tijd: " + tijd + "s   Thuis: " + thuis, 12, Ho - 14);
    bijen.forEach(function (b) {
      stift.fillStyle = "#3b82f6"; stift.globalAlpha = 0.4;
      stift.beginPath(); stift.ellipse(b.x - 6, b.y - 8, 6, 4, -0.5, 0, Math.PI * 2); stift.fill();
      stift.globalAlpha = 1;
      stift.fillStyle = "#f6c000";
      stift.beginPath(); stift.ellipse(b.x, b.y, 12, 8, 0, 0, Math.PI * 2); stift.fill();
      stift.fillStyle = "#1b1f2a";
      stift.fillRect(b.x - 3, b.y - 8, 4, 16);
      stift.fillRect(b.x + 4, b.y - 8, 4, 16);
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
