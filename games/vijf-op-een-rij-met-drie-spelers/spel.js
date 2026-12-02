// Vijf op een rij met drie spelers: met zijn drieën op één bord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 11, K = 5;
  var bord, klaar, beurt, begin, zetten;
  var DIRS = [[0, 1], [1, 0], [1, 1], [1, -1]];
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 40px)";
  rooster.style.gap = "1px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function in_(a, b) { return a >= 0 && a < N && b >= 0 && b < N; }
  function eenRij(b, p, i) {
    var x = i % N, y = Math.floor(i / N);
    for (var k = 0; k < DIRS.length; k++) {
      var n = 1, s;
      for (s = 1; s < K; s++) { var nx = x + DIRS[k][0] * s, ny = y + DIRS[k][1] * s; if (!in_(nx, ny) || b[ny * N + nx] !== p) break; n++; }
      for (s = 1; s < K; s++) { var mx = x - DIRS[k][0] * s, my = y - DIRS[k][1] * s; if (!in_(mx, my) || b[my * N + mx] !== p) break; n++; }
      if (n >= K) return true;
    }
    return false;
  }
  function score(b, i, p) {
    var x = i % N, y = Math.floor(i / N), s = 0;
    for (var k = 0; k < DIRS.length; k++) {
      var n = 1, a, bx;
      for (a = 1; a < K; a++) { var nx = x + DIRS[k][0] * a, ny = y + DIRS[k][1] * a; if (!in_(nx, ny) || b[ny * N + nx] !== p) break; n++; }
      for (bx = 1; bx < K; bx++) { var mx = x - DIRS[k][0] * bx, my = y - DIRS[k][1] * bx; if (!in_(mx, my) || b[my * N + mx] !== p) break; n++; }
      if (n >= K) s += 10000; else if (n === 4) s += 300; else if (n === 3) s += 40; else if (n === 2) s += 4;
    }
    return s;
  }

  function nieuw() {
    bord = new Array(N * N).fill(0);
    klaar = false; beurt = 1; begin = Date.now(); zetten = 0;
    klad.textContent = "Met zijn drieën: jij bent zwart (1); rood (2) en wit (3) doen mee. Vijf op een rij wint.";
    Speelhal.bezig(0);
    teken();
  }
  function einde(gewonnen, tekst) {
    klaar = true;
    Speelhal.klaar({ score: gewonnen ? 100 : 0, gewonnen: gewonnen, tijdMs: Date.now() - begin, zetten: zetten, detail: tekst });
  }

  function klik(i) {
    if (klaar || beurt !== 1 || bord[i]) return;
    bord[i] = 1; zetten++; teken();
    if (eenRij(bord, 1, i)) return einde(true, "Jij had vijf op een rij!");
    if (bord.indexOf(0) < 0) return einde(false, "Vol; gelijk spel.");
    beurt = 2; setTimeout(function () { ai(2); }, 240);
  }

  function ai(p) {
    if (klaar || beurt !== p) return;
    var beste = -1, kies = -1, i;
    for (i = 0; i < bord.length; i++) {
      if (bord[i]) continue;
      var dichtbij = DIRS.some(function (d) {
        for (var s = -2; s <= 2; s++) { var nx = i % N + d[0] * s, ny = Math.floor(i / N) + d[1] * s; if (in_(nx, ny) && bord[ny * N + nx]) return true; }
        return false;
      });
      if (!dichtbij) continue;
      var w = score(bord, i, p) * 1.1 + score(bord, i, 1) * 0.9 + Math.random();
      if (w > beste) { beste = w; kies = i; }
    }
    if (kies < 0) kies = bord.indexOf(0);
    if (kies < 0) return einde(false, "Vol; gelijk spel.");
    bord[kies] = p; teken();
    if (eenRij(bord, p, kies)) return einde(false, "Speler " + p + " had vijf op een rij.");
    if (bord.indexOf(0) < 0) return einde(false, "Vol; gelijk spel.");
    beurt = p === 3 ? 1 : p + 1;
    if (beurt !== 1) setTimeout(function () { ai(beurt); }, 240);
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < bord.length; i++) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje";
      var achter = bord[i] === 0 ? "#e8c48a" : bord[i] === 1 ? "#1b1f2a" : bord[i] === 2 ? "#c0272d" : "#f4f4f4";
      knop.style.cssText = "width:40px;height:40px;border-radius:50%;background:" + achter + ";border-color:#c8a06a;padding:0;";
      (function (index) { knop.addEventListener("click", function () { klik(index); }); })(i);
      rooster.appendChild(knop);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
