// Lichten uit: elk klikje klapt het vakje en zijn vier buren om.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 5, bord, zetten, klaar;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 62px)";
  rooster.style.gap = "6px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Alles uit is gewonnen. Elke klik telt.";
  vlak.appendChild(klad);

  function nieuw() {
    do {
      bord = [];
      for (var i = 0; i < N * N; i++) bord.push(Math.random() < 0.45 ? 1 : 0);
      zetten = 0;
    } while (allesUit() || !oplosbaar());
    klaar = false;
    Speelhal.bezig(0);
    teken();
  }

  function allesUit() { return bord.every(function (b) { return !b; }); }

  // Oplosbaar als je de lichten met klikken uit kunt krijgen: probeer alle rijen
  // na de eerste (2^N = 32 mogelijkheden) en kijk of er één alles uit krijgt.
  function oplosbaar() {
    for (var eerste = 0; eerste < (1 << N); eerste++) {
      var proef = bord.slice();
      var klap = function (i) {
        var x = i % N, y = Math.floor(i / N);
        [[x, y], [x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]].forEach(function (p) {
          if (p[0] >= 0 && p[1] >= 0 && p[0] < N && p[1] < N) proef[p[1] * N + p[0]] ^= 1;
        });
      };
      for (var x = 0; x < N; x++) if (eerste & (1 << x)) klap(x);
      for (var y = 1; y < N; y++) for (var yy = 0; yy < N; yy++) if (proef[(y - 1) * N + yy]) klap(y * N + yy);
      if (proef.every(function (b) { return !b; })) return true;
    }
    return false;
  }

  function klik(i) {
    if (klaar) return;
    var x = i % N, y = Math.floor(i / N);
    [[x, y], [x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]].forEach(function (p) {
      if (p[0] >= 0 && p[1] >= 0 && p[0] < N && p[1] < N) bord[p[1] * N + p[0]] ^= 1;
    });
    zetten++;
    Speelhal.bezig(zetten);
    teken();
    if (allesUit()) {
      klaar = true;
      Speelhal.klaar({ score: Math.max(1, 60 - zetten), zetten: zetten, gewonnen: true, detail: zetten + " klikken" });
    }
  }

  function teken() {
    rooster.innerHTML = "";
    bord.forEach(function (aan, i) {
      var vak = document.createElement("button");
      vak.type = "button";
      vak.className = "knopje";
      vak.style.cssText = "width:62px;height:62px;border-radius:12px;font-size:1.4rem;border-color:" +
        (aan ? "#f7c948" : "#e6e8f0") + ";background:" + (aan ? "#ffe89a" : "#fff");
      vak.textContent = aan ? "\U0001F4A1" : "";
      (function (index) { vak.addEventListener("click", function () { klik(index); }); })(i);
      rooster.appendChild(vak);
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
