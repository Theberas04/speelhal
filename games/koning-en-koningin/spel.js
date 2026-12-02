// Koning en koningin: Koning en koningin. Vang de koning van de computer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 6;
  var bord, beurt, klaar, begin, zetten, gekozen = -1, doelen = [];
  var DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(" + N + ",56px);gap:3px;justify-content:center";
  vlak.appendChild(rooster);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  function in_(x, y) { return x >= 0 && x < N && y >= 0 && y < N; }
  // 1 = witte koning, 2 = witte koningin, 3 = zwarte koning, 4 = zwarte koningin
  function kleur(v) { return v === 0 ? 0 : (v <= 2 ? 1 : 2); }
  function isKoning(v) { return v === 1 || v === 3; }
  function zettenVan(b, i, k) {
    var x = i % N, y = Math.floor(i / N), v = b[i], uit = [];
    if (kleur(v) !== k) return uit;
    DIRS.forEach(function (d) {
      if (isKoning(v)) {
        var nx = x + d[0], ny = y + d[1];
        if (in_(nx, ny)) { var t = b[ny * N + nx]; if (t === 0 || kleur(t) !== k) uit.push(ny * N + nx); }
      } else {
        var nx2 = x + d[0], ny2 = y + d[1];
        while (in_(nx2, ny2)) {
          var t2 = b[ny2 * N + nx2];
          if (t2 === 0) uit.push(ny2 * N + nx2);
          else { if (kleur(t2) !== k) uit.push(ny2 * N + nx2); break; }
          nx2 += d[0]; ny2 += d[1];
        }
      }
    });
    return uit;
  }
  function alleZetten(b, k) {
    var uit = [];
    for (var i = 0; i < b.length; i++) zettenVan(b, i, k).forEach(function (n) { uit.push([i, n]); });
    return uit;
  }
  function nieuw() {
    bord = new Array(N * N).fill(0);
    bord[2 * N + 2] = 1; bord[2 * N + 3] = 2; bord[3 * N + 2] = 3; bord[3 * N + 3] = 4;
    beurt = 1; klaar = false; begin = Date.now(); zetten = 0; gekozen = -1; doelen = [];
    klad.textContent = "Tik je witte stuk en dan het vakje waar het heen mag. Vang de zwarte koning.";
    Speelhal.bezig(0); teken();
  }
  function klik(i) {
    if (klaar || beurt !== 1) return;
    if (gekozen >= 0 && doelen.indexOf(i) >= 0) { doeZet(gekozen, i); return; }
    if (kleur(bord[i]) === 1) { gekozen = i; doelen = zettenVan(bord, i, 1); teken(); return; }
    gekozen = -1; doelen = []; teken();
  }
  function doeZet(van, naar) {
    var geslagen = bord[naar];
    bord[naar] = bord[van]; bord[van] = 0; zetten++; gekozen = -1; doelen = [];
    if (geslagen === 3) { teken(); return einde(true); }
    teken();
    beurt = 2; setTimeout(comp, 320);
  }
  function comp() {
    if (klaar || beurt !== 2) return;
    var opties = alleZetten(bord, 2);
    if (!opties.length) return einde(true);
    var wk = bord.indexOf(1), beste = null, bs = -1e9;
    opties.forEach(function (z) {
      var doel = bord[z[1]], s;
      if (doel === 1) s = 1e6;
      else {
        s = (doel === 2 ? 300 : 0) + Math.random() * 4;
        if (wk >= 0) {
          var px = z[1] % N, py = Math.floor(z[1] / N), wx = wk % N, wy = Math.floor(wk / N);
          s -= (Math.abs(px - wx) + Math.abs(py - wy)) * 2;
        }
      }
      if (s > bs) { bs = s; beste = z; }
    });
    var geslagen = bord[beste[1]];
    bord[beste[1]] = bord[beste[0]]; bord[beste[0]] = 0; zetten++;
    teken();
    if (geslagen === 1) return einde(false);
    beurt = 1;
  }
  function einde(gewonnen) {
    klaar = true;
    Speelhal.klaar({ score: gewonnen ? 100 : 0, gewonnen: gewonnen, tijdMs: Date.now() - begin, zetten: zetten,
      detail: gewonnen ? "Je ving de zwarte koning!" : "De zwarte koning ving jou." });
  }
  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < bord.length; i++) {
      var knop = document.createElement("button");
      knop.type = "button"; knop.className = "knopje";
      var bg = "#eef1f9";
      if (doelen.indexOf(i) >= 0) bg = "#c7d9ff";
      if (i === gekozen) bg = "#9db8ff";
      knop.style.cssText = "width:56px;height:56px;font-size:1.6rem;border-radius:10px;background:" + bg + ";";
      knop.textContent = bord[i] === 1 ? "\u2654" : bord[i] === 2 ? "\u2655" : bord[i] === 3 ? "\u265A" : bord[i] === 4 ? "\u265B" : "";
      if (bord[i] > 0 && bord[i] <= 2) knop.style.color = "#2563eb";
      else if (bord[i] > 2) knop.style.color = "#11141c";
      (function (index) { knop.addEventListener("click", function () { klik(index); }); })(i);
      rooster.appendChild(knop);
    }
  }
  window.spelOpnieuw = nieuw; nieuw();
})();