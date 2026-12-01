
// Monte Carlo-patience: klik paren van dezelfde waarde weg die naast elkaar liggen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 5, TOT = N * N;
  var WAARDE = ["", "aas", "2", "3", "4", "5", "6", "7", "8", "9", "10", "boer", "vrouw", "heer"];
  var bord, eerste, weg, klaarVlag;
  var klad = document.createElement("p"); klad.className = "klad";
  var veld = document.createElement("div");
  veld.className = "grid";
  veld.style.gridTemplateColumns = "repeat(" + N + ", 62px)";
  veld.style.gap = "6px";
  vlak.appendChild(klad); vlak.appendChild(veld);

  function buur(a, b) {
    var ax = a % N, ay = Math.floor(a / N), bx = b % N, by = Math.floor(b / N);
    return Math.max(Math.abs(ax - bx), Math.abs(ay - by)) === 1;
  }

  function nieuw() {
    var dek = [];
    for (var k = 0; k < 4; k++) for (var w = 1; w <= 13; w++) dek.push({ k: k, w: w });
    for (var i = dek.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = dek[i]; dek[i] = dek[j]; dek[j] = t; }
    bord = new Array(TOT).fill(null);
    for (var n = 0; n < TOT; n++) bord[n] = dek[n];
    eerste = -1; weg = 0; klaarVlag = false;
    Speelhal.bezig(0);
    teken();
  }

  function compact() {
    for (var y = 0; y < N; y++) {
      var rij = [];
      for (var x = 0; x < N; x++) if (bord[y * N + x]) rij.push(bord[y * N + x]);
      for (var x2 = 0; x2 < N; x2++) bord[y * N + x2] = x2 < rij.length ? rij[x2] : null;
    }
    for (var x3 = 0; x3 < N; x3++) {
      var kol = [];
      for (var y2 = 0; y2 < N; y2++) if (bord[y2 * N + x3]) kol.push(bord[y2 * N + x3]);
      for (var y3 = 0; y3 < N; y3++) bord[y3 * N + x3] = y3 < kol.length ? kol[y3] : null;
    }
  }

  function heeftZet() {
    for (var a = 0; a < TOT; a++) if (bord[a]) for (var b = a + 1; b < TOT; b++) {
      if (bord[b] && bord[a].w === bord[b].w && buur(a, b)) return true;
    }
    return false;
  }

  function rest() { var r = 0; for (var i = 0; i < TOT; i++) if (bord[i]) r++; return r; }

  function klik(i) {
    if (klaarVlag || !bord[i]) return;
    if (eerste < 0) { eerste = i; teken(); return; }
    if (eerste === i) { eerste = -1; teken(); return; }
    if (bord[eerste].w === bord[i].w && buur(eerste, i)) {
      bord[eerste] = null; bord[i] = null;
      weg++; eerste = -1;
      compact();
      Speelhal.bezig(weg); teken();
      if (rest() === 0) { klaarVlag = true; Speelhal.klaar({ score: weg, zetten: weg, gewonnen: true, detail: "bord leeg" }); }
      else if (!heeftZet()) { klaarVlag = true; Speelhal.klaar({ score: weg, zetten: weg, gewonnen: false, detail: "geen zetten meer" }); }
      return;
    }
    eerste = i; teken();
  }

  function teken() {
    veld.innerHTML = "";
    for (var i = 0; i < TOT; i++) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "width:62px;height:56px;border-radius:8px;" +
        (i === eerste ? "background:#2563eb;color:#fff;" : "background:#fff;");
      b.textContent = bord[i] ? WAARDE[bord[i].w] : "";
      (function (ii) { b.addEventListener("click", function () { klik(ii); }); })(i);
      veld.appendChild(b);
    }
    klad.textContent = "Klik twee kaarten met dezelfde waarde die naast elkaar liggen (ook schuin). Paren: " + weg;
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
