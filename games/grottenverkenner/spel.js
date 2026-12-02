// Grottenverkenner: verken de donkere grot met je zaklamp en vind de uitgang.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var K = 30, R = 18, C = 24;
  var doek = document.createElement("canvas");
  doek.width = K * C; doek.height = R * C;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var vakken, speler, edelstenen, uitgang, score, klaar, beginTijd, gen = 0, laatste = 0;
  var toetsen = {}, midden = Math.floor(R / 2), straal = 110;

  function nieuw() {
    vakken = [];
    for (var y = 0; y < R; y++) {
      var rij = [];
      for (var x = 0; x < K; x++) {
        var rand = (x === 0 || y === 0 || x === K - 1 || y === R - 1);
        rij.push(rand || (Math.random() < 0.14) ? 1 : 0);
      }
      vakken.push(rij);
    }
    // een vrije middenrij houdt de grot altijd doorgankelijk
    for (var x2 = 0; x2 < K; x2++) vakken[midden][x2] = (x2 === 0 || x2 === K - 1) ? 1 : 0;
    speler = { x: 1 * C + C / 2, y: midden * C + C / 2, r: 9 };
    edelstenen = [];
    for (var g = 0; g < 10; g++) {
      var gx = 2 + Math.floor(Math.random() * (K - 4)), gy = 1 + Math.floor(Math.random() * (R - 2));
      if (!vakken[gy][gx]) edelstenen.push({ x: gx * C + C / 2, y: gy * C + C / 2, gepakt: false });
    }
    uitgang = { x: (K - 1) * C + C / 2, y: midden * C + C / 2 };
    score = 0; klaar = false; beginTijd = Date.now(); toetsen = {};
    Speelhal.bezig(0); start();
  }

  function wand(px, py) {
    var cx = Math.floor(px / C), cy = Math.floor(py / C);
    if (cx < 0 || cy < 0 || cx >= K || cy >= R) return true;
    return vakken[cy][cx] === 1;
  }
  function botst(nx, ny) {
    var r = speler.r;
    return wand(nx - r, ny - r) || wand(nx + r, ny - r) || wand(nx - r, ny + r) || wand(nx + r, ny + r);
  }

  function stap(dt) {
    var vx = (toetsen.ArrowRight ? 1 : 0) - (toetsen.ArrowLeft ? 1 : 0);
    var vy = (toetsen.ArrowDown ? 1 : 0) - (toetsen.ArrowUp ? 1 : 0);
    var snel = 135;
    var nx = speler.x + vx * snel * dt;
    if (!botst(nx, speler.y)) speler.x = nx;
    var ny = speler.y + vy * snel * dt;
    if (!botst(speler.x, ny)) speler.y = ny;
    edelstenen.forEach(function (e) {
      if (!e.gepakt) {
        var dx = e.x - speler.x, dy = e.y - speler.y;
        if (dx * dx + dy * dy < 15 * 15) { e.gepakt = true; score++; Speelhal.bezig(score); }
      }
    });
    var ex = uitgang.x - speler.x, ey = uitgang.y - speler.y;
    if (ex * ex + ey * ey < 18 * 18) return stop(true, "de uitgang gevonden");
  }

  function teken() {
    ctx.fillStyle = "#241a10"; ctx.fillRect(0, 0, K * C, R * C);
    for (var y = 0; y < R; y++) for (var x = 0; x < K; x++) {
      if (vakken[y][x] === 1) { ctx.fillStyle = "#4a3a26"; ctx.fillRect(x * C, y * C, C, C);
        ctx.fillStyle = "#3a2c1c"; ctx.fillRect(x * C + 3, y * C + 3, C - 6, C - 6); }
    }
    ctx.fillStyle = "#7bd389";
    for (var i = 0; i < edelstenen.length; i++) {
      var e = edelstenen[i]; if (e.gepakt) continue;
      ctx.beginPath(); ctx.moveTo(e.x, e.y - 6); ctx.lineTo(e.x + 6, e.y);
      ctx.lineTo(e.x, e.y + 6); ctx.lineTo(e.x - 6, e.y); ctx.fill();
    }
    ctx.fillStyle = "#f6c445";
    ctx.beginPath(); ctx.moveTo(uitgang.x + 8, uitgang.y);
    ctx.lineTo(uitgang.x - 8, uitgang.y - 10); ctx.lineTo(uitgang.x - 8, uitgang.y + 10); ctx.fill();
    // de zaklamp: donker over alles, met een licht gat om de speler
    var lg = ctx.createRadialGradient(speler.x, speler.y, 20, speler.x, speler.y, straal);
    lg.addColorStop(0, "rgba(0,0,0,0)"); lg.addColorStop(0.7, "rgba(0,0,0,.75)");
    lg.addColorStop(1, "rgba(0,0,0,.97)");
    ctx.fillStyle = lg; ctx.fillRect(0, 0, K * C, R * C);
    ctx.fillStyle = "#ffe9a8";
    ctx.beginPath(); ctx.arc(speler.x, speler.y, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "700 16px system-ui"; ctx.textAlign = "left";
    ctx.fillText("stenen " + score + "/10", 10, 20);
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
    if (e.key.indexOf("Arrow") === 0) toetsen[e.key] = true;
  });
  document.addEventListener("keyup", function (e) { toetsen[e.key] = false; });
  var sleep = null;
  doek.addEventListener("pointerdown", function (e) { sleep = true; });
  doek.addEventListener("pointermove", function (e) {
    if (!sleep) return;
    var r = doek.getBoundingClientRect();
    var px = (e.clientX - r.left) * K * C / r.width, py = (e.clientY - r.top) * R * C / r.height;
    var sx = px - speler.x, sy = py - speler.y, len = Math.hypot(sx, sy) || 1;
    var nx = speler.x + (sx / len) * 8;
    if (!botst(nx, speler.y)) speler.x = nx;
    var ny = speler.y + (sy / len) * 8;
    if (!botst(speler.x, ny)) speler.y = ny;
  });
  doek.addEventListener("pointerup", function () { sleep = null; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
