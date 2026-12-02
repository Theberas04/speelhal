// Halma met springen: spring over je eigen en andermans stukken naar de overkant.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 8, R = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
  var bord, gekozen, doelen, klaar, begin, zetten;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 54px)";
  rooster.style.gap = "4px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    bord = new Array(N * N).fill(0);
    for (var y = 0; y < N; y++) { bord[y * N + 0] = 1; bord[y * N + 1] = 1; }
    gekozen = -1; doelen = []; klaar = false; begin = Date.now(); zetten = 0;
    klad.textContent = "Schuif of spring. Breng alle stukken naar de rechterkolommen.";
    Speelhal.bezig(0);
    teken();
  }
  function bereik(i) {
    var seen = [], uit = [], q = [i], x, y;
    seen[i] = 1;
    while (q.length) {
      var c = q.shift(); x = c % N; y = Math.floor(c / N);
      R.forEach(function (d) {
        var nx = x + d[0], ny = y + d[1];
        if (nx < 0 || nx >= N || ny < 0 || ny >= N) return;
        var n = ny * N + nx;
        if (bord[n] === 0) { if (!seen[n]) { seen[n] = 1; uit.push(n); q.push(n); } }
        else {
          var jx = x + 2 * d[0], jy = y + 2 * d[1];
          if (jx < 0 || jx >= N || jy < 0 || jy >= N) return;
          var j = jy * N + jx;
          if (bord[j] === 0 && !seen[j]) { seen[j] = 1; uit.push(j); q.push(j); }
        }
      });
    }
    return uit;
  }
  function thuis() {
    for (var y = 0; y < N; y++) for (var x = 0; x < 2; x++) if (bord[y * N + (N - 2 + x)] !== 1) return false;
    return true;
  }
  function klik(i) {
    if (klaar) return;
    if (gekozen >= 0 && doelen.indexOf(i) >= 0) {
      bord[i] = 1; bord[gekozen] = 0; zetten++; gekozen = -1; doelen = [];
      Speelhal.bezig(zetten); teken();
      if (thuis()) {
        klaar = true;
        Speelhal.klaar({ score: zetten, zetten: zetten, gewonnen: true, tijdMs: Date.now() - begin, detail: "Alle stukken over in " + zetten + " zetten." });
      }
      return;
    }
    if (bord[i] === 1) { gekozen = i; doelen = bereik(i); }
    else { gekozen = -1; doelen = []; }
    teken();
  }
  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < bord.length; i++) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje";
      var x = i % N, achter = "#eef1f8";
      if (x >= N - 2) achter = "#d9f2dd";
      if (gekozen === i) achter = "#b8c9f7";
      if (doelen.indexOf(i) >= 0) achter = "#ffe7a3";
      knop.style.cssText = "width:54px;height:54px;border-radius:50%;background:" + achter + ";border-color:#c9cdda;" +
        (bord[i] === 1 ? "box-shadow:inset 0 0 0 14px #2563eb;" : "");
      (function (index) { knop.addEventListener("click", function () { klik(index); }); })(i);
      rooster.appendChild(knop);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
