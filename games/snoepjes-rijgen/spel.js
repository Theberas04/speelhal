// Snoepjes rijgen: wissel snoepjes en maak rijen van drie.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 8;
  var KLEUREN = ["#e23b3b", "#f4a51c", "#4caf50", "#2f6ed4", "#8e44ad", "#e91e63"];
  var bord, gekozen, score, zetten, klaar, bezig;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 46px)";
  rooster.style.gap = "4px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik twee snoepjes naast elkaar aan om te wisselen. Maak rijen van drie.";
  vlak.appendChild(klad);

  function nieuw() {
    bord = [];
    for (var i = 0; i < N * N; i++) bord.push(Math.floor(Math.random() * KLEUREN.length));
    gekozen = null; score = 0; zetten = 25; klaar = false; bezig = false;
    Speelhal.bezig(0);
    teken();
  }
  function aangrenzend(a, b) {
    var ra = Math.floor(a / N), ca = a % N, rb = Math.floor(b / N), cb = b % N;
    return (ra === rb && Math.abs(ca - cb) === 1) || (ca === cb && Math.abs(ra - rb) === 1);
  }
  function matches() {
    var uit = {};
    for (var r = 0; r < N; r++) {
      var tel = 1;
      for (var c = 1; c <= N; c++) {
        if (c < N && bord[r * N + c] === bord[r * N + c - 1] && bord[r * N + c] >= 0) tel++;
        else { if (tel >= 3) for (var k = c - tel; k < c; k++) uit[r * N + k] = true; tel = 1; }
      }
    }
    for (var c2 = 0; c2 < N; c2++) {
      var t = 1;
      for (var r2 = 1; r2 <= N; r2++) {
        if (r2 < N && bord[r2 * N + c2] === bord[(r2 - 1) * N + c2] && bord[r2 * N + c2] >= 0) t++;
        else { if (t >= 3) for (var k2 = r2 - t; k2 < r2; k2++) uit[k2 * N + c2] = true; t = 1; }
      }
    }
    return Object.keys(uit).map(Number);
  }
  function zwaartekracht() {
    for (var c = 0; c < N; c++) {
      var kolom = [];
      for (var r = N - 1; r >= 0; r--) if (bord[r * N + c] >= 0) kolom.push(bord[r * N + c]);
      for (var r2 = N - 1; r2 >= 0; r2--) bord[r2 * N + c] = kolom[N - 1 - r2] !== undefined ? kolom[N - 1 - r2] : Math.floor(Math.random() * KLEUREN.length);
    }
  }
  function ruimen() {
    var stappen = 0;
    while (stappen++ < 40) {
      var m = matches();
      if (!m.length) break;
      m.forEach(function (i) { bord[i] = -1; });
      score += m.length * 10;
      zwaartekracht();
    }
    Speelhal.bezig(score);
  }
  function klik(i) {
    if (klaar || bezig) return;
    if (gekozen === null) { gekozen = i; teken(); return; }
    if (gekozen === i) { gekozen = null; teken(); return; }
    if (aangrenzend(gekozen, i)) {
      var a = gekozen; gekozen = null;
      var t = bord[a]; bord[a] = bord[i]; bord[i] = t;
      ruimen();
      if (!matches().length && score === 0) { /* laat staan */ }
      zetten--;
      if (zetten <= 0) { klaar = true; teken(); return Speelhal.klaar({ score: score, gewonnen: score >= 500, detail: score + " punten" }); }
    } else gekozen = i;
    teken();
  }
  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      (function (index) {
        var vak = document.createElement("button");
        vak.type = "button"; vak.className = "knopje";
        vak.style.width = "46px"; vak.style.height = "46px";
        vak.style.background = bord[index] >= 0 ? KLEUREN[bord[index]] : "#fff";
        vak.style.border = index === gekozen ? "3px solid #111" : "1px solid #e6e8f0";
        vak.addEventListener("click", function () { klik(index); });
        rooster.appendChild(vak);
      })(i);
    }
    klad.textContent = "Score " + score + "   Zetten over: " + zetten;
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
