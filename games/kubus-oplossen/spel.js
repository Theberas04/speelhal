// Kubus oplossen: draai de kubus tot elke kant één kleur heeft.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 3, KLEUREN = ["#e8e8ee", "#e2504a", "#2fa05a", "#2f6ee0", "#e0c23b", "#f08a3a"];
  var ZETTEN = ["Boven", "Rechts", "Voor", "Onder", "Links", "Achter"];
  var TEGEN = { 0: 3, 3: 0, 1: 4, 4: 1, 2: 5, 5: 2 };
  var stickers, zetten, klaar;
  var sch = document.createElement("div");
  sch.style.cssText = "display:flex;flex-direction:column;gap:14px;align-items:center";
  vlak.appendChild(sch);
  var net = document.createElement("div");
  net.style.cssText = "display:grid;grid-template-columns:repeat(4,auto);grid-template-rows:repeat(3,auto);gap:6px";
  var knoppen = document.createElement("div");
  knoppen.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;justify-content:center";
  var meld = document.createElement("p"); meld.className = "klad";
  sch.appendChild(net); sch.appendChild(knoppen); sch.appendChild(meld);

  function bouwZet(f) {
    var perm = [], totaal = N * 6, i;
    for (i = 0; i < totaal; i++) perm.push(i);
    var fc = []; for (i = 0; i < N; i++) fc.push(f * N + i);
    for (i = 0; i < fc.length; i++) perm[fc[i]] = fc[(i + 1) % fc.length];
    var buren = [];
    for (var g = 0; g < 6; g++) if (g !== f && g !== TEGEN[f]) buren.push(g);
    [0, 1].forEach(function (k) {
      var cyc = buren.map(function (g2) { return g2 * N + k; });
      for (var j = 0; j < cyc.length; j++) perm[cyc[j]] = cyc[(j + 1) % cyc.length];
    });
    return perm;
  }
  function pas(perm) {
    var nieuw = [];
    for (var i = 0; i < stickers.length; i++) nieuw.push(stickers[perm[i]]);
    stickers = nieuw;
  }
  function opgelost() {
    for (var f = 0; f < 6; f++) {
      var k0 = stickers[f * N];
      for (var i = 1; i < N; i++) if (stickers[f * N + i] !== k0) return false;
    }
    return true;
  }
  function nieuw() {
    stickers = [];
    for (var f = 0; f < 6; f++) for (var i = 0; i < N; i++) stickers.push(f);
    var poging = 0;
    do {
      for (var m = 0; m < 10 + N * 4; m++) pas(bouwZet(Math.floor(Math.random() * 6)));
      poging++;
    } while (opgelost() && poging < 30);
    zetten = 0; klaar = false;
    meld.textContent = "Draai elke kant naar één kleur.";
    Speelhal.bezig(0); teken();
  }
  function draai(f) {
    if (klaar) return;
    pas(bouwZet(f)); zetten++; Speelhal.bezig(zetten); teken();
    if (opgelost()) {
      klaar = true; meld.textContent = "Alle kanten zijn één kleur! (" + zetten + " draaien)";
      Speelhal.klaar({ score: 0, zetten: zetten, gewonnen: true, detail: zetten + " draaien" });
    }
  }
  function teken() {
    net.innerHTML = "";
    var posities = [[1, 0, 0], [0, 1, 4], [1, 1, 2], [2, 1, 1], [3, 1, 5], [1, 2, 3]];
    posities.forEach(function (p) {
      var vak = document.createElement("div");
      vak.style.cssText = "grid-column:" + (p[0] + 1) + ";grid-row:" + (p[1] + 1);
      var vlakje = document.createElement("div"); vlakje.className = "grid";
      vlakje.style.gridTemplateColumns = "repeat(" + N + ", 28px)"; vlakje.style.gap = "2px";
      for (var i = 0; i < N * N; i++) {
        var s = document.createElement("div");
        s.style.cssText = "width:28px;height:28px;border-radius:4px;background:" + KLEUREN[stickers[p[2] * N + i]];
        vlakje.appendChild(s);
      }
      vak.appendChild(vlakje); net.appendChild(vak);
    });
    knoppen.innerHTML = "";
    ZETTEN.forEach(function (naam, f) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein"; b.textContent = naam;
      b.addEventListener("click", function () { draai(f); });
      knoppen.appendChild(b);
    });
  }
  window.spelOpnieuw = nieuw; nieuw();
})();
