// Buizen leggen: draai de stukken tot het water erdoor kan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var TYPES = [
    "streep", "streep", "streep", "streep", "bocht",
    "bocht", "bocht", "bocht", "bocht", "streep",
    "bocht", "streep", "streep", "streep", "bocht",
    "streep", "bocht", "bocht", "bocht", "bocht",
    "bocht", "streep", "streep", "streep", "streep"
  ];
  var N = 5, CEL = 80;
  var rot, gezien, keuze, zetten, klaar;
  var doek = document.createElement("canvas");
  doek.width = doek.height = N * CEL;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var meld = document.createElement("p"); meld.className = "klad";
  meld.textContent = "Klik een stuk om het een kwartslag te draaien.";
  vlak.appendChild(meld);

  function basis(soort) { return soort === "streep" ? (1 | 4) : (1 | 2); }
  function openingen(i) {
    var m = basis(TYPES[i]), r = rot[i];
    for (var k = 0; k < r; k++) {
      var n = 0;
      if (m & 1) n |= 2; if (m & 2) n |= 4; if (m & 4) n |= 8; if (m & 8) n |= 1;
      m = n;
    }
    return m;
  }
  function stroom() {
    var start = 0, eind = N * N - 1;
    gezien = {}; var rij = [start]; gezien[start] = true; var stappen = 0;
    while (rij.length && stappen++ < 200) {
      var c = rij.shift(), x = c % N, y = Math.floor(c / N), m = openingen(c);
      var buur = [[0, -1, 1, 4], [1, 0, 2, 8], [0, 1, 4, 1], [-1, 0, 8, 2]];
      for (var b = 0; b < 4; b++) {
        if (!(m & buur[b][2])) continue;
        var nx = x + buur[b][0], ny = y + buur[b][1];
        if (nx < 0 || ny < 0 || nx >= N || ny >= N) continue;
        var nc = ny * N + nx;
        if (!gezien[nc] && (openingen(nc) & buur[b][3])) { gezien[nc] = true; rij.push(nc); }
      }
    }
    return !!gezien[eind];
  }
  function nieuw() {
    var poging = 0;
    do {
      rot = [];
      for (var i = 0; i < N * N; i++) rot.push(Math.floor(Math.random() * 4));
      poging++;
    } while (stroom() && poging < 50);
    keuze = -1; zetten = 0; klaar = false;
    meld.textContent = "Klik een stuk om het een kwartslag te draaien.";
    Speelhal.bezig(0); teken();
  }
  function klik(i) {
    if (klaar) return;
    rot[i] = (rot[i] + 1) % 4; zetten++; Speelhal.bezig(zetten); teken(); controleer();
  }
  function controleer() {
    if (!stroom()) return;
    klaar = true; meld.textContent = "Het water stroomt erdoor! (" + zetten + " draaien)";
    Speelhal.klaar({ score: 0, zetten: zetten, gewonnen: true, detail: zetten + " draaien" });
  }
  function teken() {
    stroom();
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, doek.width, doek.height);
    for (var i = 0; i < N * N; i++) {
      var x = (i % N) * CEL, y = Math.floor(i / N) * CEL;
      stift.fillStyle = "#fff"; stift.fillRect(x + 1, y + 1, CEL - 2, CEL - 2);
      if (i === 0) { stift.fillStyle = "#c7f0d8"; stift.fillRect(x + 1, y + 1, CEL - 2, CEL - 2); }
      if (i === N * N - 1) { stift.fillStyle = "#ffe6b0"; stift.fillRect(x + 1, y + 1, CEL - 2, CEL - 2); }
      var m = openingen(i), cx = x + CEL / 2, cy = y + CEL / 2;
      stift.strokeStyle = gezien[i] ? "#2563eb" : "#9aa3bd"; stift.lineWidth = 12; stift.lineCap = "round";
      var richt = [[1, 0, -1], [2, 1, 0], [4, 0, 1], [8, -1, 0]];
      for (var d = 0; d < 4; d++) {
        if (!(m & richt[d][0])) continue;
        stift.beginPath(); stift.moveTo(cx, cy);
        stift.lineTo(cx + richt[d][1] * CEL / 2, cy + richt[d][2] * CEL / 2); stift.stroke();
      }
      stift.fillStyle = "#1b1f2a"; stift.beginPath(); stift.arc(cx, cy, 7, 0, Math.PI * 2); stift.fill();
    }
  }
  doek.addEventListener("click", function (e) {
    var r = doek.getBoundingClientRect();
    var x = Math.floor((e.clientX - r.left) * (doek.width / r.width) / CEL);
    var y = Math.floor((e.clientY - r.top) * (doek.height / r.height) / CEL);
    if (x >= 0 && y >= 0 && x < N && y < N) klik(y * N + x);
  });
  window.spelOpnieuw = nieuw; nieuw();
})();
