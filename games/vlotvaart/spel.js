// Vlotvaart: stuur het vlot over de rivier en ontwijk de rotsen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 540;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var vlot, rotsen, score, klaar, beginTijd, doel = 600, gen = 0, laatste = 0, teller;
  var naarLinks = false, naarRechts = false, afstand = 0;

  function nieuw() {
    vlot = { x: B / 2, y: H - 90, b: 46, h: 30 };
    rotsen = []; teller = 0.8; score = 0; afstand = 0; klaar = false; beginTijd = Date.now();
    naarLinks = naarRechts = false;
    Speelhal.bezig(0); start();
  }

  function rots() {
    var r = 18 + Math.random() * 26;
    var baan = Math.random();
    rotsen.push({ x: 30 + Math.random() * (B - 60), y: -r, r: r, draai: 0,
      v: 160 + Math.random() * 90 + afstand * 0.1, heen: baan });
  }

  function stap(dt) {
    if (naarLinks) vlot.x -= 220 * dt;
    if (naarRechts) vlot.x += 220 * dt;
    vlot.x = Math.max(vlot.b / 2 + 6, Math.min(B - vlot.b / 2 - 6, vlot.x));
    afstand += 130 * dt;
    score = Math.round(afstand); Speelhal.bezig(score);
    if (score >= doel) return stop(true, "de rivier afgevaren");
    teller -= dt;
    if (teller <= 0) { rots(); teller = Math.max(0.35, 0.85 - afstand / 2000); }
    for (var i = rotsen.length - 1; i >= 0; i--) {
      var o = rotsen[i]; o.y += o.v * dt; o.draai += dt;
      if (o.y - o.r > H) { rotsen.splice(i, 1); continue; }
      if (Math.abs(o.x - vlot.x) < o.r + vlot.b / 2 - 5 && Math.abs(o.y - vlot.y) < o.r + vlot.h / 2 - 3)
        return stop(false, "tegen een rots gevaren");
    }
  }

  function teken() {
    ctx.fillStyle = "#3f7fb5"; ctx.fillRect(0, 0, B, H);
    for (var i = 0; i < 12; i++) {
      var y = ((i * 60 + (afstand / 2) % 60) % (H + 60)) - 30;
      ctx.fillStyle = "rgba(255,255,255,.13)";
      ctx.fillRect(0, y, B, 3);
    }
    ctx.fillStyle = "#6fae54";
    ctx.fillRect(0, 0, 24, H); ctx.fillRect(B - 24, 0, 24, H);
    rotsen.forEach(function (o) {
      ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(o.draai);
      ctx.fillStyle = "#6b7089";
      ctx.beginPath();
      for (var k = 0; k < 7; k++) {
        var a = k / 7 * Math.PI * 2, rr = o.r * (0.75 + 0.25 * ((k * 29) % 10) / 10);
        if (k) ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); else ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      ctx.closePath(); ctx.fill();
      ctx.restore();
    });
    ctx.fillStyle = "#b5793a";
    ctx.beginPath(); ctx.roundRect(vlot.x - vlot.b / 2, vlot.y - vlot.h / 2, vlot.b, vlot.h, 6); ctx.fill();
    ctx.fillStyle = "#8a5a2a";
    for (var t = -1; t <= 1; t++) ctx.fillRect(vlot.x + t * 12 - 2, vlot.y - vlot.h / 2, 4, vlot.h);
    ctx.fillStyle = "#fff"; ctx.font = "700 20px system-ui"; ctx.textAlign = "center";
    ctx.fillText(score + " / " + doel + " m", B / 2, 30);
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
    if (e.key === "ArrowLeft") naarLinks = true;
    if (e.key === "ArrowRight") naarRechts = true;
  });
  document.addEventListener("keyup", function (e) {
    if (e.key === "ArrowLeft") naarLinks = false;
    if (e.key === "ArrowRight") naarRechts = false;
  });
  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); });
  doek.addEventListener("pointermove", function (e) {
    if (e.buttons === 0 && e.pointerType === "mouse") return;
    var r = doek.getBoundingClientRect();
    vlot.x = Math.max(vlot.b / 2 + 6, Math.min(B - vlot.b / 2 - 6, (e.clientX - r.left) * B / r.width));
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
