// Puzzel met water en vuur: loop naar de uitgang en ontwijk de gevaren.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 10, CEL = 46;
  var doek = document.createElement("canvas");
  doek.width = doek.height = N * CEL;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var meld = document.createElement("p"); meld.className = "klad"; vlak.appendChild(meld);
  var slag, soort, speler, exit, zetten, klaar, beginTijd;

  function maak() {
    slag = new Array(N * N).fill(0);
    var keer = 0;
    do {
      for (var i = 0; i < N * N; i++) slag[i] = Math.random() < 0.28 ? (Math.random() < 0.5 ? 1 : 2) : 0;
      speler = 0; exit = N * N - 1; slag[speler] = 0; slag[exit] = 0;
      keer++;
    } while (!bereikbaar() && keer < 100);
  }
  function bereikbaar() {
    var gezien = {}, rij = [speler]; gezien[speler] = true; var st = 0;
    while (rij.length && st++ < 4000) {
      var c = rij.shift(), x = c % N, y = Math.floor(c / N);
      [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(function (d) {
        var nx = x + d[0], ny = y + d[1], nc = ny * N + nx;
        if (nx >= 0 && ny >= 0 && nx < N && ny < N && !gezien[nc] && slag[nc] === 0) { gezien[nc] = true; rij.push(nc); }
      });
    }
    return !!gezien[exit];
  }
  function nieuw() { maak(); zetten = 0; klaar = false; beginTijd = Date.now(); meld.textContent = "Ontwijk water (blauw) en vuur (rood). Ga naar de uitgang rechtsonder."; Speelhal.bezig(0); teken(); }
  function stap(dx, dy) {
    if (klaar) return;
    var x = speler % N, y = Math.floor(speler / N), nx = x + dx, ny = y + dy;
    if (nx < 0 || ny < 0 || nx >= N || ny >= N) return;
    var nc = ny * N + nx;
    if (slag[nc] !== 0) { meld.textContent = slag[nc] === 1 ? "Water! Daar kun je niet door." : "Vuur! Veel te heet."; return; }
    speler = nc; zetten++;
    Speelhal.bezig(zetten); teken(); controleer();
  }
  function controleer() {
    if (speler !== exit) return;
    klaar = true;
    meld.textContent = "Veilig aan de overkant! (" + zetten + " stappen)";
    Speelhal.klaar({ score: Math.max(10, 300 - zetten), tijdMs: Date.now() - beginTijd, zetten: zetten, gewonnen: true, detail: zetten + " stappen" });
  }
  function teken() {
    for (var i = 0; i < N * N; i++) {
      var x = (i % N) * CEL, y = Math.floor(i / N) * CEL;
      stift.fillStyle = slag[i] === 1 ? "#a8d8ff" : slag[i] === 2 ? "#f5b0a0" : "#ffffff";
      stift.fillRect(x + 1, y + 1, CEL - 2, CEL - 2);
      stift.strokeStyle = "#e6e8f0"; stift.strokeRect(x + 1, y + 1, CEL - 2, CEL - 2);
    }
    stift.fillStyle = "#b7ecc7"; stift.fillRect((N - 1) * CEL + 3, (N - 1) * CEL + 3, CEL - 6, CEL - 6);
    stift.fillStyle = "#e08b3b";
    stift.beginPath(); stift.arc((speler % N) * CEL + CEL / 2, Math.floor(speler / N) * CEL + CEL / 2, CEL * 0.32, 0, Math.PI * 2); stift.fill();
  }
  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowup" || k === "w") stap(0, -1);
    else if (k === "arrowdown" || k === "s") stap(0, 1);
    else if (k === "arrowleft" || k === "a") stap(-1, 0);
    else if (k === "arrowright" || k === "d") stap(1, 0);
  });
  window.spelOpnieuw = nieuw; nieuw();
})();