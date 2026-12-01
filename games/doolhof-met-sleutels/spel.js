// Doolhof met sleutels: vind de weg door het doolhof.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var D = 15, CEL = 30;
  var doek = document.createElement("canvas");
  doek.width = doek.height = D * CEL;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var meld = document.createElement("p"); meld.className = "klad";
  vlak.appendChild(meld);
  var grid, speler, exit, sleutels, zetten, klaar;
  var SLEUTELS_NODIG = 3;

  function maakDoolhof() {
    grid = [];
    for (var r = 0; r < D; r++) { grid.push([]); for (var c = 0; c < D; c++) grid[r].push(1); }
    grid[1][1] = 0;
    var stapel = [[1, 1]], stappen = 0;
    while (stapel.length && stappen++ < 4000) {
      var cur = stapel[stapel.length - 1], opties = [];
      var richt = [[2, 0], [-2, 0], [0, 2], [0, -2]];
      for (var i = 0; i < 4; i++) {
        var nr = cur[0] + richt[i][0], nc = cur[1] + richt[i][1];
        if (nr > 0 && nc > 0 && nr < D - 1 && nc < D - 1 && grid[nr][nc] === 1) opties.push([nr, nc]);
      }
      if (opties.length) {
        var k = opties[Math.floor(Math.random() * opties.length)];
        grid[(cur[0] + k[0]) / 2][(cur[1] + k[1]) / 2] = 0;
        grid[k[0]][k[1]] = 0;
        stapel.push(k);
      } else stapel.pop();
    }
  }

  function openCellen() {
    var uit = [];
    for (var r = 1; r < D - 1; r++) for (var c = 1; c < D - 1; c++) if (grid[r][c] === 0) uit.push([r, c]);
    return uit;
  }

  function nieuw() {
    maakDoolhof();
    speler = { r: 1, c: 1 }; exit = { r: D - 2, c: D - 2 };
    sleutels = {};
    if (SLEUTELS_NODIG) {
      var vrij = openCellen().filter(function (p) { return !(p[0] === 1 && p[1] === 1) && !(p[0] === D - 2 && p[1] === D - 2); });
      for (var i = 0; i < SLEUTELS_NODIG && vrij.length; i++) {
        var k = vrij.splice(Math.floor(Math.random() * vrij.length), 1)[0];
        sleutels[k[0] + "," + k[1]] = true;
      }
    }
    zetten = 0; klaar = false;
    meld.textContent = SLEUTELS_NODIG ? "Pak eerst alle sleutels, dan naar de uitgang." : "Loop naar de uitgang rechtsonder.";
    Speelhal.bezig(0); teken();
  }

  function stap(dr, dc) {
    if (klaar) return;
    var nr = speler.r + dr, nc = speler.c + dc;
    if (nr < 0 || nc < 0 || nr >= D || nc >= D || grid[nr][nc] === 1) return;
    speler = { r: nr, c: nc }; zetten++;
    if (sleutels[speler.r + "," + speler.c]) { delete sleutels[speler.r + "," + speler.c]; }
    Speelhal.bezig(Object.keys(sleutels).length);
    teken(); controleer();
  }

  function controleer() {
    if (speler.r !== exit.r || speler.c !== exit.c) return;
    if (Object.keys(sleutels).length) { meld.textContent = "Je mist nog sleutels!"; return; }
    klaar = true; meld.textContent = "Je bent er! (" + zetten + " stappen)";
    Speelhal.klaar({ score: 0, zetten: zetten, gewonnen: true, detail: zetten + " stappen" });
  }

  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, doek.width, doek.height);
    for (var r = 0; r < D; r++) for (var c = 0; c < D; c++) {
      stift.fillStyle = grid[r][c] === 1 ? "#2b3140" : "#ffffff";
      stift.fillRect(c * CEL, r * CEL, CEL, CEL);
    }
    stift.fillStyle = "#dcf5e6"; stift.fillRect(exit.c * CEL, exit.r * CEL, CEL, CEL);
    for (var k in sleutels) {
      var p = k.split(","), kr = +p[0], kc = +p[1];
      stift.fillStyle = "#e0a800";
      stift.beginPath(); stift.arc(kc * CEL + CEL / 2, kr * CEL + CEL / 2, CEL * 0.28, 0, Math.PI * 2); stift.fill();
    }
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
