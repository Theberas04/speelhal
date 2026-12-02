// Pac-Man met power-ups
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var C = 28, KOL = 15, RIJ = 13;
  var POWER = true, HUIS = false;
  var MAZE = [
    "###############",
    "#.............#",
    "#.##.#####.##.#",
    "#.##.#####.##.#",
    "#.............#",
    "#.##.##.##.##.#",
    "#....##.##....#",
    "#.##.##.##.##.#",
    "#.............#",
    "#.##.#####.##.#",
    "#.##.#####.##.#",
    "#.............#",
    "###############"
  ];
  var doek = document.createElement("canvas"); doek.width = KOL * C; doek.height = RIJ * C; vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var dots, speler, spoken, score, levens, gedaan, raf = 0, laatste = 0, spAcc = 0, gAcc = 0, bang = 0, richting, gewenst;

  function muur(c, r) { if (c < 0 || r < 0 || c >= KOL || r >= RIJ) return true; return MAZE[r][c] === "#"; }

  function nieuw() {
    dots = [];
    for (var r = 0; r < RIJ; r++) { dots.push([]); for (var c = 0; c < KOL; c++) dots[r].push(MAZE[r][c] === "." ? 1 : 0); }
    if (POWER) { [[1, 1], [13, 1], [1, 11], [13, 11]].forEach(function (p) { dots[p[1]][p[0]] = 2; }); }
    speler = { c: 7, r: 11 };
    richting = { c: 0, r: -1 }; gewenst = { c: 0, r: -1 };
    var startRijen = HUIS ? [6, 7] : [5, 6, 7];
    spoken = [[7, 5], [7, 6], [7, 7], [6, 8]].map(function (p, i) {
      return { c: p[0], r: p[1], start: { c: p[0], r: p[1] }, kleur: ["#ef4444", "#f59e0b", "#22d3ee", "#ec4899"][i], thuis: false };
    });
    score = 0; levens = 3; gedaan = false; bang = 0; spAcc = 0; gAcc = 0;
    Speelhal.bezig(0); laatste = 0;
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }

  function loop(ts) {
    if (!laatste) laatste = ts;
    var dt = Math.min(80, ts - laatste); laatste = ts;
    if (!gedaan) { spAcc += dt; gAcc += dt; if (spAcc >= 150) { spAcc = 0; stapSpeler(); } if (gAcc >= 190) { gAcc = 0; stapSpoken(); } if (bang > 0) { bang -= dt; if (bang <= 0) spoken.forEach(function (s) { s.thuis = false; }); } }
    teken();
    raf = requestAnimationFrame(loop);
  }

  function stapSpeler() {
    if (!muur(speler.c + gewenst.c, speler.r + gewenst.r)) richting = { c: gewenst.c, r: gewenst.r };
    if (!muur(speler.c + richting.c, speler.r + richting.r)) { speler.c += richting.c; speler.r += richting.r; }
    var d = dots[speler.r][speler.c];
    if (d === 1) { dots[speler.r][speler.c] = 0; score += 10; Speelhal.bezig(score); }
    if (d === 2) { dots[speler.r][speler.c] = 0; score += 50; bang = 7000; Speelhal.bezig(score); }
    if (!dots.some(function (row) { return row.some(function (v) { return v; }); })) einde(true);
    keurBotsing();
  }

  function stapSpoken() {
    spoken.forEach(function (s) {
      if (s.thuis) { s.c = s.start.c; s.r = s.start.r; s.thuis = false; }
      var opties = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(function (d) { return !muur(s.c + d[0], s.r + d[1]); });
      if (!opties.length) return;
      var keuze;
      if (bang > 0) keuze = opties[Math.floor(Math.random() * opties.length)];
      else {
        var beste = opties[0], dmin = 1e9;
        opties.forEach(function (d) { var dist = Math.abs(s.c + d[0] - speler.c) + Math.abs(s.r + d[1] - speler.r); if (dist < dmin) { dmin = dist; beste = d; } });
        keuze = beste;
      }
      s.c += keuze[0]; s.r += keuze[1];
    });
    keurBotsing();
  }

  function keurBotsing() {
    spoken.forEach(function (s) {
      if (gedaan) return;
      if (s.c === speler.c && s.r === speler.r) {
        if (bang > 0) { score += 200; s.thuis = true; Speelhal.bezig(score); }
        else { levens--; Speelhal.bezig(score); if (levens <= 0) return einde(false); speler.c = 7; speler.r = 11; richting = { c: 0, r: -1 }; gewenst = richting; }
      }
    });
  }

  function einde(gewonnen) { gedaan = true; Speelhal.klaar({ score: score, gewonnen: gewonnen, detail: gewonnen ? "alle puntjes op" : "gepakt door een spook" }); }

  function teken() {
    stift.fillStyle = "#05070d"; stift.fillRect(0, 0, KOL * C, RIJ * C);
    stift.fillStyle = "#1d4ed8";
    for (var r = 0; r < RIJ; r++) for (var c = 0; c < KOL; c++) if (MAZE[r][c] === "#") stift.fillRect(c * C + 2, r * C + 2, C - 4, C - 4);
    if (HUIS) {
      stift.fillStyle = "#7c3aed";
      stift.fillRect(6 * C + 6, 6 * C + 6, 3 * C - 12, 1.6 * C);
      stift.fillStyle = "#05070d"; stift.fillRect(7 * C + 2, 6 * C + 6, C - 4, 6);
      stift.fillStyle = "#c4b5fd"; stift.font = "10px system-ui, sans-serif"; stift.fillText("spookhuis", 6 * C + 8, 6 * C + 30);
    }
    for (var r2 = 0; r2 < RIJ; r2++) for (var c2 = 0; c2 < KOL; c2++) {
      if (dots[r2][c2] === 1) { stift.fillStyle = "#fde68a"; stift.beginPath(); stift.arc(c2 * C + C / 2, r2 * C + C / 2, 3, 0, Math.PI * 2); stift.fill(); }
      else if (dots[r2][c2] === 2) { stift.fillStyle = "#fbbf24"; stift.beginPath(); stift.arc(c2 * C + C / 2, r2 * C + C / 2, 6, 0, Math.PI * 2); stift.fill(); }
    }
    spoken.forEach(function (s) {
      stift.fillStyle = bang > 0 ? "#60a5fa" : s.kleur;
      stift.beginPath(); stift.arc(s.c * C + C / 2, s.r * C + C / 2 - 2, C * 0.34, Math.PI, 0); stift.lineTo(s.c * C + C / 2 + C * 0.34, s.r * C + C / 2 + C * 0.34);
      stift.lineTo(s.c * C + C / 2 - C * 0.34, s.r * C + C / 2 + C * 0.34); stift.closePath(); stift.fill();
    });
    stift.fillStyle = "#facc15";
    var px = speler.c * C + C / 2, py = speler.r * C + C / 2;
    stift.beginPath(); stift.arc(px, py, C * 0.38, 0.25 * Math.PI, 1.75 * Math.PI); stift.lineTo(px, py); stift.closePath(); stift.fill();
    stift.fillStyle = "#94a3b8"; stift.font = "12px system-ui, sans-serif";
    stift.fillText("Score " + score + "  Levens " + levens, 6, 14);
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowup" || k === "w") gewenst = { c: 0, r: -1 };
    else if (k === "arrowdown" || k === "s") gewenst = { c: 0, r: 1 };
    else if (k === "arrowleft" || k === "a") gewenst = { c: -1, r: 0 };
    else if (k === "arrowright" || k === "d") gewenst = { c: 1, r: 0 };
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
