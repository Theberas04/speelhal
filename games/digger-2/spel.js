// Digger
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var K = 40, KOL = 12, RIJ = 9;
  var doek = document.createElement("canvas"); doek.width = KOL * K; doek.height = RIJ * K; vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var grid, speler, vijand, score, levens, gedaan, raf = 0, laatste = 0, acc = 0, vAcc = 0, richting, kogels;
  var DIRT = 0, OPEN = 1, ROCK = 2, GEM = 3;

  function sleutel(c, r) { return r * KOL + c; }

  function nieuw() {
    grid = [];
    for (var r = 0; r < RIJ; r++) { grid.push([]); for (var c = 0; c < KOL; c++) grid[r].push(DIRT); }
    for (var g = 0; g < 10; g++) { var gc = 1 + Math.floor(Math.random() * (KOL - 2)), gr = Math.floor(Math.random() * (RIJ - 1)); grid[gr][gc] = GEM; }
    for (var k = 0; k < 7; k++) { var kc = 1 + Math.floor(Math.random() * (KOL - 2)), kr = Math.floor(Math.random() * (RIJ - 3)); if (grid[kr][kc] === DIRT) grid[kr][kc] = ROCK; }
    for (var x = 0; x < 4; x++) grid[RIJ - 1][x] = OPEN;
    speler = { c: 0, r: RIJ - 1 }; richting = { c: 1, r: 0 };
    vijand = { c: 5, r: RIJ - 1 };
    grid[RIJ - 1][5] = OPEN;
    kogels = [];
    score = 0; levens = 3; gedaan = false; acc = 0; vAcc = 0;
    Speelhal.bezig(0); laatste = 0;
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }

  function loop(ts) {
    if (!laatste) laatste = ts;
    var dt = Math.min(80, ts - laatste); laatste = ts;
    if (!gedaan) {
      acc += dt; if (acc >= 120) { acc = 0; valStenen(); }
      vAcc += dt; if (vAcc >= 260) { vAcc = 0; stapVijand(); }
      stapKogels();
    }
    teken();
    raf = requestAnimationFrame(loop);
  }

  function valStenen() {
    for (var r = RIJ - 2; r >= 0; r--) for (var c = 0; c < KOL; c++) {
      if (grid[r][c] === ROCK) {
        var onder = grid[r + 1][c];
        if (onder === OPEN) {
          grid[r][c] = OPEN; grid[r + 1][c] = ROCK;
          if (speler.c === c && speler.r === r + 1) verlies("verpletterd door een steen");
        }
      }
    }
  }

  function stapVijand() {
    var opties = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(function (d) {
      var c = vijand.c + d[0], r = vijand.r + d[1];
      return c >= 0 && c < KOL && r >= 0 && r < RIJ && grid[r][c] !== ROCK;
    });
    if (opties.length) {
      var beste = opties[0], dmin = 1e9;
      opties.forEach(function (d) { var dist = Math.abs(vijand.c + d[0] - speler.c) + Math.abs(vijand.r + d[1] - speler.r); if (dist < dmin) { dmin = dist; beste = d; } });
      vijand.c += beste[0]; vijand.r += beste[1];
      if (grid[vijand.r][vijand.c] === DIRT) grid[vijand.r][vijand.c] = OPEN;
    }
    if (vijand.c === speler.c && vijand.r === speler.r) verlies("gepakt door de hobbel");
  }

  function stapKogels() {
    kogels.forEach(function (k) { k.c += k.dc; k.r += k.dr; if (grid[k.r] && grid[k.r][k.c] === ROCK) k.dood = true; if (k.c === vijand.c && k.r === vijand.r) { k.dood = true; vijand = { c: 1, r: RIJ - 1 }; score += 20; Speelhal.bezig(score); } });
    kogels = kogels.filter(function (k) { return !k.dood && k.c >= 0 && k.c < KOL && k.r >= 0 && k.r < RIJ; });
  }

  function beweeg(dc, dr) {
    if (gedaan) return;
    richting = { c: dc, r: dr };
    var nc = speler.c + dc, nr = speler.r + dr;
    if (nc < 0 || nc >= KOL || nr < 0 || nr >= RIJ) return;
    if (grid[nr][nc] === ROCK) return;
    if (grid[nr][nc] === GEM) { score += 25; Speelhal.bezig(score); if (geenGems()) return einde(true); }
    grid[nr][nc] = OPEN;
    speler.c = nc; speler.r = nr;
  }
  function geenGems() { for (var r = 0; r < RIJ; r++) for (var c = 0; c < KOL; c++) if (grid[r][c] === GEM) return false; return true; }

  function schiet() { if (gedaan) return; kogels.push({ c: speler.c + richting.c, r: speler.r + richting.r, dc: richting.c, dr: richting.r }); }
  function verlies(reden) { levens--; Speelhal.bezig(score); speler = { c: 0, r: RIJ - 1 }; if (levens <= 0) einde(false, reden); }
  function einde(gewonnen, reden) { gedaan = true; Speelhal.klaar({ score: score, gewonnen: gewonnen, detail: reden || (gewonnen ? "alle diamanten geraapt" : "afgelopen") }); }

  function teken() {
    stift.fillStyle = "#0e1117"; stift.fillRect(0, 0, KOL * K, RIJ * K);
    for (var r = 0; r < RIJ; r++) for (var c = 0; c < KOL; c++) {
      var t = grid[r][c];
      if (t === DIRT) { stift.fillStyle = "#7c5b2e"; stift.fillRect(c * K, r * K, K, K); stift.fillStyle = "rgba(0,0,0,0.15)"; stift.fillRect(c * K + 4, r * K + 4, K - 8, K - 8); }
      else if (t === ROCK) { stift.fillStyle = "#64748b"; stift.beginPath(); stift.arc(c * K + K / 2, r * K + K / 2, K * 0.4, 0, Math.PI * 2); stift.fill(); }
      else if (t === GEM) { stift.fillStyle = "#22d3ee"; stift.beginPath(); stift.moveTo(c * K + K / 2, r * K + 8); stift.lineTo(c * K + K - 8, r * K + K / 2); stift.lineTo(c * K + K / 2, r * K + K - 8); stift.lineTo(c * K + 8, r * K + K / 2); stift.closePath(); stift.fill(); }
    }
    stift.fillStyle = "#facc15"; stift.beginPath(); stift.arc(speler.c * K + K / 2, speler.r * K + K / 2, K * 0.32, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#ef4444"; stift.fillRect(vijand.c * K + 8, vijand.r * K + 10, K - 16, K - 20);
    stift.fillStyle = "#fff"; kogels.forEach(function (k) { stift.fillRect(k.c * K + K / 2 - 3, k.r * K + K / 2 - 3, 6, 6); });
    stift.fillStyle = "#94a3b8"; stift.font = "13px system-ui, sans-serif";
    stift.fillText("Score " + score + "  Levens " + levens, 8, 16);
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowleft" || k === "a") beweeg(-1, 0);
    else if (k === "arrowright" || k === "d") beweeg(1, 0);
    else if (k === "arrowup" || k === "w") beweeg(0, -1);
    else if (k === "arrowdown" || k === "s") beweeg(0, 1);
    else if (k === " ") { e.preventDefault(); schiet(); }
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
