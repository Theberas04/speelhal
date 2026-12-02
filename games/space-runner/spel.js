// Space Runner: ren door de ruimte en ontwijk de meteoren met de pijltjes.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 540;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var schip, stenen, score, klaar, beginTijd, doel = 300, gen = 0, laatste = 0, vorigeSteen = 0;
  var links = false, rechts = false, R = B - 18;

  function nieuw() {
    schip = { x: B / 2, y: H - 70, r: 15 };
    stenen = []; score = 0; klaar = false; beginTijd = Date.now(); vorigeSteen = 0;
    links = false; rechts = false;
    Speelhal.bezig(0); start();
  }

  function steen() {
    var groot = 12 + Math.random() * 16;
    stenen.push({ x: 20 + Math.random() * (B - 40), y: -groot, r: groot, v: 110 + Math.random() * 120, draai: 0,
      drift: (Math.random() - 0.5) * 40 });
  }

  function stap(dt) {
    if (links) schip.x -= 240 * dt;
    if (rechts) schip.x += 240 * dt;
    schip.x = Math.max(18, Math.min(R, schip.x));
    score += dt * 20;
    Speelhal.bezig(Math.round(score));
    if (score >= doel) return stop("de meteoren voorbij gevlogen");
    vorigeSteen -= dt;
    if (vorigeSteen <= 0) { steen(); vorigeSteen = 0.45 + Math.random() * 0.35; }
    for (var i = stenen.length - 1; i >= 0; i--) {
      var s = stenen[i];
      s.y += s.v * dt; s.x += s.drift * dt; s.draai += dt;
      if (s.y - s.r > H) { stenen.splice(i, 1); continue; }
      var dx = s.x - schip.x, dy = s.y - schip.y;
      if (dx * dx + dy * dy < (s.r + schip.r - 4) * (s.r + schip.r - 4)) return stop("geramd door een meteoor");
    }
  }

  function teken() {
    ctx.fillStyle = "#0b1030"; ctx.fillRect(0, 0, B, H);
    for (var k = 0; k < 40; k++) {
      var sx = (k * 97 % B), sy = (k * 53 + (Date.now() / 8) % H) % H;
      ctx.fillStyle = "#ffffff"; ctx.fillRect(sx, H - sy, 1.5, 1.5);
    }
    stenen.forEach(function (s) {
      ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.draai);
      ctx.fillStyle = "#9aa0b5";
      ctx.beginPath();
      for (var i = 0; i < 7; i++) {
        var a = i / 7 * Math.PI * 2, rr = s.r * (0.75 + 0.25 * ((i * 37) % 10) / 10);
        if (i) ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); else ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#6b7089";
      ctx.beginPath(); ctx.arc(-s.r / 3, -s.r / 4, s.r / 4, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });
    ctx.fillStyle = "#62d0ff";
    ctx.beginPath();
    ctx.moveTo(schip.x, schip.y - schip.r);
    ctx.lineTo(schip.x - schip.r, schip.y + schip.r);
    ctx.lineTo(schip.x + schip.r, schip.y + schip.r);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#ffd166";
    ctx.beginPath(); ctx.arc(schip.x, schip.y + 2, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "700 24px system-ui"; ctx.textAlign = "center";
    ctx.fillText(Math.round(score) + " / " + doel, B / 2, 34);
  }

  function stop(reden) {
    if (klaar) return; klaar = true;
    Speelhal.klaar({ score: Math.round(score), tijdMs: Date.now() - beginTijd,
      gewonnen: score >= doel, detail: reden });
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
    if (e.key === "ArrowLeft") links = true;
    if (e.key === "ArrowRight") rechts = true;
  });
  document.addEventListener("keyup", function (e) {
    if (e.key === "ArrowLeft") links = false;
    if (e.key === "ArrowRight") rechts = false;
  });
  var raak = null;
  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); raak = e.clientX; });
  doek.addEventListener("pointermove", function (e) {
    if (raak === null) return;
    var r = doek.getBoundingClientRect();
    schip.x = Math.max(18, Math.min(R, (e.clientX - r.left) * B / r.width));
  });
  doek.addEventListener("pointerup", function () { raak = null; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
