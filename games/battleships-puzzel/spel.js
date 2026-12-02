// Battleships: vind de vloot met alleen de randgetallen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 8;
  var VLoot = [3, 3, 2, 2, 2, 1, 1];
  var schip, gemarkeerd, klaar;
  var grid = document.createElement("div");
  grid.className = "grid";
  grid.style.gridTemplateColumns = "repeat(" + (N + 1) + ", 40px)";
  grid.style.gap = "3px";
  grid.style.justifyContent = "center";
  vlak.appendChild(grid);
  var klad = document.createElement("p");
  klad.className = "klein";
  klad.textContent = "Tik een vak om een scheepsdeel te markeren. De randgetallen tellen de scheepsdelen per rij en kolom.";
  vlak.appendChild(klad);

  function plaatsVloot() {
    schip = new Array(N * N).fill(false);
    VLoot.forEach(function (lengte) {
      for (var poging = 0; poging < 200; poging++) {
        var horiz = Math.random() < 0.5;
        var x = Math.floor(Math.random() * N), y = Math.floor(Math.random() * N);
        if (horiz) x = Math.floor(Math.random() * (N - lengte + 1));
        else y = Math.floor(Math.random() * (N - lengte + 1));
        var kan = true;
        for (var k = 0; k < lengte; k++) {
          var cx = horiz ? x + k : x, cy = horiz ? y : y + k;
          if (schip[cy * N + cx]) { kan = false; break; }
        }
        if (!kan) continue;
        for (var m = 0; m < lengte; m++) {
          var ex = horiz ? x + m : x, ey = horiz ? y : y + m;
          schip[ey * N + ex] = true;
        }
        break;
      }
    });
  }

  function rijSom(r) { var s = 0; for (var c = 0; c < N; c++) if (schip[r * N + c]) s++; return s; }
  function kolSom(c) { var s = 0; for (var r = 0; r < N; r++) if (schip[r * N + c]) s++; return s; }

  function nieuw() { plaatsVloot(); gemarkeerd = new Array(N * N).fill(false); klaar = false; Speelhal.bezig(0); teken(); }

  function teken() {
    grid.innerHTML = "";
    grid.appendChild(vak("", true));
    for (var c = 0; c < N; c++) grid.appendChild(vak(kolSom(c), true));
    for (var r = 0; r < N; r++) {
      grid.appendChild(vak(rijSom(r), true));
      for (var c2 = 0; c2 < N; c2++) {
        var i = r * N + c2;
        var b = document.createElement("button");
        b.type = "button"; b.className = "knopje";
        b.style.cssText = "width:40px;height:40px;padding:0;font-size:1rem;border-radius:6px;" +
          "background:" + (gemarkeerd[i] ? "#2563eb" : "#fff") + ";color:" + (gemarkeerd[i] ? "#fff" : "#111") + ";";
        b.textContent = gemarkeerd[i] ? "X" : "";
        (function (idx) { b.addEventListener("click", function () { tik(idx); }); })(i);
        grid.appendChild(b);
      }
    }
  }
  function vak(t, isClue) {
    var d = document.createElement("div");
    d.style.cssText = "width:40px;height:40px;display:grid;place-items:center;font-weight:700;color:#888;font-size:0.9rem;";
    d.textContent = t;
    return d;
  }

  function tik(i) {
    if (klaar) return;
    gemarkeerd[i] = !gemarkeerd[i];
    Speelhal.bezig(gemarkeerd.filter(Boolean).length);
    teken();
    var totaal = VLoot.reduce(function (a, b) { return a + b; }, 0);
    if (gemarkeerd.filter(Boolean).length === totaal) {
      if (gemarkeerd.every(function (g, j) { return g === schip[j]; })) { klaar = true; Speelhal.klaar({ score: 1000, gewonnen: true, detail: "de vloot is gevonden" }); }
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
