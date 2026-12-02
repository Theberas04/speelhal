// Zwaartekrachtpuzzel: laat het blok in een richting vallen tot het tegen iets aan komt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 8, CEL = 54;
  var doek = document.createElement("canvas");
  doek.width = doek.height = N * CEL;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Duw de pijltjes: het blok schuift door tot het ergens tegenaan stoot.";
  vlak.appendChild(klad);

  var DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  var muren, blok, doel, klaar, zetten;

  function inVeld(r, c) { return r >= 0 && c >= 0 && r < N && c < N; }
  function vrij(r, c) { return inVeld(r, c) && !muren[r][c]; }
  function rand() { return Math.floor(Math.random() * N); }

  function nieuw() {
    muren = [];
    for (var r = 0; r < N; r++) {
      muren.push([]);
      for (var c = 0; c < N; c++) muren[r].push(r === 0 || c === 0 || r === N - 1 || c === N - 1 || Math.random() < 0.14);
    }
    do {
      doel = { r: 1 + rand() % (N - 2), c: 1 + rand() % (N - 2) };
    } while (muren[doel.r][doel.c]);
    blok = { r: doel.r, c: doel.c };
    zetten = 0; klaar = false;
    var budget = 40;
    while (budget-- > 0 && blok.r === doel.r && blok.c === doel.c) {
      for (var k = 0; k < 7; k++) {
        var d = DIRS[Math.floor(Math.random() * DIRS.length)];
        var nr = blok.r, nc = blok.c;
        while (vrij(nr + d[0], nc + d[1])) { nr += d[0]; nc += d[1]; }
        blok = { r: nr, c: nc };
      }
    }
    Speelhal.bezig(0);
    teken();
  }

  function schuif(dr, dc) {
    if (klaar) return;
    var nr = blok.r, nc = blok.c;
    while (vrij(nr + dr, nc + dc)) { nr += dr; nc += dc; }
    if (nr === blok.r && nc === blok.c) return;
    blok = { r: nr, c: nc }; zetten++;
    teken();
    if (blok.r === doel.r && blok.c === doel.c) {
      klaar = true;
      Speelhal.klaar({ score: 0, zetten: zetten, gewonnen: true, detail: "doel bereikt in " + zetten + " zetten" });
    }
  }

  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, doek.width, doek.height);
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      if (muren[r][c]) { stift.fillStyle = "#2b3140"; stift.fillRect(c * CEL + 2, r * CEL + 2, CEL - 4, CEL - 4); }
    }
    stift.fillStyle = "#0f9d58";
    stift.fillRect(doel.c * CEL + 8, doel.r * CEL + 8, CEL - 16, CEL - 16);
    stift.fillStyle = "#2563eb";
    stift.fillRect(blok.c * CEL + 6, blok.r * CEL + 6, CEL - 12, CEL - 12);
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Zetten " + zetten, 16, 30);
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowUp") schuif(-1, 0);
    else if (e.key === "ArrowDown") schuif(1, 0);
    else if (e.key === "ArrowLeft") schuif(0, -1);
    else if (e.key === "ArrowRight") schuif(0, 1);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
