// Bordspel: vijf op een rij -- haal vijf stenen op een rij tegen de computer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 9;
  var bord, klaar, zetten, begin;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 34px)";
  rooster.style.gap = "3px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    bord = new Array(N * N).fill(0);
    klaar = false; zetten = 0; begin = Date.now();
    klad.textContent = "Jij bent X. Tik een leeg vakje; vijf op een rij wint.";
    Speelhal.bezig(0);
    teken();
  }

  var RICHT = [[1, 0], [0, 1], [1, 1], [1, -1]];

  function wint(v, i) {
    if (!v) return false;
    var x = i % N, y = Math.floor(i / N);
    for (var r = 0; r < 4; r++) {
      var n = 1;
      for (var s = 1; s < 5; s++) { var nx = x + RICHT[r][0] * s, ny = y + RICHT[r][1] * s; if (nx < 0 || ny < 0 || nx >= N || ny >= N || bord[ny * N + nx] !== v) break; n++; }
      for (var s = 1; s < 5; s++) { var nx = x - RICHT[r][0] * s, ny = y - RICHT[r][1] * s; if (nx < 0 || ny < 0 || nx >= N || ny >= N || bord[ny * N + nx] !== v) break; n++; }
      if (n >= 5) return true;
    }
    return false;
  }

  function waarde(i, wie) {
    var x = i % N, y = Math.floor(i / N), totaal = 0;
    for (var r = 0; r < 4; r++) {
      var n = 1;
      for (var s = 1; s < 5; s++) { var nx = x + RICHT[r][0] * s, ny = y + RICHT[r][1] * s; if (nx < 0 || ny < 0 || nx >= N || ny >= N || bord[ny * N + nx] !== wie) break; n++; }
      for (var s = 1; s < 5; s++) { var nx = x - RICHT[r][0] * s, ny = y - RICHT[r][1] * s; if (nx < 0 || ny < 0 || nx >= N || ny >= N || bord[ny * N + nx] !== wie) break; n++; }
      totaal += n * n;
    }
    return totaal;
  }

  function klik(i) {
    if (klaar || bord[i]) return;
    plaats(i, 1);
    if (klaar) return;
    var beste = -1, besteScore = -1;
    for (var j = 0; j < N * N; j++) {
      if (bord[j]) continue;
      var sc = waarde(j, 2) * 1.1 + waarde(j, 1);
      if (sc > besteScore) { besteScore = sc; beste = j; }
    }
    plaats(beste, 2);
  }

  function plaats(i, wie) {
    bord[i] = wie; zetten++;
    Speelhal.bezig(zetten);
    teken();
    if (wint(wie, i)) {
      klaar = true; teken();
      klad.textContent = wie === 1 ? "Vijf op een rij! Je wint." : "De computer maakte vijf op een rij.";
      Speelhal.klaar({ score: wie === 1 ? 5 : 0, zetten: zetten, tijdMs: Date.now() - begin, gewonnen: wie === 1,
        detail: wie === 1 ? "jij maakte vijf op een rij" : "de computer won" });
      return;
    }
    if (zetten >= N * N) {
      klaar = true; klad.textContent = "Het bord is vol: gelijkspel.";
      Speelhal.klaar({ score: 0, zetten: zetten, tijdMs: Date.now() - begin, gewonnen: false, detail: "gelijkspel" });
    }
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      var vak = document.createElement("button");
      vak.type = "button";
      vak.className = "knopje";
      vak.style.cssText = "width:34px;height:34px;font-weight:700;font-size:1rem;background:" +
        (bord[i] === 1 ? "#dbeafe" : bord[i] === 2 ? "#fde8e8" : "#eef1f8") + ";";
      vak.textContent = bord[i] === 1 ? "X" : bord[i] === 2 ? "O" : "";
      (function (idx) { vak.addEventListener("click", function () { klik(idx); }); })(i);
      rooster.appendChild(vak);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
