// Doolhof in beweging: schuivende muren
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 360, H = 480;
  var canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  canvas.style.cssText = "touch-action:none;background:#eef4ff;";
  vlak.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Beweeg met de pijltjes of veeg; muren schuiven.";
  vlak.appendChild(klad);
  var rafId = 0, laatste = 0, klaar = false;
  function stop() { if (rafId) { cancelAnimationFrame(rafId); rafId = 0; } }
  function pos(e) {
    var r = canvas.getBoundingClientRect();
    var t = (e.touches && e.touches[0]) ? e.touches[0] : e;
    return { x: (t.clientX - r.left) * W / r.width, y: (t.clientY - r.top) * H / r.height };
  }
  function tekst(s, y, kleur) {
    ctx.fillStyle = kleur || "#1b1f2a";
    ctx.font = "bold 17px system-ui, sans-serif";
    ctx.fillText(s, 12, y);
  }

  var CW = 5, CH = 6, GW = CW * 2 + 1, GH = CH * 2 + 1, cel, px, py, doelen, score, totaal, muurTijd, klokId;

  function isMuur(x, y) { return x < 0 || y < 0 || x >= GW || y >= GH || cel[y][x] === 1; }

  function maakDoolhof() {
    cel = [];
    for (var y = 0; y < GH; y++) { cel.push([]); for (var x = 0; x < GW; x++) cel[y].push(1); }
    var stapel = [[1, 1]];
    cel[1][1] = 0;
    var richtingen = [[2, 0], [-2, 0], [0, 2], [0, -2]];
    var budget = 4000;
    while (stapel.length && budget > 0) {
      budget--;
      var h = stapel[stapel.length - 1];
      var opties = [];
      richtingen.forEach(function (d) {
        var nx = h[0] + d[0], ny = h[1] + d[1];
        if (nx > 0 && ny > 0 && nx < GW - 1 && ny < GH - 1 && cel[ny][nx] === 1) opties.push([nx, ny, h[0] + d[0] / 2, h[1] + d[1] / 2]);
      });
      if (!opties.length) { stapel.pop(); continue; }
      var k = opties[Math.floor(Math.random() * opties.length)];
      cel[k[1]][k[0]] = 0; cel[k[3]][k[2]] = 0;
      stapel.push([k[0], k[1]]);
    }
  }

  function bereikbaar() {
    var gezien = {}, rij = [[px, py]], budget = 4000;
    gezien[px + "," + py] = true;
    while (rij.length && budget > 0) {
      budget--;
      var c = rij.shift();
      if (c[0] === doelen[0] && c[1] === doelen[1]) return true;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
        var nx = c[0] + d[0], ny = c[1] + d[1], s = nx + "," + ny;
        if (!isMuur(nx, ny) && !gezien[s]) { gezien[s] = true; rij.push([nx, ny]); }
      });
    }
    return false;
  }

  function nieuwHof() {
    maakDoolhof();
    px = 1; py = 1; doelen = [GW - 2, GH - 2];
    cel[doelen[1]][doelen[0]] = 0;
  }

  function nieuw() {
    if (klokId) { clearInterval(klokId); klokId = null; }
    stop();
    score = 0; totaal = 0; muurTijd = 0; klaar = false; laatste = 0;
    nieuwHof();
    Speelhal.bezig(0);
    klokId = setInterval(function () { if (!klaar) totaal++; if (totaal >= 60) einde(); }, 1000);
    rafId = requestAnimationFrame(loop);
  }

  function loop(ts) {
    if (klaar) return;
    if (!laatste) laatste = ts;
    var dt = Math.min(50, ts - laatste) / 1000;
    laatste = ts;
    muurTijd += dt;
    if (muurTijd > 1.8) {
      muurTijd = 0;
      var mx = 1 + Math.floor(Math.random() * (GW - 2));
      var my = 1 + Math.floor(Math.random() * (GH - 2));
      if ((mx % 2 === 0) !== (my % 2 === 0) && !(mx === px && my === py)) {
        var oud = cel[my][mx];
        cel[my][mx] = oud ? 0 : 1;
        if (!bereikbaar()) cel[my][mx] = oud;
      }
    }
    teken();
    rafId = requestAnimationFrame(loop);
  }

  function beweeg(dx, dy) {
    if (klaar) return;
    var nx = px + dx, ny = py + dy;
    if (isMuur(nx, ny)) return;
    px = nx; py = ny;
    if (px === doelen[0] && py === doelen[1]) {
      score += 10; Speelhal.bezig(score);
      nieuwHof();
    }
    teken();
  }

  function teken() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#eef4ff"; ctx.fillRect(0, 0, W, H);
    var cw = Math.floor(W / GW), chh = Math.floor((H - 40) / GH), m = Math.min(cw, chh);
    var ox = Math.floor((W - m * GW) / 2), oy = 40;
    for (var y = 0; y < GH; y++) for (var x = 0; x < GW; x++) {
      if (cel[y][x] === 1) { ctx.fillStyle = "#3b4a63"; }
      else { ctx.fillStyle = "#fff"; }
      ctx.fillRect(ox + x * m, oy + y * m, m - 1, m - 1);
    }
    ctx.fillStyle = "#0f9d58"; ctx.fillRect(ox + doelen[0] * m + 3, oy + doelen[1] * m + 3, m - 7, m - 7);
    ctx.fillStyle = "#2563eb"; ctx.beginPath(); ctx.arc(ox + px * m + m / 2, oy + py * m + m / 2, m * 0.32, 0, Math.PI * 2); ctx.fill();
    tekst("Punten: " + score + "   Tijd: " + (60 - totaal) + " s", 26);
  }

  function einde() {
    klaar = true; stop();
    if (klokId) { clearInterval(klokId); klokId = null; }
    Speelhal.klaar({ score: score, gewonnen: score >= 30, detail: score + " punten in het doolhof" });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowUp") beweeg(0, -1);
    else if (e.key === "ArrowDown") beweeg(0, 1);
    else if (e.key === "ArrowLeft") beweeg(-1, 0);
    else if (e.key === "ArrowRight") beweeg(1, 0);
  });
  var startPunt = null;
  canvas.addEventListener("pointerdown", function (e) { startPunt = pos(e); });
  canvas.addEventListener("pointerup", function (e) {
    if (!startPunt) return;
    var p = pos(e), dx = p.x - startPunt.x, dy = p.y - startPunt.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;
    if (Math.abs(dx) > Math.abs(dy)) beweeg(dx > 0 ? 1 : -1, 0); else beweeg(0, dy > 0 ? 1 : -1);
    startPunt = null;
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
