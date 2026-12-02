// Bordspel: drie op een rij groot -- zet drie op een rij tegen de computer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 5, DOEL = 3;
  var bord, klaar, zetten, begin;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.justifyContent = "center";
  vlak.appendChild(rooster);
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(klad);
  var RICHT = [[1, 0], [0, 1], [1, 1], [1, -1]];

  function wint(v, i) {
    if (!v) return false;
    var x = i % N, y = Math.floor(i / N);
    for (var r = 0; r < 4; r++) {
      var n = 1;
      for (var s = 1; s < DOEL; s++) { var nx = x + RICHT[r][0] * s, ny = y + RICHT[r][1] * s; if (nx < 0 || ny < 0 || nx >= N || ny >= N || bord[ny * N + nx] !== v) break; n++; }
      for (var s = 1; s < DOEL; s++) { var nx = x - RICHT[r][0] * s, ny = y - RICHT[r][1] * s; if (nx < 0 || ny < 0 || nx >= N || ny >= N || bord[ny * N + nx] !== v) break; n++; }
      if (n >= DOEL) return true;
    }
    return false;
  }
  function vrij() { var v = []; for (var i = 0; i < N * N; i++) if (!bord[i]) v.push(i); return v; }
  function tel(i, wie) {
    var x = i % N, y = Math.floor(i / N), totaal = 0;
    for (var r = 0; r < 4; r++) {
      var n = 1;
      for (var s = 1; s < DOEL; s++) { var nx = x + RICHT[r][0] * s, ny = y + RICHT[r][1] * s; if (nx < 0 || ny < 0 || nx >= N || ny >= N || bord[ny * N + nx] !== wie) break; n++; }
      for (var s = 1; s < DOEL; s++) { var nx = x - RICHT[r][0] * s, ny = y - RICHT[r][1] * s; if (nx < 0 || ny < 0 || nx >= N || ny >= N || bord[ny * N + nx] !== wie) break; n++; }
      totaal += n * n;
    }
    return totaal;
  }
  function nieuw() {
    bord = new Array(N * N).fill(0);
    klaar = false; zetten = 0; begin = Date.now();
    klad.textContent = "Jij bent X, de computer is O. Drie op een rij wint.";
    Speelhal.bezig(0);
    teken();
  }
  function zet(i, wie) {
    bord[i] = wie; zetten++;
    Speelhal.bezig(zetten);
    teken();
    if (wint(wie, i)) {
      klaar = true; teken();
      klad.textContent = wie === 1 ? "Drie op een rij! Je wint." : "De computer maakte drie op een rij.";
      Speelhal.klaar({ score: wie === 1 ? 3 : 0, zetten: zetten, tijdMs: Date.now() - begin, gewonnen: wie === 1, detail: wie === 1 ? "jij won" : "de computer won" });
      return true;
    }
    if (!vrij().length) {
      klaar = true; klad.textContent = "Bord vol: gelijkspel.";
      Speelhal.klaar({ score: 0, zetten: zetten, tijdMs: Date.now() - begin, gewonnen: false, detail: "gelijkspel" });
      return true;
    }
    return false;
  }
  function computer() {
    var v = vrij(), i, keuze = -1;
    for (i = 0; i < v.length; i++) { bord[v[i]] = 2; var w2 = wint(2, v[i]); bord[v[i]] = 0; if (w2) { keuze = v[i]; break; } }
    if (keuze < 0) for (i = 0; i < v.length; i++) { bord[v[i]] = 1; var w1 = wint(1, v[i]); bord[v[i]] = 0; if (w1) { keuze = v[i]; break; } }
    if (keuze < 0) { var bs = -1; for (i = 0; i < v.length; i++) { var sc = tel(v[i], 2) * 1.1 + tel(v[i], 1) + (v[i] === Math.floor(N * N / 2) ? 3 : 0); if (sc > bs) { bs = sc; keuze = v[i]; } } }
    zet(keuze, 2);
  }
  function klik(i) { if (klaar || bord[i]) return; if (zet(i, 1)) return; computer(); }
  function teken() {
    rooster.innerHTML = "";
    var M = Math.max(40, Math.min(74, Math.floor((Math.min(window.innerWidth || 360, 520) - 20) / N)));
    rooster.style.gridTemplateColumns = "repeat(" + N + ", " + M + "px)";
    rooster.style.gap = "5px";
    for (var i = 0; i < N * N; i++) {
      var vak = document.createElement("button");
      vak.type = "button"; vak.className = "knopje";
      vak.style.cssText = "width:" + M + "px;height:" + M + "px;font-weight:700;font-size:1.4rem;background:" +
        (bord[i] === 1 ? "#dbeafe" : bord[i] === 2 ? "#fde8e8" : "#eef1f8") + ";";
      vak.textContent = bord[i] === 1 ? "X" : bord[i] === 2 ? "O" : "";
      (function (idx) { vak.addEventListener("click", function () { klik(idx); }); })(i);
      rooster.appendChild(vak);
    }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
