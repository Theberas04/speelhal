// Vossen en ganzen: jaag de ganzen in de val als vos.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 5;
  var D = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
  var vos, ganzen, klaar, begin, beurt, gekozen;

  var kader = document.createElement("div");
  kader.style.cssText = "max-width:400px;width:100%;display:flex;flex-direction:column;gap:.6rem;align-items:center;";
  vlak.appendChild(kader);
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 1fr)";
  rooster.style.width = "100%"; rooster.style.gap = "4px";
  kader.appendChild(rooster);
  var tussen = document.createElement("p");
  tussen.className = "klad"; tussen.style.margin = "0"; tussen.style.minHeight = "1.2em";
  kader.appendChild(tussen);

  function geldig(r, k) { return r >= 0 && k >= 0 && r < N && k < N && (r >= 1 && r <= 3 || k >= 1 && k <= 3); }
  function idx(r, k) { return r * N + k; }
  function rij(i) { return Math.floor(i / N); }
  function kol(i) { return i % N; }
  function gangbaar(i) { return geldig(rij(i), kol(i)); }
  function buur(i, d, stap) { var r = rij(i) + d[0] * stap, k = kol(i) + d[1] * stap; if (!geldig(r, k)) return -1; return idx(r, k); }

  function teken() {
    rooster.innerHTML = "";
    for (var r = 0; r < N; r++) for (var k = 0; k < N; k++) {
      var i = idx(r, k);
      var d = document.createElement("div");
      var g = geldig(r, k);
      d.style.cssText = "aspect-ratio:1;border-radius:6px;display:grid;place-items:center;" +
        "background:" + (g ? "#dbeafe" : "transparent") + ";";
      if (g) {
        if (vos === i) {
          var v = document.createElement("span");
          v.style.cssText = "width:76%;height:76%;border-radius:50%;background:#b45309;border:2px solid " + (gekozen === i ? "#2563eb" : "transparent") + ";";
          d.appendChild(v);
        } else if (ganzen.indexOf(i) >= 0) {
          var gg = document.createElement("span");
          gg.style.cssText = "width:72%;height:72%;border-radius:50%;background:#f8fafc;border:2px solid #94a3b8;";
          d.appendChild(gg);
        }
        (function (index) { d.style.cursor = "pointer"; d.addEventListener("click", function () { klik(index); }); })(i);
      }
      rooster.appendChild(d);
    }
    tussen.textContent = "Jij bent de vos. Ganzen over: " + ganzen.length + (beurt === 0 ? " -- zet de vos" : " -- de ganzen zetten");
  }
  function vosZetten(i) {
    var uit = [];
    D.forEach(function (d) {
      var slag = buur(i, d, 1);
      if (slag < 0) return;
      if (ganzen.indexOf(slag) >= 0) {
        var land = buur(i, d, 2);
        if (land >= 0 && land !== vos && ganzen.indexOf(land) < 0) uit.push({ naar: land, slag: slag });
      } else if (slag !== vos && gangbaar(slag) && ganzen.indexOf(slag) < 0 && slag !== i) {
        uit.push({ naar: slag, slag: -1 });
      }
    });
    return uit;
  }
  function klik(i) {
    if (klaar || beurt !== 0) return;
    if (i === vos) { gekozen = (gekozen === i ? null : i); teken(); return; }
    var opties = vosZetten(vos).filter(function (z) { return z.naar === i; });
    if (opties.length) {
      var z = opties[0];
      vos = z.naar;
      if (z.slag >= 0) ganzen = ganzen.filter(function (g) { return g !== z.slag; });
      gekozen = null;
      if (ganzen.length <= 1) return einde(true);
      if (!vosZetten(vos).length) return einde(false);
      beurt = 1; teken(); setTimeout(ganzenZet, 600);
      return;
    }
    gekozen = null; teken();
  }
  function ganzenZetten() {
    var uit = [];
    ganzen.forEach(function (gi) {
      D.forEach(function (d) {
        var n = buur(gi, d, 1);
        if (n >= 0 && n !== vos && ganzen.indexOf(n) < 0) uit.push({ van: gi, naar: n });
      });
    });
    return uit;
  }
  function ganzenZet() {
    if (klaar) return;
    var alle = ganzenZetten();
    if (!alle.length) { return einde(true); }
    var beste = alle[0], besteMob = 99;
    alle.forEach(function (m) {
      var oud = vos, g = ganzen.slice();
      ganzen = g.filter(function (x) { return x !== m.van; }).concat([m.naar]);
      var mob = vosZetten(vos).length;
      ganzen = g;
      if (mob < besteMob) { besteMob = mob; beste = m; }
    });
    ganzen = ganzen.filter(function (x) { return x !== beste.van; }).concat([beste.naar]);
    if (!vosZetten(vos).length) return einde(false);
    beurt = 0; teken();
  }
  function einde(gewonnen) {
    klaar = true;
    tussen.textContent = gewonnen ? "De ganzen zijn in de val!" : "De vos zit vast.";
    Speelhal.klaar({ score: 4 - ganzen.length, tijdMs: Date.now() - begin, zetten: 0, gewonnen: gewonnen, detail: gewonnen ? "ganzen verslagen" : "vos vastgezet" });
  }
  function nieuw() {
    vos = idx(2, 2);
    ganzen = [idx(1, 1), idx(1, 3), idx(3, 1), idx(3, 3)];
    klaar = false; beurt = 0; gekozen = null; begin = Date.now();
    tussen.textContent = "";
    Speelhal.bezig(0); teken();
  }

  window.spelOpnieuw = nieuw; nieuw();
})();