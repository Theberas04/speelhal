// Doolhof met sleutels en deuren: vind de weg door het doolhof.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var D = 17, CEL = 28;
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
    while (stapel.length && stappen++ < 5780) {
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

    var sleutel, deur, heeftSleutel;
  function openCellen() {
    var uit = [];
    for (var r = 1; r < D - 1; r++) for (var c = 1; c < D - 1; c++) if (grid[r][c] === 0) uit.push([r, c]);
    return uit;
  }
  function heeft(r, c) { return r >= 0 && c >= 0 && r < D && c < D && grid[r][c] === 0; }


  function nieuw() {
    maakDoolhof();
    speler = { r: 1, c: 1 }; exit = { r: D - 2, c: D - 2 };
        heeftSleutel = false;
    // maak van de uitgang een dichte gang: hou één buur over als deur
    var buren = [[1,0],[-1,0],[0,1],[0,-1]].filter(function (d) { return heeft(exit.r + d[0], exit.c + d[1]); });
    if (buren.length > 1) {
      for (var b = 1; b < buren.length; b++) grid[exit.r + buren[b][0]][exit.c + buren[b][1]] = 1;
    }
    deur = { r: exit.r + buren[0][0], c: exit.c + buren[0][1] };
    var vrij = openCellen().filter(function (p) { return !(p[0] === 1 && p[1] === 1) && !(p[0] === deur.r && p[1] === deur.c) && !(p[0] === exit.r && p[1] === exit.c); });
    var plek = vrij[Math.floor(Math.random() * vrij.length)] || [1, 1];
    sleutel = { r: plek[0], c: plek[1] };
    meld.textContent = "Pak de sleutel en open daarna de deur bij de uitgang.";
    zetten = 0; klaar = false; beginTijd = Date.now();
    Speelhal.bezig(0); teken();
  }

  function stap(dr, dc) {
    if (klaar) return;
    var nr = speler.r + dr, nc = speler.c + dc;
    if (nr < 0 || nc < 0 || nr >= D || nc >= D || grid[nr][nc] === 1) return;
        if (nr === deur.r && nc === deur.c && !heeftSleutel) { meld.textContent = "De deur zit op slot. Pak eerst de sleutel."; return; }
    if (nr === sleutel.r && nc === sleutel.c) { heeftSleutel = true; meld.textContent = "Sleutel gepakt! Ga naar de deur."; }
    speler = { r: nr, c: nc }; zetten++;
    Speelhal.bezig(zetten);
    teken(); controleer();
  }

  function controleer() {
    if (speler.r !== exit.r || speler.c !== exit.c) return;
        if (!heeftSleutel) { meld.textContent = "Je hebt de sleutel nog niet."; return; }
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
        stift.fillStyle = "#e0a800";
    stift.beginPath(); stift.arc(sleutel.c * CEL + CEL / 2, sleutel.r * CEL + CEL / 2, CEL * 0.24, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = heeftSleutel ? "#b7ecc7" : "#3b4252";
    stift.fillRect(deur.c * CEL + 3, deur.r * CEL + 3, CEL - 6, CEL - 6);
    stift.fillStyle = "#fff"; stift.fillRect(deur.c * CEL + CEL / 2 - 2, deur.r * CEL + CEL / 2 - 2, 4, 4);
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