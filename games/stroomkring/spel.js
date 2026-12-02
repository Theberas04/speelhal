// Stroomkring: draai de tegels zodat er een ononderbroken draad van de bron naar de lamp loopt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 5, CEL = 62;
  var DIR = [[-1, 0], [0, 1], [1, 0], [0, -1]];
  var tegels, zetten, klaar, begin;
  var canvas = document.createElement("canvas");
  canvas.width = canvas.height = N * CEL + 8;
  var ctx = canvas.getContext("2d");
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  vlak.appendChild(canvas); vlak.appendChild(uitleg);

  function bouwPad() {
    var budget = 800;
    while (budget-- > 0) {
      var pad = [[0, 0]], gezien = { "0,0": true };
      var vastgelopen = false;
      while (!(pad[pad.length - 1][0] === N - 1 && pad[pad.length - 1][1] === N - 1)) {
        var cur = pad[pad.length - 1];
        var opties = [];
        DIR.forEach(function (d, di) {
          var nr = cur[0] + d[0], nc = cur[1] + d[1];
          if (nr >= 0 && nc >= 0 && nr < N && nc < N && !gezien[nr + "," + nc]) opties.push([nr, nc, di]);
        });
        if (!opties.length) { vastgelopen = true; break; }
        // geef voorrang aan zetten richting de uitgang
        opties.sort(function (a, b) {
          return (N - 1 - a[0] + N - 1 - a[1]) - (N - 1 - b[0] + N - 1 - b[1]);
        });
        var k = Math.random() < 0.7 ? opties[0] : opties[Math.floor(Math.random() * opties.length)];
        gezien[k[0] + "," + k[1]] = true;
        pad.push([k[0], k[1]]);
      }
      if (!vastgelopen) return pad;
    }
    return [[0, 0]];
  }

  function nieuw() {
    klaar = false; zetten = 0; begin = Date.now();
    tegels = [];
    for (var i = 0; i < N * N; i++) tegels.push({ dirs: [], rot: 0 });
    var pad = bouwPad();
    for (var p = 0; p < pad.length - 1; p++) {
      var a = pad[p], b = pad[p + 1];
      var i1 = a[0] * N + a[1], i2 = b[0] * N + b[1];
      var d = DIR.findIndex(function (dd) { return a[0] + dd[0] === b[0] && a[1] + dd[1] === b[1]; });
      tegels[i1].dirs.push(d);
      tegels[i2].dirs.push((d + 2) % 4);
    }
    tegels.forEach(function (t) { t.rot = Math.floor(Math.random() * 4); });
    // bron altijd aan het begin
    teken();
    uitleg.textContent = "Tik op een tegel om hem te draaien. Maak een doorlopende draad van de bron linksboven naar de lamp rechtsonder.";
    Speelhal.bezig(0);
  }

  function actief(i) { return tegels[i].dirs.map(function (d) { return (d + tegels[i].rot) % 4; }); }

  function stroom() {
    var aan = { "0": true }, stapel = [0];
    while (stapel.length) {
      var i = stapel.pop();
      var r = Math.floor(i / N), c = i % N;
      actief(i).forEach(function (d) {
        var nr = r + DIR[d][0], nc = c + DIR[d][1];
        if (nr < 0 || nc < 0 || nr >= N || nc >= N) return;
        var j = nr * N + nc;
        if (aan[j]) return;
        // buur moet terugwijzen
        if (actief(j).indexOf((d + 2) % 4) >= 0) { aan[j] = true; stapel.push(j); }
      });
    }
    return aan;
  }

  function draai(i) {
    if (klaar || !tegels[i].dirs.length) return;
    tegels[i].rot = (tegels[i].rot + 1) % 4;
    zetten++;
    Speelhal.bezig(Math.max(0, 600 - zetten * 4));
    teken();
    if (stroom()[N * N - 1]) einde();
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: Math.max(0, 600 - zetten * 4), tijdMs: Date.now() - begin, zetten: zetten, gewonnen: true, detail: "lamp brandt na " + zetten + " draaien" });
  }

  function teken() {
    var aan = stroom();
    ctx.fillStyle = "#f7f8fc"; ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      var i = r * N + c, x = c * CEL + 4, y = r * CEL + 4, m = CEL / 2;
      ctx.strokeStyle = aan[i] ? "#f59e0b" : "#94a3b8";
      ctx.lineWidth = 8; ctx.lineCap = "round";
      if (tegels[i].dirs.length || i === 0) {
        ctx.beginPath();
        actief(i).forEach(function (d) {
          ctx.moveTo(x + m, y + m);
          ctx.lineTo(x + m + DIR[d][1] * m, y + m + DIR[d][0] * m);
        });
        ctx.stroke();
      }
      ctx.fillStyle = aan[i] ? "#fde68a" : "#e2e8f0";
      ctx.beginPath(); ctx.arc(x + m, y + m, 6, 0, Math.PI * 2); ctx.fill();
      if (i === 0) { ctx.fillStyle = "#0f9d58"; ctx.beginPath(); ctx.arc(x + m, y + m, 10, 0, Math.PI * 2); ctx.fill(); }
      if (i === N * N - 1) { ctx.fillStyle = aan[i] ? "#facc15" : "#cbd5e1"; ctx.beginPath(); ctx.arc(x + m, y + m, 13, 0, Math.PI * 2); ctx.fill(); }
    }
  }

  canvas.addEventListener("click", function (e) {
    var r = canvas.getBoundingClientRect();
    var c = Math.floor((e.clientX - r.left - 4) / CEL), rr = Math.floor((e.clientY - r.top - 4) / CEL);
    if (c >= 0 && rr >= 0 && c < N && rr < N) draai(rr * N + c);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
