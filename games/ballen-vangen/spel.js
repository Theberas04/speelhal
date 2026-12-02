// Ballen vangen in de mand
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
  klad.textContent = "Beweeg de mand met je vinger of de muis.";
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

  var mand, ballen, score, levens, spawnTeller;

  function nieuw() {
    stop();
    mand = W / 2; ballen = []; score = 0; levens = 3; spawnTeller = 0; klaar = false; laatste = 0;
    Speelhal.bezig(0);
    rafId = requestAnimationFrame(loop);
  }
  function loop(ts) {
    if (klaar) return;
    if (!laatste) laatste = ts;
    var dt = Math.min(50, ts - laatste) / 1000;
    laatste = ts;
    spawnTeller += dt;
    if (spawnTeller > 0.8) { spawnTeller = 0; ballen.push({ x: 30 + Math.random() * (W - 60), y: -10, v: 120 + Math.random() * 90 }); }
    ballen.forEach(function (b) { b.y += b.v * dt; });
    ballen = ballen.filter(function (b) {
      if (b.y > H - 70 && b.y < H - 20 && Math.abs(b.x - mand) < 42) { score++; Speelhal.bezig(score); return false; }
      if (b.y > H) { levens--; if (levens <= 0) { einde(); return false; } return false; }
      return true;
    });
    teken();
    rafId = requestAnimationFrame(loop);
  }
  function teken() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#eef4ff"; ctx.fillRect(0, 0, W, H);
    ballen.forEach(function (b) {
      ctx.fillStyle = "#e0532b"; ctx.beginPath(); ctx.arc(b.x, b.y, 14, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = "#b5772a"; ctx.beginPath();
    ctx.moveTo(mand - 40, H - 60); ctx.lineTo(mand + 40, H - 60); ctx.lineTo(mand + 30, H - 20); ctx.lineTo(mand - 30, H - 20); ctx.closePath(); ctx.fill();
    tekst("Gevangen: " + score + "   Levens: " + levens, 26);
  }
  function einde() { klaar = true; stop(); Speelhal.klaar({ score: score, gewonnen: score >= 10, detail: score + " ballen gevangen" }); }
  canvas.addEventListener("pointerdown", function (e) { mand = pos(e).x; });
  canvas.addEventListener("pointermove", function (e) { mand = pos(e).x; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
