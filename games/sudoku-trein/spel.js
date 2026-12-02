// Sudoku-trein: 4 bij 4, elke wagon een eigen cijfer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 4, oplossing, bord, begin, klaarVlag;
  var rooster = document.createElement("div");
  rooster.style.cssText = "display:grid;grid-template-columns:repeat(4,64px);gap:3px;margin:0 auto;width:max-content;" +
    "background:#1b1f2a;padding:3px;border-radius:8px;";
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(rooster); vlak.appendChild(klad);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function maakOplossing() {
    var b = [[1, 2, 3, 4], [3, 4, 1, 2], [2, 1, 4, 3], [4, 3, 2, 1]];
    var perm = schud([1, 2, 3, 4]);
    var i, j;
    var s = [];
    for (i = 0; i < N; i++) { var r = []; for (j = 0; j < N; j++) r.push(perm[b[i][j] - 1]); s.push(r); }
    if (Math.random() < 0.5) { var t1 = s[0]; s[0] = s[1]; s[1] = t1; var t2 = s[2]; s[2] = s[3]; s[3] = t2; }
    if (Math.random() < 0.5) { for (i = 0; i < N; i++) { var a1 = s[i][0]; s[i][0] = s[i][1]; s[i][1] = a1; var a2 = s[i][2]; s[i][2] = s[i][3]; s[i][3] = a2; } }
    return s;
  }

  function nieuw() {
    oplossing = maakOplossing();
    bord = [];
    for (var i = 0; i < N; i++) { bord.push([]); for (var j = 0; j < N; j++) bord[i].push(0); }
    var leeg = 0, veilig = 0;
    while (leeg < 8 && veilig < 200) { veilig++; var i2 = Math.floor(Math.random() * N), j2 = Math.floor(Math.random() * N); if (!bord[i2][j2]) { bord[i2][j2] = oplossing[i2][j2]; leeg++; } }
    begin = Date.now(); klaarVlag = false;
    Speelhal.bezig(0);
    teken();
  }

  function klik(i, j) {
    if (klaarVlag) return;
    if (bord[i][j] === oplossing[i][j] && bord[i][j] !== 0) return;
    bord[i][j] = (bord[i][j] + 1) % (N + 1);
    Speelhal.bezig(aantalGevuld());
    teken();
    if (isGeldig()) {
      klaarVlag = true;
      Speelhal.klaar({ score: 0, tijdMs: Date.now() - begin, gewonnen: true, detail: "sudoku-trein opgelost" });
    }
  }

  function aantalGevuld() { var c = 0; for (var i = 0; i < N; i++) for (var j = 0; j < N; j++) if (bord[i][j]) c++; return c; }

  function isGeldig() {
    for (var i = 0; i < N; i++) for (var j = 0; j < N; j++) if (!bord[i][j]) return false;
    for (var r = 0; r < N; r++) { var gezien = []; for (var j2 = 0; j2 < N; j2++) { if (gezien[bord[r][j2]]) return false; gezien[bord[r][j2]] = true; } }
    for (var c = 0; c < N; c++) { var g2 = []; for (var i2 = 0; i2 < N; i2++) { if (g2[bord[i2][c]]) return false; g2[bord[i2][c]] = true; } }
    for (var bi = 0; bi < N; bi += 2) for (var bj = 0; bj < N; bj += 2) {
      var vak = [];
      for (var di = 0; di < 2; di++) for (var dj = 0; dj < 2; dj++) { if (vak[bord[bi + di][bj + dj]]) return false; vak[bord[bi + di][bj + dj]] = true; }
    }
    return true;
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < N; i++) for (var j = 0; j < N; j++) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:64px;height:64px;font-size:1.6rem;font-weight:700;border-radius:4px;background:#fff;" +
        "color:" + (bord[i][j] === oplossing[i][j] && bord[i][j] ? "#2563eb" : "#1b1f2a") + ";";
      b.textContent = bord[i][j] || "";
      (function (ii, jj) { b.addEventListener("click", function () { klik(ii, jj); }); })(i, j);
      rooster.appendChild(b);
    }
    klad.textContent = "Klik een vakje om het cijfer te wisselen. Elk cijfer 1 tot 4 precies één keer per wagon, spoor en blok.";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
