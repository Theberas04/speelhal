// Vos en konijn: vang het konijn dat wegvlucht.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 380, H = 560, DOELTIJD = 60, RAD = 16;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = H;
  doek.style.cssText = "display:block;margin:0 auto;max-width:100%;height:auto;border-radius:12px;background:#14532d;touch-action:none;";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad";
  klad.textContent = "Beweeg met je vinger (of pijltjes) en raak het konijn aan.";
  vlak.appendChild(klad);

  var vos, konijn, score, tijd, afgelopen, loopt, laatste, doel, toetsen;

  function reset() {
    vos = { x: W / 2, y: H / 2, vx: 0, vy: 0 };
    konijn = { x: 60, y: 60, vx: 90, vy: 60 };
    score = 0; tijd = 0; afgelopen = false; doel = null; toetsen = {}; laatste = performance.now(); Speelhal.bezig(0);
  }
  function punt(e) { var r = doek.getBoundingClientRect(); return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) }; }
  function stap(dt) {
    tijd += dt;
    var dx, dy, d;
    if (doel) { dx = doel.x - vos.x; dy = doel.y - vos.y; d = Math.hypot(dx, dy) || 1; vos.vx = dx / d * 200; vos.vy = dy / d * 200; }
    else {
      vos.vx *= 0.85; vos.vy *= 0.85;
      if (toetsen.left) vos.vx = -190; if (toetsen.right) vos.vx = 190;
      if (toetsen.up) vos.vy = -190; if (toetsen.down) vos.vy = 190;
    }
    vos.x += vos.vx * dt; vos.y += vos.vy * dt;
    vos.x = Math.max(RAD, Math.min(W - RAD, vos.x)); vos.y = Math.max(RAD, Math.min(H - RAD, vos.y));
    dx = konijn.x - vos.x; dy = konijn.y - vos.y; d = Math.hypot(dx, dy) || 1;
    konijn.vx += dx / d * 260 * dt; konijn.vy += dy / d * 260 * dt;
    var ks = Math.hypot(konijn.vx, konijn.vy);
    if (ks > 210) { konijn.vx *= 210 / ks; konijn.vy *= 210 / ks; }
    konijn.vx += (Math.random() - 0.5) * 90 * dt; konijn.vy += (Math.random() - 0.5) * 90 * dt;
    konijn.x += konijn.vx * dt; konijn.y += konijn.vy * dt;
    if (konijn.x < 20 || konijn.x > W - 20) konijn.vx *= -1;
    if (konijn.y < 20 || konijn.y > H - 20) konijn.vy *= -1;
    konijn.x = Math.max(18, Math.min(W - 18, konijn.x)); konijn.y = Math.max(18, Math.min(H - 18, konijn.y));
    if (Math.hypot(konijn.x - vos.x, konijn.y - vos.y) < RAD + 12) {
      score += 1; Speelhal.bezig(score);
      konijn.x = 40 + Math.random() * (W - 80); konijn.y = 40 + Math.random() * (H - 80);
      konijn.vx = (Math.random() < 0.5 ? -1 : 1) * 120; konijn.vy = (Math.random() < 0.5 ? -1 : 1) * 90;
    }
    if (tijd >= DOELTIJD) einde();
  }
  function einde() {
    if (afgelopen) return;
    afgelopen = true;
    Speelhal.klaar({ score: score, tijdMs: Math.round(tijd * 1000), zetten: score, gewonnen: score > 0, detail: score + " keer gevangen" });
  }
  function teken() {
    ctx.fillStyle = "#14532d"; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "#166534"; ctx.lineWidth = 1;
    for (var g = 0; g < W; g += 40) { ctx.beginPath(); ctx.moveTo(g, 0); ctx.lineTo(g, H); ctx.stroke(); }
    for (var g2 = 0; g2 < H; g2 += 40) { ctx.beginPath(); ctx.moveTo(0, g2); ctx.lineTo(W, g2); ctx.stroke(); }
    ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.arc(konijn.x, konijn.y, 12, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#e2e8f0"; ctx.beginPath(); ctx.ellipse(konijn.x - 5, konijn.y - 12, 4, 9, 0, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.ellipse(konijn.x + 5, konijn.y - 12, 4, 9, 0, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#f97316"; ctx.beginPath(); ctx.arc(vos.x, vos.y, RAD, 0, 6.283); ctx.fill();
    ctx.fillStyle = "#f97316"; ctx.beginPath(); ctx.moveTo(vos.x - 12, vos.y - 8); ctx.lineTo(vos.x - 4, vos.y - 20); ctx.lineTo(vos.x - 1, vos.y - 6); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(vos.x + 12, vos.y - 8); ctx.lineTo(vos.x + 4, vos.y - 20); ctx.lineTo(vos.x + 1, vos.y - 6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#0b1020"; ctx.beginPath(); ctx.arc(vos.x - 5, vos.y - 2, 2.5, 0, 6.283); ctx.fill(); ctx.beginPath(); ctx.arc(vos.x + 5, vos.y - 2, 2.5, 0, 6.283); ctx.fill();
  }
  function lus() {
    if (!loopt) return;
    var nu = performance.now(), dt = Math.min(0.033, (nu - laatste) / 1000); laatste = nu;
    if (!afgelopen) stap(dt);
    teken();
    requestAnimationFrame(lus);
  }
  function start() { if (loopt) return; loopt = true; laatste = performance.now(); requestAnimationFrame(lus); }
  doek.addEventListener("pointerdown", function (e) { doel = punt(e); });
  doek.addEventListener("pointermove", function (e) { if (e.buttons || e.pointerType === "touch") doel = punt(e); });
  doek.addEventListener("pointerup", function () { doel = null; });
  document.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") toetsen.left = true; if (e.key === "ArrowRight") toetsen.right = true; if (e.key === "ArrowUp") toetsen.up = true; if (e.key === "ArrowDown") toetsen.down = true; });
  document.addEventListener("keyup", function (e) { if (e.key === "ArrowLeft") toetsen.left = false; if (e.key === "ArrowRight") toetsen.right = false; if (e.key === "ArrowUp") toetsen.up = false; if (e.key === "ArrowDown") toetsen.down = false; });
  window.spelOpnieuw = function () { reset(); start(); };
  reset(); start();
})();
