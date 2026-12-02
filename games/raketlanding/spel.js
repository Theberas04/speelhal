// Raketlanding: gebruik de stuwkracht om zachtjes op het platform te landen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 340, H = 400;
  var canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  canvas.style.touchAction = "none";
  var ctx = canvas.getContext("2d");
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  vlak.appendChild(canvas); vlak.appendChild(uitleg);

  var raket, platform, brandstof, stuw, klaar, anim = null, begin, vorige;
  var SLEUTEL = false;

  function nieuw() {
    if (anim) cancelAnimationFrame(anim);
    raket = { x: W / 2, y: 60, vx: (Math.random() * 2 - 1) * 0.8, vy: 0.4 };
    platform = { x: 60 + Math.random() * (W - 180), b: W >= 340 ? 120 : 100 };
    brandstof = 100; stuw = false; klaar = false; begin = Date.now(); vorige = 0;
    uitleg.textContent = "Houd de spatiebalk of het scherm ingedrukt om te remmen. Land zachtjes op het platform.";
    Speelhal.bezig(0);
    anim = requestAnimationFrame(loop);
  }

  function loop(t) {
    if (klaar) return;
    if (!vorige) vorige = t;
    var dt = Math.min(2, (t - vorige) / 16); vorige = t;
    raket.vy += 0.035 * dt;
    if (stuw && brandstof > 0) {
      raket.vy -= 0.085 * dt;
      brandstof = Math.max(0, brandstof - 0.35 * dt);
    }
    raket.x += raket.vx * dt;
    raket.y += raket.vy * dt;
    if (raket.x < 16) { raket.x = 16; raket.vx = Math.abs(raket.vx); }
    if (raket.x > W - 16) { raket.x = W - 16; raket.vx = -Math.abs(raket.vx); }
    if (raket.x < 40 || raket.x > W - 40) raket.vx *= 1.001;
    teken();
    if (raket.y >= H - 40) return land();
    anim = requestAnimationFrame(loop);
  }

  function land() {
    var opPlatform = raket.x > platform.x && raket.x < platform.x + platform.b;
    var zacht = raket.vy < 1.4 && Math.abs(raket.vx) < 1.0;
    klaar = true;
    if (opPlatform && zacht) {
      var score = Math.round(brandstof * 5) + Math.max(0, Math.round((3 - raket.vy) * 100));
      Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: true, detail: "zachte landing met " + Math.round(brandstof) + " brandstof over" });
      uitleg.textContent = "Perfecte landing! Score " + score + ".";
    } else {
      Speelhal.klaar({ score: 0, tijdMs: Date.now() - begin, gewonnen: false, detail: opPlatform ? "te hard neergekomen" : "naast het platform" });
      uitleg.textContent = opPlatform ? "Te hard! Probeer zachter te landen." : "Je miste het platform.";
    }
    teken();
  }

  function teken() {
    ctx.fillStyle = "#0b1220"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#1e293b";
    for (var i = 0; i < 40; i++) { ctx.fillRect((i * 97) % W, (i * 53) % (H - 60), 2, 2); }
    // platform
    ctx.fillStyle = "#0f9d58";
    ctx.fillRect(platform.x, H - 40, platform.b, 12);
    ctx.fillStyle = "#166534";
    ctx.fillRect(platform.x + 8, H - 28, platform.b - 16, 6);
    // raket
    ctx.save();
    ctx.translate(raket.x, raket.y);
    ctx.fillStyle = "#e5e7eb";
    ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(10, 10); ctx.lineTo(-10, 10); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#c0272d";
    ctx.beginPath(); ctx.arc(0, -2, 5, 0, Math.PI * 2); ctx.fill();
    if (stuw && brandstof > 0) {
      ctx.fillStyle = "#f59e0b";
      ctx.beginPath(); ctx.moveTo(-6, 10); ctx.lineTo(6, 10); ctx.lineTo(0, 10 + 12 + Math.random() * 8); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    // brandstof
    ctx.fillStyle = "#334155"; ctx.fillRect(12, 12, 100, 10);
    ctx.fillStyle = brandstof > 30 ? "#0f9d58" : "#c0272d";
    ctx.fillRect(12, 12, brandstof, 10);
    ctx.fillStyle = "#94a3b8"; ctx.font = "12px sans-serif";
    ctx.fillText("brandstof", 12, 40);
  }

  function aan(e) { if (e.preventDefault) e.preventDefault(); stuw = true; }
  function uit() { stuw = false; }
  document.addEventListener("keydown", function (e) { if (e.key === " ") { SLEUTEL = true; stuw = true; } });
  document.addEventListener("keyup", function (e) { if (e.key === " ") { SLEUTEL = false; stuw = false; } });
  canvas.addEventListener("pointerdown", aan);
  canvas.addEventListener("pointerup", uit);
  canvas.addEventListener("pointerleave", uit);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
