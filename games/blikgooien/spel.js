// Blikgooien: gooi de blikjes om
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 360, H = 480;
  var canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  canvas.style.cssText = "touch-action:none;background:#eef4ff;";
  vlak.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Beweeg het mikpunt en tik om te gooien.";
  vlak.appendChild(klad);
  var rafId = 0, laatste = 0, klaar = false;
  function stop() { if (rafId) { cancelAnimationFrame(rafId); rafId = 0; } }
  function pos(e) {
    var r = canvas.getBoundingClientRect();
    var t = (e.touches && e.touches[0]) ? e.touches[0] : e;
    return { x: (t.clientX - r.left) * W / r.width, y: (t.clientY - r.top) * H / r.height };
  }
  function tekst(s, y, kleur) {
    ctx.fillStyle = kleur || "#1b1f2a";
    ctx.font = "bold 17px system-ui, sans-serif";
    ctx.fillText(s, 12, y);
  }

  var blikjes, mikX, mikY, richting, worpen, score, vliegt, balX, balY;

  function nieuw() {
    stop();
    blikjes = [];
    var startY = H - 160;
    for (var rij = 0; rij < 3; rij++) for (var k = 0; k <= rij; k++) {
      blikjes.push({ x: W / 2 - rij * 26 + k * 52, y: startY - (2 - rij) * 46, om: false });
    }
    mikX = W / 2; mikY = H - 340; richting = 1; worpen = 8; score = 0; vliegt = false; balX = 40; balY = H - 60; klaar = false; laatste = 0;
    Speelhal.bezig(0);
    rafId = requestAnimationFrame(loop);
  }
  function loop(ts) {
    if (klaar) return;
    if (!laatste) laatste = ts;
    var dt = Math.min(50, ts - laatste) / 1000;
    laatste = ts;
    if (!vliegt) {
      mikX += richting * 220 * dt;
      if (mikX > W - 30) richting = -1;
      if (mikX < 30) richting = 1;
      mikY = H - 340 + Math.sin(ts / 400) * 40;
    } else {
      balX += (mikX - balX) * Math.min(1, dt * 8);
      balY += (mikY - balY) * Math.min(1, dt * 8);
      if (Math.hypot(balX - mikX, balY - mikY) < 16) {
        var geraakt = null;
        blikjes.forEach(function (b) { if (!b.om && Math.hypot(b.x - mikX, b.y - mikY) < 30) geraakt = b; });
        if (geraakt) { geraakt.om = true; score++; Speelhal.bezig(score); }
        worpen--;
        vliegt = false; balX = 40; balY = H - 60;
        if (worpen <= 0) { einde(); return; }
      }
    }
    teken();
    rafId = requestAnimationFrame(loop);
  }
  function teken() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#eef4ff"; ctx.fillRect(0, 0, W, H);
    blikjes.forEach(function (b) {
      ctx.save(); ctx.translate(b.x, b.y);
      if (b.om) ctx.rotate(Math.PI / 2);
      ctx.fillStyle = b.om ? "#b9b9b9" : "#d64545"; ctx.beginPath(); ctx.rect(-13, -20, 26, 40); ctx.fill();
      ctx.fillStyle = "#eee"; ctx.beginPath(); ctx.rect(-13, -8, 26, 16); ctx.fill();
      ctx.restore();
    });
    ctx.fillStyle = "#1b1f2a"; ctx.beginPath(); ctx.arc(balX, balY, 12, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(mikX, mikY, 18, 0, Math.PI * 2); ctx.stroke();
    tekst("Om: " + score + "   Worpen over: " + worpen, 26);
  }
  function einde() { klaar = true; stop(); Speelhal.klaar({ score: score, gewonnen: score >= 4, detail: score + " blikjes omgegooid" }); }
  canvas.addEventListener("pointerdown", function () { if (!klaar && !vliegt) vliegt = true; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
