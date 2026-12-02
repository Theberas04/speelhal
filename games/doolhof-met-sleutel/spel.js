// Doolhof met sleutel: pak de sleutel en open zo de deur naar de uitgang.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var D = 15, CEL = 30;
  var doek = document.createElement("canvas");
  doek.width = doek.height = D * CEL;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var meld = document.createElement("p");
  meld.className = "klad";
  vlak.appendChild(meld);

  var grid, speler, uit, sleutel, heeft, klaar, zetten, begonnen, begintijd;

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
    heeft = false;
    var vrij = [];
    for (var r = 1; r < D - 1; r++) for (var c = 1; c < D - 1; c++) {
      if (grid[r][c] === 0 && !(r === 1 && c === 1) && !(r === D - 2 && c === D - 2)) vrij.push({ r: r, c: c });
    }
    sleutel = vrij[Math.floor(Math.random() * vrij.length)];
    klaar = false; zetten = 0; begonnen = false; begintijd = 0;
    meld.textContent = "Pak eerst de sleutel, loop dan naar de groene uitgang.";
    Speelhal.bezig(0);
    teken();
  }

  function stap(dr, dc) {
    if (klaar) return;
    if (!begonnen) { begonnen = true; begintijd = Date.now(); }
    var nr = speler.r + dr, nc = speler.c + dc;
    if (nr < 0 || nc < 0 || nr >= D || nc >= D || grid[nr][nc] === 1) return;
    speler = { r: nr, c: nc }; zetten++;
    if (sleutel && speler.r === sleutel.r && speler.c === sleutel.c) { heeft = true; sleutel = null; meld.textContent = "Sleutel gepakt! Nu naar de uitgang."; }
    Speelhal.bezig(heeft ? 1 : 0);
    teken();
    if (speler.r === uit.r && speler.c === uit.c) {
      if (!heeft) { meld.textContent = "De deur zit op slot; zoek eerst de sleutel."; return; }
      klaar = true;
      Speelhal.klaar({ score: Math.max(0, 300 - Math.round((Date.now() - begintijd) / 1000)), tijdMs: Date.now() - begintijd, zetten: zetten, gewonnen: true, detail: "deur geopend" });
    }
  }

  function tekenSleutel(px, py) {
    stift.strokeStyle = "#f59e0b"; stift.lineWidth = 3;
    stift.beginPath(); stift.arc(px, py, 5, 0, Math.PI * 2); stift.stroke();
    stift.beginPath(); stift.moveTo(px + 5, py); stift.lineTo(px + 16, py); stift.stroke();
    stift.beginPath(); stift.moveTo(px + 16, py); stift.lineTo(px + 16, py + 6); stift.stroke();
  }

  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, doek.width, doek.height);
    for (var r = 0; r < D; r++) for (var c = 0; c < D; c++) {
      stift.fillStyle = grid[r][c] === 1 ? "#2b3140" : "#ffffff";
      stift.fillRect(c * CEL, r * CEL, CEL, CEL);
    }
    stift.fillStyle = "#0f9d58";
    stift.fillRect(uit.c * CEL + 4, uit.r * CEL + 4, CEL - 8, CEL - 8);
    if (sleutel) tekenSleutel(sleutel.c * CEL + CEL / 2, sleutel.r * CEL + CEL / 2);
    stift.fillStyle = "#2563eb";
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
