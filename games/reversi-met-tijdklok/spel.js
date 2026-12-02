// Reversi met tijdklok: denk niet te lang na, je hebt per beurt maar even.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 6;
  var bord, beurt, klaar, begin, zetten, klok = 0, klokLoop = null;
  var TIJD = 12;
  var DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 62px)";
  rooster.style.gap = "3px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function in_(a, b) { return a >= 0 && a < N && b >= 0 && b < N; }
  function tegen(w) { return w === 1 ? 2 : 1; }

  function flips(b, i, w) {
    if (b[i]) return 0;
    var x = i % N, y = Math.floor(i / N), n = 0;
    DIRS.forEach(function (d) {
      var nx = x + d[0], ny = y + d[1], buf = [];
      while (in_(nx, ny) && b[ny * N + nx] === tegen(w)) { buf.push(ny * N + nx); nx += d[0]; ny += d[1]; }
      if (buf.length && in_(nx, ny) && b[ny * N + nx] === w) n += buf.length;
    });
    return n;
  }
  function mag(b, i, w) { return flips(b, i, w) > 0; }
  function draai(b, i, w) {
    var x = i % N, y = Math.floor(i / N);
    DIRS.forEach(function (d) {
      var nx = x + d[0], ny = y + d[1], buf = [];
      while (in_(nx, ny) && b[ny * N + nx] === tegen(w)) { buf.push(ny * N + nx); nx += d[0]; ny += d[1]; }
      if (buf.length && in_(nx, ny) && b[ny * N + nx] === w) buf.forEach(function (p) { b[p] = w; });
    });
    b[i] = w;
  }
  function heeft(w) {
    for (var i = 0; i < bord.length; i++) if (mag(bord, i, w)) return true;
    return false;
  }
  function tel(w) { var n = 0, i; for (i = 0; i < bord.length; i++) if (bord[i] === w) n++; return n; }

  function stopKlok() { if (klokLoop) { clearInterval(klokLoop); klokLoop = null; } }
  function startKlok() {
    stopKlok(); klok = TIJD;
    klokLoop = setInterval(function () {
      if (klaar || beurt !== 1) { stopKlok(); return; }
      klok--;
      klad.textContent = "Jouw zet: nog " + klok + " s. Zet op een groen vakje.";
      if (klok <= 0) { stopKlok(); if (!heeft(1)) return einde(); beurt = 2; setTimeout(comp, 250); }
    }, 1000);
  }

  function nieuw() {
    bord = new Array(N * N).fill(0);
    var c = N / 2;
    bord[(c - 1) * N + (c - 1)] = 1; bord[c * N + c] = 1;
    bord[(c - 1) * N + c] = 2; bord[c * N + (c - 1)] = 2;
    beurt = 1; klaar = false; begin = Date.now(); zetten = 0;
    klad.textContent = "Jij bent zwart en begint. Denk niet te lang na.";
    Speelhal.bezig(0);
    teken();
    if (klokLoop) stopKlok();
    startKlok();
  }

  function klik(i) {
    if (klaar || beurt !== 1 || !mag(bord, i, 1)) return;
    stopKlok(); draai(bord, i, 1); zetten++; Speelhal.bezig(tel(1)); teken();
    if (!heeft(2)) { if (!heeft(1)) return einde(); beurt = 1; teken(); startKlok(); return; }
    beurt = 2; setTimeout(comp, 300);
  }

  function comp() {
    if (klaar || beurt !== 2) return;
    var opties = [], i;
    for (i = 0; i < bord.length; i++) if (mag(bord, i, 2)) opties.push(i);
    if (!opties.length) { if (!heeft(1)) return einde(); beurt = 1; teken(); startKlok(); return; }
    var beste = -1, kies = opties[0];
    opties.forEach(function (z) { var w = flips(bord, z, 2) + Math.random(); if (w > beste) { beste = w; kies = z; } });
    draai(bord, kies, 2); teken();
    if (!heeft(1)) { beurt = 2; setTimeout(comp, 250); return; }
    beurt = 1; startKlok();
  }

  function einde() {
    stopKlok();
    klaar = true;
    var ik = tel(1), hij = tel(2);
    Speelhal.klaar({ score: ik, zetten: zetten, gewonnen: ik > hij, tijdMs: Date.now() - begin,
      detail: ik + " tegen " + hij });
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < bord.length; i++) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje";
      var achter = "#2e8b57";
      if (!bord[i] && beurt === 1 && mag(bord, i, 1)) achter = "#7bc89a";
      knop.style.cssText = "width:62px;height:62px;font-size:2.1rem;line-height:1;border-radius:8px;background:" + achter + ";";
      if (bord[i]) { knop.textContent = "\u25CF"; knop.style.color = bord[i] === 1 ? "#11141c" : "#f4f6ff"; }
      (function (index) { knop.addEventListener("click", function () { klik(index); }); })(i);
      rooster.appendChild(knop);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
