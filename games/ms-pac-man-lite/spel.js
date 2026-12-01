// Ms. Pac-Man-lite: sneller, met twee spoken.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 17, H = 13, T = 28;
  var doek = document.createElement("canvas");
  doek.width = B * T; doek.height = H * T;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var puntjes, speler, spoken, score, loop, klaar, richting, volgende, klok;

  function muur(x, y) {
    if (x <= 0 || y <= 0 || x >= B - 1 || y >= H - 1) return true;
    if (y === 6 && x > 1 && x < B - 2) return false;
    return x % 6 === 0 && y % 4 === 0;
  }
  function vrij(x, y) { return !muur(x, y); }

  function nieuw() {
    puntjes = {};
    for (var y = 1; y < H - 1; y++) for (var x = 1; x < B - 1; x++) {
      if (!muur(x, y)) puntjes[x + "," + y] = true;
    }
    speler = { x: 8, y: 5 };
    spoken = [{ x: 8, y: 1 }, { x: 1, y: 11 }];
    richting = { x: 0, y: 0 }; volgende = { x: 0, y: 0 };
    score = 0; klaar = false; klok = 0;
    delete puntjes[speler.x + "," + speler.y];
    Speelhal.bezig(0);
    teken();
    clearInterval(loop);
    loop = setInterval(stap, 120);
  }

  function zet(dx, dy) { if (!klaar) volgende = { x: dx, y: dy }; }

  function stap() {
    if (klaar) return;
    klok++;
    if (vrij(speler.x + volgende.x, speler.y + volgende.y)) richting = volgende;
    if (!vrij(speler.x + richting.x, speler.y + richting.y)) richting = { x: 0, y: 0 };
    speler.x += richting.x; speler.y += richting.y;
    var sleutel = speler.x + "," + speler.y;
    if (puntjes[sleutel]) { delete puntjes[sleutel]; score += 10; Speelhal.bezig(score); }
    if (klok % 2 === 0) spoken.forEach(function (s) { beweeg(s); });
    spoken.forEach(function (s) {
      if (s.x === speler.x && s.y === speler.y) klaar = true;
    });
    if (klaar) return einde(false);
    if (Object.keys(puntjes).length === 0) return einde(true);
    teken();
  }

  function beweeg(s) {
    var keuzes = [];
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
      if (vrij(s.x + d[0], s.y + d[1])) keuzes.push(d);
    });
    keuzes.sort(function (a, b) {
      var da = Math.abs(s.x + a[0] - speler.x) + Math.abs(s.y + a[1] - speler.y);
      var db = Math.abs(s.x + b[0] - speler.x) + Math.abs(s.y + b[1] - speler.y);
      return da - db;
    });
    if (keuzes.length) {
      var d = (Math.random() > 0.2) ? keuzes[0] : keuzes[Math.floor(Math.random() * keuzes.length)];
      s.x += d[0]; s.y += d[1];
    }
  }

  function einde(gewonnen) {
    klaar = true;
    clearInterval(loop);
    Speelhal.klaar({ score: score, gewonnen: gewonnen, detail: gewonnen ? "alles opgegeten" : "gepakt" });
  }

  function stip(x, y, r, kleur) {
    stift.fillStyle = kleur;
    stift.beginPath(); stift.arc(x, y, r, 0, Math.PI * 2); stift.fill();
  }

  function teken() {
    stift.fillStyle = "#0b1020";
    stift.fillRect(0, 0, doek.width, doek.height);
    for (var y = 0; y < H; y++) for (var x = 0; x < B; x++) {
      if (muur(x, y)) { stift.fillStyle = "#2b2f77"; stift.fillRect(x * T + 2, y * T + 2, T - 4, T - 4); }
    }
    Object.keys(puntjes).forEach(function (sleutel) {
      var p = sleutel.split(",");
      stip(Number(p[0]) * T + T / 2, Number(p[1]) * T + T / 2, 3, "#ffd166");
    });
    stift.fillStyle = "#f9d423";
    stift.beginPath();
    stift.arc(speler.x * T + T / 2, speler.y * T + T / 2, T * 0.4, 0.2, Math.PI * 1.8);
    stift.lineTo(speler.x * T + T / 2, speler.y * T + T / 2); stift.fill();
    stift.fillStyle = "#ff7ad9";
    stift.beginPath();
    stift.arc(speler.x * T + T / 2, speler.y * T + T / 2 - T * 0.5, T * 0.18, 0, Math.PI * 2);
    stift.fill();
    spoken.forEach(function (s, i) {
      stift.fillStyle = i === 0 ? "#ef476f" : "#ff9f1c";
      stift.beginPath();
      stift.arc(s.x * T + T / 2, s.y * T + T / 2 - 3, T * 0.32, Math.PI, 0);
      stift.lineTo(s.x * T + T * 0.82, s.y * T + T * 0.78);
      stift.lineTo(s.x * T + T * 0.18, s.y * T + T * 0.78);
      stift.closePath(); stift.fill();
    });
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
