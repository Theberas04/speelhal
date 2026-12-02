// Doolhof in het donker: vind de weg door het doolhof.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var D = 19, CEL = 24;
  var doek = document.createElement("canvas");
  doek.width = doek.height = D * CEL;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var meld = document.createElement("p"); meld.className = "klad";
  vlak.appendChild(meld);
  var grid, speler, exit, zetten, klaar, beginTijd;
  var zaad = null;

  function toeval() {
    if (zaad === null) return Math.random();
    zaad |= 0; zaad = (zaad + 0x6D2B79F5) | 0;
    var t = Math.imul(zaad ^ (zaad >>> 15), 1 | zaad);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  function maakDoolhof() {
    grid = [];
    for (var r = 0; r < D; r++) { grid.push([]); for (var c = 0; c < D; c++) grid[r].push(1); }
    grid[1][1] = 0;
    var stapel = [[1, 1]], stappen = 0;
    while (stapel.length && stappen++ < 7220) {
      var cur = stapel[stapel.length - 1], opties = [];
      var richt = [[2, 0], [-2, 0], [0, 2], [0, -2]];
      for (var i = 0; i < 4; i++) {
        var nr = cur[0] + richt[i][0], nc = cur[1] + richt[i][1];
        if (nr > 0 && nc > 0 && nr < D - 1 && nc < D - 1 && grid[nr][nc] === 1) opties.push([nr, nc]);
      }
      if (opties.length) {
        var k = opties[Math.floor(toeval() * opties.length)];
        grid[(cur[0] + k[0]) / 2][(cur[1] + k[1]) / 2] = 0;
        grid[k[0]][k[1]] = 0;
        stapel.push(k);
      } else stapel.pop();
    }
  }

  

  function nieuw() {
    maakDoolhof();
    speler = { r: 1, c: 1 }; exit = { r: D - 2, c: D - 2 };
        meld.textContent = "Je ziet alleen je directe omgeving. Ga naar de uitgang rechtsonder.";
    zetten = 0; klaar = false; beginTijd = Date.now();
    Speelhal.bezig(0); teken();
  }

  function stap(dr, dc) {
    if (klaar) return;
    var nr = speler.r + dr, nc = speler.c + dc;
    if (nr < 0 || nc < 0 || nr >= D || nc >= D || grid[nr][nc] === 1) return;
    
    speler = { r: nr, c: nc }; zetten++;
    Speelhal.bezig(zetten);
    teken(); controleer();
  }

  function controleer() {
    if (speler.r !== exit.r || speler.c !== exit.c) return;
    
    klaar = true;
    meld.textContent = "Je bent er! (" + zetten + " stappen)";
    Speelhal.klaar({ score: Math.max(10, 1200 - Math.round((Date.now() - beginTijd) / 1000)), tijdMs: Date.now() - beginTijd, zetten: zetten, gewonnen: true, detail: zetten + " stappen" });
  }

  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, doek.width, doek.height);
    for (var r = 0; r < D; r++) for (var c = 0; c < D; c++) {
      stift.fillStyle = grid[r][c] === 1 ? "#2b3140" : "#ffffff";
      stift.fillRect(c * CEL, r * CEL, CEL, CEL);
    }
    stift.fillStyle = "#dcf5e6"; stift.fillRect(exit.c * CEL, exit.r * CEL, CEL, CEL);
        stift.fillStyle = "#0b0e14"; stift.fillRect(0, 0, doek.width, doek.height);
    var str = 4.6;
    for (var rr = 0; rr < D; rr++) for (var cc = 0; cc < D; cc++) {
      var afstand = Math.sqrt((rr - speler.r) * (rr - speler.r) + (cc - speler.c) * (cc - speler.c));
      if (afstand > str) continue;
      var sterkte = Math.max(0, 1 - afstand / str);
      stift.globalAlpha = sterkte;
      stift.fillStyle = grid[rr][cc] === 1 ? "#2b3140" : "#ffffff";
      stift.fillRect(cc * CEL, rr * CEL, CEL, CEL);
      stift.globalAlpha = 1;
    }
    stift.fillStyle = "#ffe6b0";
    stift.fillRect(exit.c * CEL, exit.r * CEL, CEL, CEL);
    stift.fillStyle = "#2563eb";
    stift.beginPath(); stift.arc(speler.c * CEL + CEL / 2, speler.r * CEL + CEL / 2, CEL * 0.36, 0, Math.PI * 2); stift.fill();
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowup" || k === "w") stap(-1, 0);
    else if (k === "arrowdown" || k === "s") stap(1, 0);
    else if (k === "arrowleft" || k === "a") stap(0, -1);
    else if (k === "arrowright" || k === "d") stap(0, 1);
  });
  window.spelOpnieuw = nieuw; nieuw();
})();