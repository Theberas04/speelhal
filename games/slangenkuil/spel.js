// Slangenkuil: ontwijk de slangen en verzamel het eten in de kuil.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 540;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var speler, slangen, eten, score, klaar, beginTijd, doel = 12, gen = 0, laatste = 0;
  var P = { x: 0, y: 0 };
  var naar = { x: 0, y: 0 };

  function nieuw() {
    speler = { x: B / 2, y: H / 2, r: 12 };
    slangen = [];
    for (var i = 0; i < 4; i++) {
      var h = Math.random() * Math.PI * 2;
      slangen.push({ x: 40 + Math.random() * (B - 80), y: 40 + Math.random() * (H - 80), r: 16,
        vx: Math.cos(h) * 90, vy: Math.sin(h) * 90 });
    }
    eten = nieuwEten();
    score = 0; klaar = false; beginTijd = Date.now(); naar.x = naar.y = 0;
    Speelhal.bezig(0); start();
  }

  function nieuwEten() {
    return { x: 30 + Math.random() * (B - 60), y: 30 + Math.random() * (H - 60), r: 9 };
  }

  function stap(dt) {
    speler.x += naar.x * 200 * dt;
    speler.y += naar.y * 200 * dt;
    speler.x = Math.max(speler.r, Math.min(B - speler.r, speler.x));
    speler.y = Math.max(speler.r, Math.min(H - speler.r, speler.y));
    slangen.forEach(function (s) {
      s.x += s.vx * dt; s.y += s.vy * dt;
      if (s.x < s.r || s.x > B - s.r) { s.vx *= -1; s.x = Math.max(s.r, Math.min(B - s.r, s.x)); }
      if (s.y < s.r || s.y > H - s.r) { s.vy *= -1; s.y = Math.max(s.r, Math.min(H - s.r, s.y)); }
      var dx = s.x - speler.x, dy = s.y - speler.y;
      if (dx * dx + dy * dy < (s.r + speler.r) * (s.r + speler.r)) stop(false, "gepakt door een slang");
    });
    var ex = eten.x - speler.x, ey = eten.y - speler.y;
    if (ex * ex + ey * ey < (eten.r + speler.r) * (eten.r + speler.r)) {
      score++; Speelhal.bezig(score);
      if (score >= doel) return stop(true, "al het eten verzameld");
      eten = nieuwEten();
      slangen.push({ x: 40 + Math.random() * (B - 80), y: 40 + Math.random() * (H - 80), r: 16,
        vx: (Math.random() - 0.5) * 200, vy: (Math.random() - 0.5) * 200 });
    }
  }

  function teken() {
    ctx.fillStyle = "#3b2a12"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#4d3418";
    for (var i = 0; i < 30; i++) ctx.beginPath(), ctx.arc((i * 53) % B, (i * 97) % H, 3, 0, Math.PI * 2), ctx.fill();
    ctx.fillStyle = "#e35d6a";
    ctx.beginPath(); ctx.arc(eten.x, eten.y, eten.r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#3f6b2e";
    ctx.fillRect(eten.x - 2, eten.y - eten.r - 5, 4, 6);
    slangen.forEach(function (s) {
      var richting = Math.atan2(s.vy, s.vx);
      ctx.strokeStyle = "#7bd389"; ctx.lineWidth = 13; ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      for (var k = 1; k <= 6; k++) {
        ctx.lineTo(s.x - Math.cos(richting) * k * 9 + Math.sin(richting) * Math.sin(k) * 4,
                   s.y - Math.sin(richting) * k * 9 - Math.cos(richting) * Math.sin(k) * 4);
      }
      ctx.stroke();
      ctx.fillStyle = "#7bd389";
      ctx.beginPath(); ctx.arc(s.x, s.y, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#111";
      ctx.beginPath(); ctx.arc(s.x - 3, s.y - 2, 2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(s.x + 3, s.y - 2, 2, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = "#f6c445";
    ctx.beginPath(); ctx.arc(speler.x, speler.y, speler.r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#111";
    ctx.beginPath(); ctx.arc(speler.x - 4, speler.y - 3, 2.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(speler.x + 4, speler.y - 3, 2.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "700 22px system-ui"; ctx.textAlign = "center";
    ctx.fillText("eten " + score + "/" + doel, B / 2, 30);
  }

  function stop(gewonnen, detail) {
    if (klaar) return; klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, gewonnen: gewonnen, detail: detail });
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

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowUp") { naar.x = 0; naar.y = -1; }
    else if (e.key === "ArrowDown") { naar.x = 0; naar.y = 1; }
    else if (e.key === "ArrowLeft") { naar.x = -1; naar.y = 0; }
    else if (e.key === "ArrowRight") { naar.x = 1; naar.y = 0; }
  });
  doek.addEventListener("pointerdown", function (e) {
    e.preventDefault();
    var r = doek.getBoundingClientRect();
    var px = (e.clientX - r.left) * B / r.width, py = (e.clientY - r.top) * H / r.height;
    naar.x = px - speler.x; naar.y = py - speler.y;
    var len = Math.hypot(naar.x, naar.y) || 1; naar.x /= len; naar.y /= len;
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
