// Waterleiding leggen: draai de buizen zodat het water van bron naar afvoer stroomt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 5, CEL = 86;
  var doek = document.createElement("canvas");
  doek.width = doek.height = N * CEL;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Klik op een buis om hem een kwartslag te draaien.";
  vlak.appendChild(klad);

  // richtingen: N=1, O=2, Z=4, W=8
  var BRON = 2 * N + 0, AFVOER = 2 * N + (N - 1);
  var buizen, klaar, zetten;

  function draaiM(m) { return ((m & 7) << 1) | ((m & 8) >> 3); }

  function maakNet() {
    var verbinding = [], gezien = [];
    for (var i = 0; i < N * N; i++) { verbinding.push(0); gezien.push(false); }
    var stapel = [0];
    gezien[0] = true;
    var budget = 400;
    while (stapel.length && budget-- > 0) {
      var cur = stapel[stapel.length - 1];
      var x = cur % N, y = Math.floor(cur / N);
      var opties = [];
      if (x > 0 && !gezien[cur - 1]) opties.push([cur - 1, 8, 2]);
      if (x < N - 1 && !gezien[cur + 1]) opties.push([cur + 1, 2, 8]);
      if (y > 0 && !gezien[cur - N]) opties.push([cur - N, 1, 4]);
      if (y < N - 1 && !gezien[cur + N]) opties.push([cur + N, 4, 1]);
      if (!opties.length) { stapel.pop(); continue; }
      var k = opties[Math.floor(Math.random() * opties.length)];
      verbinding[cur] |= k[1];
      verbinding[k[0]] |= k[2];
      gezien[k[0]] = true;
      stapel.push(k[0]);
    }
    return verbinding;
  }

  function nieuw() {
    buizen = maakNet().map(function (m) {
      var r = Math.floor(Math.random() * 4);
      for (var i = 0; i < r; i++) m = draaiM(m);
      return m;
    });
    klaar = false; zetten = 0;
    Speelhal.bezig(0);
    teken();
  }

  function stroom() {
    var gezien = {}, stapel = [BRON];
    gezien[BRON] = true;
    while (stapel.length) {
      var i = stapel.pop();
      var x = i % N, y = Math.floor(i / N), m = buizen[i];
      var test = [[1, -1, 0], [2, 1, 0], [4, 0, 1], [8, 0, -1]];
      test.forEach(function (t) {
        if (!(m & t[0])) return;
        var nx = x + t[1], ny = y + t[2];
        if (nx < 0 || ny < 0 || nx >= N || ny >= N) return;
        var j = ny * N + nx;
        var tegen = { 1: 4, 2: 8, 4: 1, 8: 2 }[t[0]];
        if ((buizen[j] & tegen) && !gezien[j]) { gezien[j] = true; stapel.push(j); }
      });
    }
    return gezien;
  }

  function teken() {
    var aan = stroom();
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, doek.width, doek.height);
    for (var i = 0; i < N * N; i++) {
      var x = (i % N) * CEL + CEL / 2, y = Math.floor(i / N) * CEL + CEL / 2;
      var nat = aan[i];
      stift.strokeStyle = nat ? "#2563eb" : "#94a3b8";
      stift.lineWidth = 12;
      if (nat) { stift.fillStyle = "#dbeafe"; stift.fillRect(x - CEL / 2 + 6, y - CEL / 2 + 6, CEL - 12, CEL - 12); }
      var m = buizen[i];
      stift.lineCap = "round";
      if (m & 1) { stift.beginPath(); stift.moveTo(x, y); stift.lineTo(x, y - CEL / 2); stift.stroke(); }
      if (m & 2) { stift.beginPath(); stift.moveTo(x, y); stift.lineTo(x + CEL / 2, y); stift.stroke(); }
      if (m & 4) { stift.beginPath(); stift.moveTo(x, y); stift.lineTo(x, y + CEL / 2); stift.stroke(); }
      if (m & 8) { stift.beginPath(); stift.moveTo(x, y); stift.lineTo(x - CEL / 2, y); stift.stroke(); }
      stift.fillStyle = nat ? "#1d4ed8" : "#64748b";
      stift.beginPath(); stift.arc(x, y, 8, 0, Math.PI * 2); stift.fill();
    }
    var b = BRON % N, by = Math.floor(BRON / N);
    stift.fillStyle = "#f59e0b"; stift.fillRect(b * CEL + 20, by * CEL + 20, 46, 46);
    var a = AFVOER % N, ay = Math.floor(AFVOER / N);
    stift.fillStyle = aan[AFVOER] ? "#0f9d58" : "#cbd5e1"; stift.fillRect(a * CEL + 20, ay * CEL + 20, 46, 46);
  }

  function klik(i) {
    if (klaar) return;
    buizen[i] = draaiM(buizen[i]);
    zetten++;
    Speelhal.bezig(zetten);
    teken();
    if (stroom()[AFVOER]) {
      klaar = true;
      Speelhal.klaar({ score: 0, zetten: zetten, gewonnen: true, detail: "water stroomt naar de afvoer" });
    }
  }

  function cel(e) {
    var r = doek.getBoundingClientRect();
    var cx = ((e.touches ? e.touches[0].clientX : e.clientX) - r.left) * (doek.width / r.width);
    var cy = ((e.touches ? e.touches[0].clientY : e.clientY) - r.top) * (doek.height / r.height);
    var x = Math.floor(cx / CEL), y = Math.floor(cy / CEL);
    if (x < 0 || y < 0 || x >= N || y >= N) return -1;
    return y * N + x;
  }
  doek.addEventListener("click", function (e) { var i = cel(e); if (i >= 0) klik(i); });
  doek.addEventListener("touchstart", function (e) { var i = cel(e); if (i >= 0) klik(i); e.preventDefault(); }, { passive: false });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
