// Schaduwdoolhof: je ziet alleen dichtbij; zoek je weg door het donker naar de uitgang.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var D = 15, CEL = 30, ZICHT = 3.6;
  var doek = document.createElement("canvas");
  doek.width = doek.height = D * CEL;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var meld = document.createElement("p");
  meld.className = "klad";
  vlak.appendChild(meld);

  var grid, speler, uit, klaar, zetten, begonnen, begintijd;

  function maakDoolhof() {
    grid = [];
    for (var r = 0; r < D; r++) { grid.push([]); for (var c = 0; c < D; c++) grid[r].push(1); }
    grid[1][1] = 0;
    var stapel = [[1, 1]], budget = 6000;
    while (stapel.length && budget-- > 0) {
      var cur = stapel[stapel.length - 1], opties = [];
      [[2, 0], [-2, 0], [0, 2], [0, -2]].forEach(function (d) {
        var nr = cur[0] + d[0], nc = cur[1] + d[1];
        if (nr > 0 && nc > 0 && nr < D - 1 && nc < D - 1 && grid[nr][nc] === 1) opties.push([nr, nc]);
      });
      if (opties.length) {
        var k = opties[Math.floor(Math.random() * opties.length)];
        grid[(cur[0] + k[0]) / 2][(cur[1] + k[1]) / 2] = 0;
        grid[k[0]][k[1]] = 0;
        stapel.push(k);
      } else stapel.pop();
    }
  }

  function nieuw() {
    maakDoolhof();
    speler = { r: 1, c: 1 }; uit = { r: D - 2, c: D - 2 };
    klaar = false; zetten = 0; begonnen = false; begintijd = 0;
    meld.textContent = "Je ziet alleen de omgeving dichtbij. Loop naar de uitgang.";
    Speelhal.bezig(0);
    teken();
  }

  function stap(dr, dc) {
    if (klaar) return;
    if (!begonnen) { begonnen = true; begintijd = Date.now(); }
    var nr = speler.r + dr, nc = speler.c + dc;
    if (nr < 0 || nc < 0 || nr >= D || nc >= D || grid[nr][nc] === 1) return;
    speler = { r: nr, c: nc }; zetten++;
    teken();
    if (speler.r === uit.r && speler.c === uit.c) {
      klaar = true;
      Speelhal.klaar({ score: Math.max(0, 400 - Math.round((Date.now() - begintijd) / 1000)), tijdMs: Date.now() - begintijd, zetten: zetten, gewonnen: true, detail: "uitgang gevonden in het donker" });
    }
  }

  function teken() {
    stift.fillStyle = "#05070f"; stift.fillRect(0, 0, doek.width, doek.height);
    for (var r = 0; r < D; r++) for (var c = 0; c < D; c++) {
      var afstand = Math.hypot(r - speler.r, c - speler.c);
      if (afstand > ZICHT) continue;
      var licht = 1 - afstand / (ZICHT + 0.6);
      var muur = grid[r][c] === 1;
      var basis = muur ? [43, 49, 64] : [235, 238, 245];
      var kleur = "rgb(" + Math.round(basis[0] * (0.4 + 0.6 * licht)) + "," +
        Math.round(basis[1] * (0.4 + 0.6 * licht)) + "," + Math.round(basis[2] * (0.4 + 0.6 * licht)) + ")";
      stift.fillStyle = kleur;
      stift.fillRect(c * CEL, r * CEL, CEL, CEL);
    }
    if (Math.hypot(uit.r - speler.r, uit.c - speler.c) <= ZICHT) {
      stift.fillStyle = "#0f9d58";
      stift.fillRect(uit.c * CEL + 4, uit.r * CEL + 4, CEL - 8, CEL - 8);
    }
    stift.fillStyle = "#facc15";
    stift.beginPath(); stift.arc(speler.c * CEL + CEL / 2, speler.r * CEL + CEL / 2, CEL / 2 - 4, 0, Math.PI * 2); stift.fill();
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") stap(0, -1);
    else if (e.key === "ArrowRight") stap(0, 1);
    else if (e.key === "ArrowUp") stap(-1, 0);
    else if (e.key === "ArrowDown") stap(1, 0);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
