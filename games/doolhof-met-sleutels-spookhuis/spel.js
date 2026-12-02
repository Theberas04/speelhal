// Doolhof met sleutels: spookhuis: vind de weg door het doolhof met sleutels.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var D = 13, CEL = 26;
  var doek = document.createElement("canvas");
  doek.width = doek.height = D * CEL;
  doek.style.cssText = "max-width:100%;height:auto;border-radius:10px;touch-action:none";
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var meld = document.createElement("p"); meld.className = "klad";
  vlak.appendChild(meld);
  var grid, speler, exit, sleutels, zetten, klaar, begin;
  var SLEUTELS_NODIG = 3;
  var WAND = "#4b3b63", OPEN = "#2a2440", BG = "#14101f", UIT = "#3b2f57", PION = "#e9d5ff", SLEUTEL = "#fbbf24";

  function maakDoolhof() {
    grid = [];
    for (var r = 0; r < D; r++) { grid.push([]); for (var c = 0; c < D; c++) grid[r].push(1); }
    grid[1][1] = 0;
    var stapel = [[1, 1]], stappen = 0;
    var richt = [[2, 0], [-2, 0], [0, 2], [0, -2]];
    while (stapel.length && stappen++ < 4000) {
      var cur = stapel[stapel.length - 1], opties = [];
      for (var i = 0; i < 4; i++) {
        var nr = cur[0] + richt[i][0], nc = cur[1] + richt[i][1];
        if (nr > 0 && nc > 0 && nr < D - 1 && nc < D - 1 && grid[nr][nc] === 1) opties.push([nr, nc]);
      }
      if (opties.length) {
        var k = opties[Math.floor(Math.random() * opties.length)];
        grid[(cur[0] + k[0]) / 2][(cur[1] + k[1]) / 2] = 0;
        grid[k[0]][k[1]] = 0; stapel.push(k);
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
    zetten = 0; klaar = false; begin = Date.now();
    meld.textContent = SLEUTELS_NODIG ? "Pak eerst alle sleutels, dan naar de uitgang." : "Loop naar de uitgang rechtsonder.";
    Speelhal.bezig(SLEUTELS_NODIG ? 0 : 0); teken();
  }
  function stap(dr, dc) {
    if (klaar) return;
    var nr = speler.r + dr, nc = speler.c + dc;
    if (nr < 0 || nc < 0 || nr >= D || nc >= D || grid[nr][nc] === 1) return;
    speler = { r: nr, c: nc }; zetten++;
    if (sleutels[speler.r + "," + speler.c]) delete sleutels[speler.r + "," + speler.c];
    Speelhal.bezig(SLEUTELS_NODIG ? Object.keys(sleutels).length : 0);
    teken(); controleer();
  }
  function controleer() {
    if (speler.r !== exit.r || speler.c !== exit.c) return;
    if (Object.keys(sleutels).length) { meld.textContent = "Je mist nog sleutels!"; return; }
    klaar = true;
    var ms = Date.now() - begin;
    meld.textContent = "Je bent er! (" + zetten + " stappen)";
    Speelhal.klaar({ score: Math.round(ms / 1000), tijdMs: ms, zetten: zetten, gewonnen: true,
      detail: zetten + " stappen in " + Math.round(ms / 1000) + " s" });
  }
  function teken() {
    stift.fillStyle = BG; stift.fillRect(0, 0, doek.width, doek.height);
    for (var r = 0; r < D; r++) for (var c = 0; c < D; c++) {
      stift.fillStyle = grid[r][c] === 1 ? WAND : OPEN;
      stift.fillRect(c * CEL, r * CEL, CEL, CEL);
    }
    stift.fillStyle = UIT; stift.fillRect(exit.c * CEL, exit.r * CEL, CEL, CEL);
    stift.fillStyle = SLEUTEL;
    for (var k in sleutels) {
      var p = k.split(","), kr = +p[0], kc = +p[1];
      stift.beginPath(); stift.arc(kc * CEL + CEL / 2, kr * CEL + CEL / 2, CEL * 0.28, 0, Math.PI * 2); stift.fill();
    }
    stift.fillStyle = PION;
    stift.beginPath(); stift.arc(speler.c * CEL + CEL / 2, speler.r * CEL + CEL / 2, CEL * 0.36, 0, Math.PI * 2); stift.fill();
  }

  // richtingsknoppen voor op de telefoon
  var pad = document.createElement("div");
  pad.style.cssText = "display:grid;grid-template-columns:repeat(3,56px);grid-template-rows:repeat(3,56px);" +
    "gap:6px;justify-content:center;margin-top:.8rem";
  function knopje(tekst, dr, dc, kol, rij) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "knopje";
    b.style.cssText = "grid-column:" + kol + ";grid-row:" + rij + ";font-size:1.4rem;font-weight:700";
    b.textContent = tekst;
    b.addEventListener("click", function () { stap(dr, dc); });
    pad.appendChild(b);
  }
  knopje("^", -1, 0, 2, 1); knopje("<", 0, -1, 1, 2);
  knopje(">", 0, 1, 3, 2); knopje("v", 1, 0, 2, 3);
  vlak.appendChild(pad);

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowup" || k === "w") stap(-1, 0);
    else if (k === "arrowdown" || k === "s") stap(1, 0);
    else if (k === "arrowleft" || k === "a") stap(0, -1);
    else if (k === "arrowright" || k === "d") stap(0, 1);
  });
  var aanraak = null;
  doek.addEventListener("touchstart", function (e) { aanraak = e.touches[0]; }, { passive: true });
  doek.addEventListener("touchend", function (e) {
    if (!aanraak) return;
    var t = e.changedTouches[0], dx = t.clientX - aanraak.clientX, dy = t.clientY - aanraak.clientY;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;
    if (Math.abs(dx) > Math.abs(dy)) stap(0, dx > 0 ? 1 : -1);
    else stap(dy > 0 ? 1 : -1, 0);
    aanraak = null;
  }, { passive: true });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
