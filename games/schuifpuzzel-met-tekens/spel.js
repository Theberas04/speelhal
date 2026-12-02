// Schuifpuzzel met tekens: cijfers en letters in één rij op volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 4;
  var REUKS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F"];
  var tegels, zetten, klaar;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 72px)";
  rooster.style.gap = "5px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Zet de reeks 1-9 en A-F op volgorde. Klik een tegel naast het lege vakje.";
  vlak.appendChild(klad);

  function nieuw() {
    tegels = REUKS.slice();
    tegels.push("");
    var leeg = N * N - 1;
    for (var ronde = 0; ronde < 500; ronde++) {
      var buren = [];
      var lx = leeg % N, ly = Math.floor(leeg / N);
      if (lx > 0) buren.push(leeg - 1);
      if (lx < N - 1) buren.push(leeg + 1);
      if (ly > 0) buren.push(leeg - N);
      if (ly < N - 1) buren.push(leeg + N);
      var keuze = buren[Math.floor(Math.random() * buren.length)];
      tegels[leeg] = tegels[keuze];
      tegels[keuze] = "";
      leeg = keuze;
    }
    if (opgelost()) return nieuw();
    zetten = 0; klaar = false;
    Speelhal.bezig(0);
    teken();
  }
  function opgelost() {
    for (var i = 0; i < N * N - 1; i++) if (tegels[i] !== REUKS[i]) return false;
    return true;
  }
  function schuif(i) {
    if (klaar) return;
    var leeg = tegels.indexOf("");
    var dx = Math.abs((i % N) - (leeg % N)), dy = Math.abs(Math.floor(i / N) - Math.floor(leeg / N));
    if (dx + dy !== 1) return;
    tegels[leeg] = tegels[i];
    tegels[i] = "";
    zetten++;
    Speelhal.bezig(zetten);
    teken();
    if (opgelost()) {
      klaar = true;
      Speelhal.klaar({ score: Math.max(1, 300 - zetten), zetten: zetten, gewonnen: true, detail: zetten + " zetten" });
    }
  }
  function teken() {
    rooster.innerHTML = "";
    tegels.forEach(function (waarde, i) {
      var vak = document.createElement("button");
      vak.type = "button";
      vak.className = "knopje";
      vak.style.cssText = "width:72px;height:72px;border-radius:12px;font-size:1.5rem;font-weight:700;" +
        "background:" + (waarde ? "#e8efff" : "#f7f8fc") + ";color:#1b1f2a;border-color:" + (waarde ? "#c7d7ff" : "#e6e8f0");
      vak.textContent = waarde;
      (function (index) { vak.addEventListener("click", function () { schuif(index); }); })(i);
      rooster.appendChild(vak);
    });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();