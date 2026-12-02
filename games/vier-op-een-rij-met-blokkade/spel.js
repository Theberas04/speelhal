// Vier op een rij met blokkade: er staat een steen in de weg die je niet mag gebruiken.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 8, K = 4;
  var bord, klaar, beurt, begin, zetten;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 52px)";
  rooster.style.gap = "3px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function laag(kol) { for (var r = N - 1; r >= 0; r--) if (!bord[r * N + kol]) return r * N + kol; return -1; }
  function eenRij(b, p) {
    var richt = [[0, 1], [1, 0], [1, 1], [1, -1]];
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      if (b[r * N + c] !== p) continue;
      for (var k = 0; k < richt.length; k++) {
        var teller = 1;
        for (var s = 1; s < K; s++) {
          var nr = r + richt[k][0] * s, nc = c + richt[k][1] * s;
          if (nr < 0 || nr >= N || nc < 0 || nc >= N || b[nr * N + nc] !== p) break;
          teller++;
        }
        if (teller >= K) return true;
      }
    }
    return false;
  }
  function vol() { return bord.indexOf(0) < 0; }

  function nieuw() {
    bord = new Array(N * N).fill(0);
    bord[(N - 2) * N + Math.floor(N / 2)] = 3;
    klaar = false; beurt = 1; begin = Date.now(); zetten = 0;
    klad.textContent = "Klik in een kolom. De grijze steen blokkeert; vier op een rij wint.";
    Speelhal.bezig(0);
    teken();
  }
  function einde(gewonnen, tekst) {
    klaar = true;
    Speelhal.klaar({ score: gewonnen ? 100 : 0, gewonnen: gewonnen, tijdMs: Date.now() - begin, zetten: zetten, detail: tekst });
  }

  function klik(i) {
    if (klaar || beurt !== 1) return;
    var vak = laag(i % N);
    if (vak < 0) return;
    bord[vak] = 1; zetten++; teken();
    if (eenRij(bord, 1)) return einde(true, "Vier op een rij!");
    if (vol()) return einde(false, "Vol; gelijk spel.");
    beurt = 2; setTimeout(comp, 260);
  }

  function comp() {
    if (klaar || beurt !== 2) return;
    var kol;
    for (kol = 0; kol < N; kol++) { var v = laag(kol); if (v >= 0) { bord[v] = 2; if (eenRij(bord, 2)) { teken(); return einde(false, "De computer maakte vier op een rij."); } bord[v] = 0; } }
    for (kol = 0; kol < N; kol++) { var v2 = laag(kol); if (v2 >= 0) { bord[v2] = 1; if (eenRij(bord, 1)) { bord[v2] = 2; teken(); klaarNa(); return; } bord[v2] = 0; } }
    var keuzes = [];
    for (kol = 0; kol < N; kol++) { var v3 = laag(kol); if (v3 >= 0) keuzes.push({ kol: kol, mid: Math.abs(kol - (N - 1) / 2) }); }
    keuzes.sort(function (a, b) { return a.mid - b.mid + (Math.random() - 0.5) * 0.8; });
    bord[laag(keuzes[0].kol)] = 2; teken();
    klaarNa();
  }
  function klaarNa() {
    if (vol()) return einde(false, "Vol; gelijk spel.");
    beurt = 1;
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < bord.length; i++) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje";
      var achter = bord[i] === 0 ? "#e6e9f2" : bord[i] === 1 ? "#e0393b" : bord[i] === 2 ? "#2563eb" : "#8a93a8";
      knop.style.cssText = "width:52px;height:52px;border-radius:50%;background:" + achter + ";border-color:#c9cdda;";
      (function (index) { knop.addEventListener("click", function () { klik(index); }); })(i);
      rooster.appendChild(knop);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
