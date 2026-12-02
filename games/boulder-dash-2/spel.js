// Boulder Dash
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var K = 40, KOL = 12, RIJ = 10;
  var doek = document.createElement("canvas"); doek.width = KOL * K; doek.height = RIJ * K; vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var grid, speler, score, levens, gedaan, raf = 0, laatste = 0, acc = 0, nodig, gehaald;
  var LEEG = 0, AARDE = 1, STEEN = 2, DIAMANT = 3, MUUR = 4, UITGANG = 5;

  function nieuw() {
    grid = [];
    for (var r = 0; r < RIJ; r++) { grid.push([]); for (var c = 0; c < KOL; c++) grid[r].push(r === 0 || c === 0 || r === RIJ - 1 || c === KOL - 1 ? MUUR : AARDE); }
    for (var d = 0; d < 14; d++) { var c = 1 + Math.floor(Math.random() * (KOL - 2)), r = 1 + Math.floor(Math.random() * (RIJ - 2)); grid[r][c] = DIAMANT; }
    for (var s = 0; s < 8; s++) { var c2 = 1 + Math.floor(Math.random() * (KOL - 2)), r2 = 1 + Math.floor(Math.random() * (RIJ - 2)); if (grid[r2][c2] === AARDE) grid[r2][c2] = STEEN; }
    speler = { c: 1, r: 1 };
    grid[1][1] = LEEG;
    nodig = 8; gehaald = 0;
    score = 0; levens = 3; gedaan = false; acc = 0;
    Speelhal.bezig(0); laatste = 0;
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }

  function loop(ts) {
    if (!laatste) laatste = ts;
    var dt = Math.min(80, ts - laatste); laatste = ts;
    if (!gedaan) { acc += dt; if (acc >= 150) { acc = 0; valAlles(); } }
    teken();
    raf = requestAnimationFrame(loop);
  }

  function valAlles() {
    for (var r = RIJ - 2; r >= 0; r--) for (var c = 0; c < KOL; c++) {
      var t = grid[r][c];
      if (t === STEEN || t === DIAMANT) {
        if (grid[r + 1][c] === LEEG) {
          grid[r][c] = LEEG;
          grid[r + 1][c] = t;
          if (speler.c === c && speler.r === r + 1) verlies();
        }
      }
    }
  }

  function beweeg(dc, dr) {
    if (gedaan) return;
    var nc = speler.c + dc, nr = speler.r + dr;
    if (nc < 0 || nc >= KOL || nr < 0 || nr >= RIJ) return;
    var t = grid[nr][nc];
    if (t === MUUR || t === STEEN) return;
    grid[nr][nc] = LEEG;
    if (t === DIAMANT) { score += 25; gehaald++; Speelhal.bezig(score); }
    speler.c = nc; speler.r = nr;
    if (gehaald >= nodig && t === LEEG) { }
    // uitgang openzetten zodra genoeg diamanten
    if (gehaald >= nodig) { grid[RIJ - 2][KOL - 2] = UITGANG; }
    if (t === UITGANG || (speler.c === KOL - 2 && speler.r === RIJ - 2 && gehaald >= nodig)) einde(true);
  }

  function verlies() { levens--; Speelhal.bezig(score); speler = { c: 1, r: 1 }; if (levens <= 0) einde(false); }
  function einde(gewonnen) { gedaan = true; Speelhal.klaar({ score: score, gewonnen: gewonnen, detail: gewonnen ? "uitgang gehaald" : gehaald + " van " + nodig + " diamanten" }); }

  function teken() {
    stift.fillStyle = "#0e1117"; stift.fillRect(0, 0, KOL * K, RIJ * K);
    for (var r = 0; r < RIJ; r++) for (var c = 0; c < KOL; c++) {
      var t = grid[r][c], x = c * K, y = r * K;
      if (t === MUUR) { stift.fillStyle = "#475569"; stift.fillRect(x, y, K, K); }
      else if (t === AARDE) { stift.fillStyle = "#6b4f1d"; stift.fillRect(x, y, K, K); }
      else if (t === STEEN) { stift.fillStyle = "#94a3b8"; stift.beginPath(); stift.arc(x + K / 2, y + K / 2, K * 0.42, 0, Math.PI * 2); stift.fill(); }
      else if (t === DIAMANT) { stift.fillStyle = "#22d3ee"; stift.beginPath(); stift.moveTo(x + K / 2, y + 8); stift.lineTo(x + K - 8, y + K / 2); stift.lineTo(x + K / 2, y + K - 8); stift.lineTo(x + 8, y + K / 2); stift.closePath(); stift.fill(); }
      else if (t === UITGANG) { stift.fillStyle = "#22c55e"; stift.fillRect(x + 4, y + 4, K - 8, K - 8); }
    }
    stift.fillStyle = "#facc15"; stift.beginPath(); stift.arc(speler.c * K + K / 2, speler.r * K + K / 2, K * 0.34, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#94a3b8"; stift.font = "13px system-ui, sans-serif";
    stift.fillText("Score " + score + "  Diamanten " + gehaald + "/" + nodig + "  Levens " + levens, 8, 16);
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowleft" || k === "a") beweeg(-1, 0);
    else if (k === "arrowright" || k === "d") beweeg(1, 0);
    else if (k === "arrowup" || k === "w") beweeg(0, -1);
    else if (k === "arrowdown" || k === "s") beweeg(0, 1);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
