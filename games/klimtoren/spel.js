// Klimtoren: spring van platform naar platform en klim zo hoog mogelijk de toren op.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 540;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var speler, platforms, geklommen, score, klaar, beginTijd, doel = 50, gen = 0, laatste = 0;
  var naarLinks = false, naarRechts = false, startY = H - 80, hoogst = 0;

  function nieuw() {
    speler = { x: B / 2, y: startY, vy: 0, r: 14 };
    platforms = [{ x: B / 2 - 32, y: H - 50, b: 64 }];
    for (var i = 1; i < 9; i++) platforms.push({ x: 24 + Math.random() * (B - 88), y: H - 50 - i * 62, b: 64 });
    geklommen = 0; score = 0; hoogst = 0; klaar = false; beginTijd = Date.now();
    naarLinks = naarRechts = false;
    Speelhal.bezig(0); start();
  }

  function stap(dt) {
    if (naarLinks) speler.x -= 260 * dt;
    if (naarRechts) speler.x += 260 * dt;
    speler.x = Math.max(14, Math.min(B - 14, speler.x));
    speler.vy += 1500 * dt;
    speler.y += speler.vy * dt;
    if (speler.vy > 0) {
      for (var i = 0; i < platforms.length; i++) {
        var p = platforms[i];
        if (speler.y + speler.r >= p.y && speler.y + speler.r <= p.y + 16 &&
            speler.x + speler.r > p.x && speler.x - speler.r < p.x + p.b) {
          speler.vy = -640;
        }
      }
    }
    // de camera schuift alles naar beneden zodra de speler hoog genoeg komt
    if (speler.y < H * 0.42) {
      var s = H * 0.42 - speler.y;
      speler.y += s; geklommen += s;
      platforms.forEach(function (q) { q.y += s; });
    }
    var bereikt = Math.round(((startY - speler.y) + geklommen) / 40);
    if (bereikt > hoogst) hoogst = bereikt;
    score = hoogst; Speelhal.bezig(score);
    if (score >= doel) return stop(true, "de top van de toren gehaald");
    platforms = platforms.filter(function (q) { return q.y < H + 60; });
    var hoogste = platforms.reduce(function (m, q) { return Math.min(m, q.y); }, H);
    while (hoogste > -60) {
      hoogste -= 62;
      platforms.push({ x: 24 + Math.random() * (B - 88), y: hoogste, b: 64 });
    }
    if (speler.y - speler.r > H + 20) return stop(false, "naar beneden gevallen");
  }

  function teken() {
    ctx.fillStyle = "#101935"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "rgba(255,255,255,.06)";
    for (var i = 0; i < 6; i++) ctx.fillRect(30 + (i * 55) % (B - 60), (i * 90) % H, 40, 2);
    platforms.forEach(function (p) {
      ctx.fillStyle = "#3fb27f";
      ctx.beginPath(); ctx.roundRect(p.x, p.y, p.b, 14, 6); ctx.fill();
      ctx.fillStyle = "#2b8a61"; ctx.fillRect(p.x + 6, p.y + 11, p.b - 12, 4);
    });
    ctx.fillStyle = "#f2c14e";
    ctx.beginPath(); ctx.arc(speler.x, speler.y, speler.r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#111";
    ctx.beginPath(); ctx.arc(speler.x - 4, speler.y - 3, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(speler.x + 4, speler.y - 3, 2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "700 24px system-ui"; ctx.textAlign = "center";
    ctx.fillText(score + " m / " + doel + " m", B / 2, 34);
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
  var sleep = null;
  doek.addEventListener("pointerdown", function (e) { sleep = true; });
  doek.addEventListener("pointermove", function (e) {
    if (!sleep) return;
    var r = doek.getBoundingClientRect();
    speler.x = Math.max(14, Math.min(B - 14, (e.clientX - r.left) * B / r.width));
  });
  doek.addEventListener("pointerup", function () { sleep = null; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
