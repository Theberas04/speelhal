// Ringenwerpen om de fles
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
  klad.textContent = "Tik om de ring te laten vallen als hij boven de fles is.";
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

  var fles, ringX, ringY, richting, worpen, score, vliegt, vy;

  function nieuw() {
    stop();
    fles = W / 2; ringX = 40; ringY = 60; richting = 1; worpen = 10; score = 0; vliegt = false; vy = 0; klaar = false; laatste = 0;
    Speelhal.bezig(0);
    rafId = requestAnimationFrame(loop);
  }
  function loop(ts) {
    if (klaar) return;
    if (!laatste) laatste = ts;
    var dt = Math.min(50, ts - laatste) / 1000;
    laatste = ts;
    if (!vliegt) {
      ringX += richting * 260 * dt;
      if (ringX > W - 40) richting = -1;
      if (ringX < 40) richting = 1;
    } else {
      vy += 400 * dt; ringY += vy * dt;
      if (ringY > H - 150) {
        if (Math.abs(ringX - fles) < 30) { score++; Speelhal.bezig(score); }
        worpen--;
        vliegt = false; vy = 0; ringY = 60;
        if (worpen <= 0) { einde(); return; }
      }
    }
    teken();
    rafId = requestAnimationFrame(loop);
  }
  function teken() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#eef4ff"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#0f9d58"; ctx.beginPath(); ctx.rect(fles - 14, H - 170, 28, 120); ctx.fill();
    ctx.beginPath(); ctx.rect(fles - 8, H - 230, 16, 70); ctx.fill();
    var y = vliegt ? ringY : 60;
    ctx.strokeStyle = "#7c3aed"; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(ringX, y, 22, 0, Math.PI * 2); ctx.stroke();
    tekst("Geraakt: " + score + "   Worpen over: " + worpen, 26);
  }
  function einde() { klaar = true; stop(); Speelhal.klaar({ score: score, gewonnen: score >= 5, detail: score + " ringen om de fles" }); }
  canvas.addEventListener("pointerdown", function () { if (!klaar && !vliegt) vliegt = true; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
