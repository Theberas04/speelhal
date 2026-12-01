
// Spiegels en lichtstralen: leg spiegels zó dat het licht het doel raakt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 7, CEL = 56;
  var doek = document.createElement("canvas");
  doek.width = doek.height = N * CEL;
  var stift = doek.getContext("2d");
  var rooster, startRij, doel, niveau, kliks, klaarVlag;
  var LEVELS = [{ sr: 1, dx: 5, dy: 5 }, { sr: 3, dx: 6, dy: 1 }, { sr: 5, dx: 2, dy: 0 }];
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(doek);

  function leeg() { var g = []; for (var y = 0; y < N; y++) { g.push([]); for (var x = 0; x < N; x++) g[y].push(0); } return g; }

  function laad(n) {
    var L = LEVELS[n];
    rooster = leeg();
    startRij = L.sr; doel = { x: L.dx, y: L.dy };
    kliks = 0;
    klad.textContent = "Niveau " + (n + 1) + " van 3. Klik op een vakje om een spiegel te draaien (/ \\ leeg). Zetten: 0";
    teken();
  }

  function spoor() {
    var x = -1, y = startRij, dx = 1, dy = 0, pad = [], stappen = 0;
    while (stappen++ < 400) {
      x += dx; y += dy; pad.push({ x: x, y: y });
      if (x < 0 || y < 0 || x >= N || y >= N) break;
      if (doel && x === doel.x && y === doel.y) break;
      var m = rooster[y][x];
      if (m === 1) { var t = dx; dx = -dy; dy = -t; }
      else if (m === 2) { var t2 = dx; dx = dy; dy = t2; }
    }
    return pad;
  }

  function teken() {
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      stift.fillStyle = (x + y) % 2 === 0 ? "#eef3ff" : "#f7f8fc";
      stift.fillRect(x * CEL, y * CEL, CEL, CEL);
      stift.strokeStyle = "#d7deee"; stift.strokeRect(x * CEL, y * CEL, CEL, CEL);
    }
    var pad = spoor();
    var raakt = false;
    pad.forEach(function (p) {
      if (p.x < 0 || p.y < 0 || p.x >= N || p.y >= N) return;
      if (p.x === doel.x && p.y === doel.y) raakt = true;
    });
    stift.fillStyle = "rgba(224,59,59,.55)";
    pad.forEach(function (p) { if (p.x >= 0 && p.y >= 0 && p.x < N && p.y < N) stift.fillRect(p.x * CEL + CEL * 0.42, p.y * CEL + CEL * 0.42, CEL * 0.16, CEL * 0.16); });
    stift.fillStyle = "#0f9d58";
    stift.fillRect(doel.x * CEL + CEL * 0.25, doel.y * CEL + CEL * 0.25, CEL * 0.5, CEL * 0.5);
    stift.fillStyle = "#e08b3b";
    stift.fillRect(0, startRij * CEL + CEL * 0.3, 6, CEL * 0.4);
    for (var yy = 0; yy < N; yy++) for (var xx = 0; xx < N; xx++) {
      var m = rooster[yy][xx];
      if (!m) continue;
      stift.strokeStyle = "#1b1f2a"; stift.lineWidth = 4;
      stift.beginPath();
      if (m === 1) { stift.moveTo(xx * CEL + 8, yy * CEL + 8); stift.lineTo(xx * CEL + CEL - 8, yy * CEL + CEL - 8); }
      else { stift.moveTo(xx * CEL + CEL - 8, yy * CEL + 8); stift.lineTo(xx * CEL + 8, yy * CEL + CEL - 8); }
      stift.stroke(); stift.lineWidth = 1;
    }
    if (raakt && !klaarVlag) {
      klaarVlag = true;
      niveau++;
      if (niveau >= 3) {
        Speelhal.klaar({ score: kliks, zetten: kliks, gewonnen: true, detail: "alle 3 niveaus met " + kliks + " zetten" });
      } else {
        klad.textContent = "Doel geraakt! Niveau " + (niveau + 1) + "...";
        setTimeout(function () { klaarVlag = false; laad(niveau); }, 600);
      }
    }
  }

  doek.addEventListener("click", function (e) {
    if (klaarVlag) return;
    var r = doek.getBoundingClientRect();
    var x = Math.floor((e.clientX - r.left) / (r.width / N));
    var y = Math.floor((e.clientY - r.top) / (r.height / N));
    if (x < 0 || y < 0 || x >= N || y >= N) return;
    if (x === doel.x && y === doel.y) return;
    rooster[y][x] = (rooster[y][x] + 1) % 3;
    kliks++;
    Speelhal.bezig(kliks);
    klad.textContent = "Niveau " + (niveau + 1) + " van 3. Zetten: " + kliks;
    teken();
  });

  function nieuw() {
    niveau = 0; klaarVlag = false;
    Speelhal.bezig(0);
    laad(0);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
