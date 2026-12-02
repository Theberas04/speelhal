// IJsberen ontwijken: glijd over het ijs en blijf uit de buurt van de beren.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 380, H = 560, R = 16;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = H;
  doek.style.cssText = "display:block;margin:0 auto;max-width:100%;height:auto;border-radius:12px;background:#0e2233;touch-action:none;";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad";
  klad.textContent = "Sleep je vinger over het ijs: je glijdt door. Raak de beren niet aan.";
  vlak.appendChild(klad);

  var speler, beren, doel, score, afgelopen, loopt, laatste, tijd;
  var MAXS = 210, ACC = 520;

  function nieuweBeer(i) {
    var hoek = Math.random() * 6.283;
    return { x: 40 + Math.random() * (W - 80), y: 40 + Math.random() * (H - 80),
      vx: Math.cos(hoek) * 90, vy: Math.sin(hoek) * 90, t: i };
  }
  function reset() {
    speler = { x: W / 2, y: H / 2, vx: 0, vy: 0 };
    beren = []; for (var i = 0; i < 6; i++) beren.push(nieuweBeer(i));
    doel = null; score = 0; afgelopen = false; tijd = 0; laatste = performance.now();
    Speelhal.bezig(0);
  }
  function punt(e) { var r = doek.getBoundingClientRect(); return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) }; }
  function stap(dt) {
    tijd += dt;
    score = Math.floor(tijd * 10);
    Speelhal.bezig(score);
    if (doel) {
      var dx = doel.x - speler.x, dy = doel.y - speler.y, d = Math.hypot(dx, dy) || 1;
      speler.vx += (dx / d) * ACC * dt; speler.vy += (dy / d) * ACC * dt;
      var s = Math.hypot(speler.vx, speler.vy);
      if (s > MAXS) { speler.vx *= MAXS / s; speler.vy *= MAXS / s; }
    }
    speler.x += speler.vx * dt; speler.y += speler.vy * dt;
    if (speler.x < R) { speler.x = R; speler.vx *= -0.7; }
    if (speler.x > W - R) { speler.x = W - R; speler.vx *= -0.7; }
    if (speler.y < R) { speler.y = R; speler.vy *= -0.7; }
    if (speler.y > H - R) { speler.y = H - R; speler.vy *= -0.7; }
    beren.forEach(function (b) {
      b.x += b.vx * dt; b.y += b.vy * dt;
      if (b.x < 20 || b.x > W - 20) b.vx *= -1;
      if (b.y < 20 || b.y > H - 20) b.vy *= -1;
      if (Math.hypot(b.x - speler.x, b.y - speler.y) < R + 16) einde();
    });
  }
  function einde() {
    if (afgelopen) return;
    afgelopen = true;
    Speelhal.klaar({ score: score, tijdMs: Math.round(tijd * 1000), zetten: 0, gewonnen: false, detail: Math.round(tijd) + " seconden overleefd" });
  }
  function teken() {
    ctx.fillStyle = "#0e2233"; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "#1d3a52"; ctx.lineWidth = 1;
    for (var g = 0; g < W; g += 40) { ctx.beginPath(); ctx.moveTo(g, 0); ctx.lineTo(g, H); ctx.stroke(); }
    for (var g2 = 0; g2 < H; g2 += 40) { ctx.beginPath(); ctx.moveTo(0, g2); ctx.lineTo(W, g2); ctx.stroke(); }
    beren.forEach(function (b) {
      ctx.fillStyle = "#e8eef5";
      ctx.beginPath(); ctx.arc(b.x, b.y, 16, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#2b3a4a";
      ctx.beginPath(); ctx.arc(b.x - 5, b.y - 4, 2.5, 0, 6.283); ctx.fill();
      ctx.beginPath(); ctx.arc(b.x + 5, b.y - 4, 2.5, 0, 6.283); ctx.fill();
    });
    ctx.fillStyle = "#f59e0b";
    ctx.beginPath(); ctx.arc(speler.x, speler.y, R, 0, 6.283); ctx.fill();
  }
  function lus() {
    if (!loopt) return;
    var nu = performance.now(), dt = Math.min(0.04, (nu - laatste) / 1000); laatste = nu;
    if (!afgelopen) stap(dt);
    teken();
    requestAnimationFrame(lus);
  }
  function start() { if (loopt) return; loopt = true; laatste = performance.now(); requestAnimationFrame(lus); }
  doek.addEventListener("pointerdown", function (e) { doel = punt(e); });
  doek.addEventListener("pointermove", function (e) { if (e.buttons || e.pointerType === "touch") doel = punt(e); });
  doek.addEventListener("pointerup", function () { doel = null; });
  document.addEventListener("keydown", function (e) {
    doel = { x: speler.x, y: speler.y };
    if (e.key === "ArrowLeft") doel.x -= 100; else if (e.key === "ArrowRight") doel.x += 100;
    else if (e.key === "ArrowUp") doel.y -= 100; else if (e.key === "ArrowDown") doel.y += 100;
  });
  window.spelOpnieuw = function () { reset(); start(); };
  reset(); start();
})();
