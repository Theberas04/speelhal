// Lavaontwijker: spring over de lava en blijf op het stijgende spoor.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 540;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var speler, platforms, lava, score, klaar, beginTijd, doel = 8, gen = 0, laatste = 0, geklommen, startY, hoogst, opGrond;

  function nieuw() {
    startY = H - 120;
    speler = { x: B / 2, y: startY, vy: 0, r: 14 };
    platforms = [{ x: 60, y: H - 90, b: 120 }];
    for (var i = 1; i < 10; i++) platforms.push({ x: 20 + Math.random() * (B - 140), y: H - 90 - i * 60, b: 120 });
    lava = H - 40; geklommen = 0; hoogst = 0; score = 0; klaar = false; beginTijd = Date.now();
    Speelhal.bezig(0); start();
  }

  function spring() { if (!klaar && opGrond) { speler.vy = -560; opGrond = false; } }

  function stap(dt) {
    speler.vy += 1400 * dt;
    speler.y += speler.vy * dt;
    opGrond = false;
    for (var i = 0; i < platforms.length; i++) {
      var p = platforms[i];
      if (speler.vy >= 0 && speler.y + speler.r >= p.y && speler.y + speler.r <= p.y + 20 &&
          speler.x + speler.r > p.x && speler.x - speler.r < p.x + p.b) {
        speler.y = p.y - speler.r; speler.vy = 0; opGrond = true;
      }
    }
    // lava stijgt; de camera schuift mee
    lava -= (14 + score * 1.2) * dt;
    if (speler.y < H * 0.42) {
      var s = H * 0.42 - speler.y;
      speler.y += s; geklommen += s; platforms.forEach(function (q) { q.y += s; }); lava += s;
    }
    var bereikt = Math.round(((startY - speler.y) + geklommen) / 40);
    if (bereikt > hoogst) hoogst = bereikt;
    score = hoogst; Speelhal.bezig(score);
    if (score >= doel) return stop(true, "de lava ontsnapt");
    platforms = platforms.filter(function (q) { return q.y < H + 60; });
    var hoogste = platforms.reduce(function (m, q) { return Math.min(m, q.y); }, H);
    while (hoogste > -60) {
      hoogste -= 60;
      platforms.push({ x: 20 + Math.random() * (B - 140), y: hoogste, b: 120 });
    }
    if (speler.y + speler.r > lava) return stop(false, "de lava geraakt");
  }

  function teken() {
    ctx.fillStyle = "#2a1520"; ctx.fillRect(0, 0, B, H);
    platforms.forEach(function (p) {
      ctx.fillStyle = "#5a6172";
      ctx.beginPath(); ctx.roundRect(p.x, p.y, p.b, 14, 5); ctx.fill();
    });
    var lg = ctx.createLinearGradient(0, lava - 20, 0, H);
    lg.addColorStop(0, "#ff9d3a"); lg.addColorStop(1, "#c0392b");
    ctx.fillStyle = lg; ctx.fillRect(0, lava, B, H - lava);
    for (var i = 0; i < 5; i++) {
      ctx.fillStyle = "rgba(255,220,120,.7)";
      ctx.beginPath(); ctx.arc((i * 80 + (Date.now() / 12) % 80), lava + 8, 4, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = "#f2c14e";
    ctx.beginPath(); ctx.arc(speler.x, speler.y, speler.r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#111";
    ctx.beginPath(); ctx.arc(speler.x - 4, speler.y - 3, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(speler.x + 4, speler.y - 3, 2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "700 22px system-ui"; ctx.textAlign = "center";
    ctx.fillText(score + " m / " + doel + " m", B / 2, 32);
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
    if (e.key === "ArrowLeft") speler.x -= 24;
    if (e.key === "ArrowRight") speler.x += 24;
    if (e.key === " " || e.key === "ArrowUp") spring();
    speler.x = Math.max(14, Math.min(B - 14, speler.x));
  });
  doek.addEventListener("pointerdown", function (e) {
    e.preventDefault();
    var r = doek.getBoundingClientRect();
    var px = (e.clientX - r.left) * B / r.width;
    if (Math.abs(px - speler.x) > 30) speler.x = Math.max(14, Math.min(B - 14, px));
    else spring();
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
