// De vijftienpuzzel: schuif de tegels op hun plek.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 4, tegels, zetten, klaar;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 78px)";
  rooster.style.gap = "5px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Klik een tegel naast het lege vakje.";
  vlak.appendChild(klad);

  function nieuw() {
    tegels = [];
    for (var i = 1; i < N * N; i++) tegels.push(i);
    tegels.push(0);
    // schudden door alleen geldige zetten te doen: dan is het altijd oplosbaar
    var leeg = N * N - 1;
    for (var ronde = 0; ronde < 400; ronde++) {
      var buren = [];
      var lx = leeg % N, ly = Math.floor(leeg / N);
      if (lx > 0) buren.push(leeg - 1);
      if (lx < N - 1) buren.push(leeg + 1);
      if (ly > 0) buren.push(leeg - N);
      if (ly < N - 1) buren.push(leeg + N);
      var keuze = buren[Math.floor(Math.random() * buren.length)];
      tegels[leeg] = tegels[keuze];
      tegels[keuze] = 0;
      leeg = keuze;
    }
    if (opgelost()) return nieuw();
    zetten = 0; klaar = false;
    Speelhal.bezig(0);
    teken();
  }

  function opgelost() {
    for (var i = 0; i < N * N - 1; i++) if (tegels[i] !== i + 1) return false;
    return true;
  }

  function schuif(i) {
    if (klaar) return;
    var leeg = tegels.indexOf(0);
    var dx = Math.abs((i % N) - (leeg % N)), dy = Math.abs(Math.floor(i / N) - Math.floor(leeg / N));
    if (dx + dy !== 1) return;
    tegels[leeg] = tegels[i];
    tegels[i] = 0;
    zetten++;
    Speelhal.bezig(zetten);
    teken();
    if (opgelost()) {
      klaar = true;
      Speelhal.klaar({ score: Math.max(1, 200 - zetten), zetten: zetten, gewonnen: true, detail: zetten + " zetten" });
    }
  }

  function teken() {
    rooster.innerHTML = "";
    tegels.forEach(function (waarde, i) {
      var vak = document.createElement("button");
      vak.type = "button";
      vak.className = "knopje";
      vak.style.cssText = "width:78px;height:78px;border-radius:12px;font-size:1.6rem;font-weight:700;" +
        "background:" + (waarde ? "#e8efff" : "#f7f8fc") + ";color:#1b1f2a;border-color:" + (waarde ? "#c7d7ff" : "#e6e8f0");
      vak.textContent = waarde || "";
      (function (index) { vak.addEventListener("click", function () { schuif(index); }); })(i);
      rooster.appendChild(vak);
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
