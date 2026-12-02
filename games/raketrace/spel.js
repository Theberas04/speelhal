// Raketrace: vlieg de raket door het veld asteroïden heen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 540;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var raket, stenen, score, klaar, beginTijd, doel = 1500, gen = 0, laatste = 0, teller, sterren;
  var toetsen = {};

  function nieuw() {
    raket = { x: 70, y: H / 2, r: 14 };
    stenen = []; teller = 0; score = 0; klaar = false; beginTijd = Date.now();
    sterren = [];
    for (var i = 0; i < 60; i++) sterren.push({ x: Math.random() * B, y: Math.random() * H, s: Math.random() * 2 + 0.5 });
    toetsen = {};
    Speelhal.bezig(0); start();
  }

  function steen() {
    var r = 14 + Math.random() * 24;
    stenen.push({ x: B + r, y: 30 + Math.random() * (H - 60), r: r, v: 90 + Math.random() * 150, draai: 0 });
  }

  function stap(dt) {
    var ax = 0, ay = 0;
    if (toetsen.ArrowLeft) ax -= 1;
    if (toetsen.ArrowRight) ax += 1;
    if (toetsen.ArrowUp) ay -= 1;
    if (toetsen.ArrowDown) ay += 1;
    raket.x += ax * 220 * dt; raket.y += ay * 220 * dt;
    raket.x = Math.max(20, Math.min(B - 20, raket.x));
    raket.y = Math.max(20, Math.min(H - 20, raket.y));
    // de wereld schuift mee met hoe ver je naar rechts vliegt
    score += Math.max(0, ax) * 60 * dt + 8 * dt;
    Speelhal.bezig(Math.round(score));
    if (score >= doel) return stop(true, "door het asteroïdenveld gevlogen");
    teller -= dt;
    if (teller <= 0) { steen(); teller = Math.max(0.28, 0.7 - score / 3000); }
    for (var i = stenen.length - 1; i >= 0; i--) {
      var s = stenen[i];
      s.x -= s.v * dt; s.draai += dt;
      if (s.x + s.r < 0) { stenen.splice(i, 1); continue; }
      var dx = s.x - raket.x, dy = s.y - raket.y;
      if (dx * dx + dy * dy < (s.r + raket.r - 5) * (s.r + raket.r - 5)) return stop(false, "tegen een asteroïde gevlogen");
    }
  }

  function teken() {
    ctx.fillStyle = "#070a1f"; ctx.fillRect(0, 0, B, H);
    sterren.forEach(function (k) {
      ctx.fillStyle = "#dfe6ff"; ctx.fillRect((k.x - score * 0.4 * k.s) % B + (k.s < 0 ? B : 0), k.y, k.s, k.s);
    });
    stenen.forEach(function (s) {
      ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.draai);
      ctx.fillStyle = "#8a8f9c";
      ctx.beginPath();
      for (var i = 0; i < 8; i++) {
        var a = i / 8 * Math.PI * 2, rr = s.r * (0.7 + 0.3 * ((i * 41 % 10) / 10));
        if (i) ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); else ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      ctx.closePath(); ctx.fill();
      ctx.restore();
    });
    ctx.fillStyle = "#e8ecff";
    ctx.beginPath(); ctx.moveTo(raket.x + raket.r, raket.y);
    ctx.lineTo(raket.x - raket.r, raket.y - raket.r * 0.7);
    ctx.lineTo(raket.x - raket.r, raket.y + raket.r * 0.7); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#ff9d3a";
    ctx.beginPath(); ctx.moveTo(raket.x - raket.r, raket.y);
    ctx.lineTo(raket.x - raket.r - 14 - Math.random() * 8, raket.y); ctx.lineTo(raket.x - raket.r, raket.y + 5); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "700 20px system-ui"; ctx.textAlign = "left";
    ctx.fillText(Math.round(score) + " / " + doel + " m", 12, 30);
  }

  function stop(gewonnen, detail) {
    if (klaar) return; klaar = true;
    Speelhal.klaar({ score: Math.round(score), tijdMs: Date.now() - beginTijd, gewonnen: gewonnen, detail: detail });
  }

  function start() {
    laatste = 0; var mijn = ++gen;
    requestAnimationFrame(function lus(nu) {
      if (mijn !== gen || klaar) return;
      if (!laatste) laatste = nu;
      var dt = Math.min(0.04, (nu - laatste) / 1000); laatste = nu;
      stap(dt); teken();
      requestAnimationFrame(lus);
    });
  }

  document.addEventListener("keydown", function (e) { toetsen[e.key] = true; });
  document.addEventListener("keyup", function (e) { toetsen[e.key] = false; });
  var aanraking = null;
  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); aanraking = e; });
  doek.addEventListener("pointermove", function (e) {
    if (!aanraking) return;
    var r = doek.getBoundingClientRect();
    raket.x = Math.max(20, Math.min(B - 20, (e.clientX - r.left) * B / r.width));
    raket.y = Math.max(20, Math.min(H - 20, (e.clientY - r.top) * H / r.height));
  });
  doek.addEventListener("pointerup", function () { aanraking = null; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
