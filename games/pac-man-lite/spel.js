// Pac-Man-lite: eet alle puntjes en ontwijk het spook.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 15, H = 13, T = 30;
  var doek = document.createElement("canvas");
  doek.width = B * T; doek.height = H * T;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var puntjes, speler, spook, score, loop, klaar, richting, volgende;

  function muur(x, y) {
    if (x <= 0 || y <= 0 || x >= B - 1 || y >= H - 1) return true;
    return x % 5 === 0 && y % 4 === 0;
  }
  function vrij(x, y) { return !muur(x, y); }

  function nieuw() {
    puntjes = {};
    for (var y = 1; y < H - 1; y++) for (var x = 1; x < B - 1; x++) {
      if (!muur(x, y)) puntjes[x + "," + y] = true;
    }
    speler = { x: 7, y: 6 };
    spook = { x: 7, y: 1 };
    richting = { x: 0, y: 0 };
    volgende = { x: 0, y: 0 };
    score = 0; klaar = false;
    delete puntjes[speler.x + "," + speler.y];
    Speelhal.bezig(0);
    teken();
    clearInterval(loop);
    loop = setInterval(stap, 160);
  }

  function zet(dx, dy) { if (!klaar) volgende = { x: dx, y: dy }; }

  function stap() {
    if (klaar) return;
    if (vrij(speler.x + volgende.x, speler.y + volgende.y)) richting = volgende;
    if (!vrij(speler.x + richting.x, speler.y + richting.y)) richting = { x: 0, y: 0 };
    speler.x += richting.x; speler.y += richting.y;
    var sleutel = speler.x + "," + speler.y;
    if (puntjes[sleutel]) { delete puntjes[sleutel]; score += 10; Speelhal.bezig(score); }
    beweegSpook();
    if (spook.x === speler.x && spook.y === speler.y) return einde(false);
    if (Object.keys(puntjes).length === 0) return einde(true);
    teken();
  }

  function beweegSpook() {
    var keuzes = [];
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
      if (vrij(spook.x + d[0], spook.y + d[1])) keuzes.push(d);
    });
    keuzes.sort(function (a, b) {
      var da = Math.abs(spook.x + a[0] - speler.x) + Math.abs(spook.y + a[1] - speler.y);
      var db = Math.abs(spook.x + b[0] - speler.x) + Math.abs(spook.y + b[1] - speler.y);
      return da - db;
    });
    if (keuzes.length && Math.random() > 0.3) { spook.x += keuzes[0][0]; spook.y += keuzes[0][1]; }
    else if (keuzes.length) {
      var r = keuzes[Math.floor(Math.random() * keuzes.length)];
      spook.x += r[0]; spook.y += r[1];
    }
  }

  function einde(gewonnen) {
    klaar = true;
    clearInterval(loop);
    Speelhal.klaar({ score: score, gewonnen: gewonnen, detail: gewonnen ? "alles opgegeten" : "gepakt door het spook" });
  }

  function teken() {
    stift.fillStyle = "#0b1020";
    stift.fillRect(0, 0, doek.width, doek.height);
    for (var y = 0; y < H; y++) for (var x = 0; x < B; x++) {
      if (muur(x, y)) { stift.fillStyle = "#1e3a8a"; stift.fillRect(x * T + 2, y * T + 2, T - 4, T - 4); }
    }
    stift.fillStyle = "#ffd166";
    Object.keys(puntjes).forEach(function (sleutel) {
      var p = sleutel.split(",");
      stift.beginPath();
      stift.arc(Number(p[0]) * T + T / 2, Number(p[1]) * T + T / 2, 3, 0, Math.PI * 2);
      stift.fill();
    });
    stift.fillStyle = "#f9d423";
    stift.beginPath();
    stift.arc(speler.x * T + T / 2, speler.y * T + T / 2, T * 0.4, 0.2, Math.PI * 1.8);
    stift.lineTo(speler.x * T + T / 2, speler.y * T + T / 2);
    stift.fill();
    stift.fillStyle = "#ef476f";
    stift.beginPath();
    stift.arc(spook.x * T + T / 2, spook.y * T + T / 2 - 3, T * 0.32, Math.PI, 0);
    stift.lineTo(spook.x * T + T * 0.82, spook.y * T + T * 0.78);
    stift.lineTo(spook.x * T + T * 0.18, spook.y * T + T * 0.78);
    stift.closePath();
    stift.fill();
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowup" || k === "w") zet(0, -1);
    else if (k === "arrowdown" || k === "s") zet(0, 1);
    else if (k === "arrowleft" || k === "a") zet(-1, 0);
    else if (k === "arrowright" || k === "d") zet(1, 0);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
