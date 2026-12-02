// Hex-bord groot: verbind je twee randen over het hexraster.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 9, IK = 1, COMP = 2;
  var BUUR = [[0,-1],[0,1],[-1,0],[-1,1],[1,-1],[1,0]];
  var bord, klaar, begin, beurt;

  var kader = document.createElement("div");
  kader.style.cssText = "width:100%;display:flex;flex-direction:column;gap:.6rem;align-items:center;overflow:auto;";
  vlak.appendChild(kader);
  var bordvak = document.createElement("div");
  bordvak.style.cssText = "display:flex;flex-direction:column;";
  kader.appendChild(bordvak);
  var tussen = document.createElement("p");
  tussen.className = "klad"; tussen.style.margin = "0"; tussen.style.minHeight = "1.2em";
  kader.appendChild(tussen);

  function idx(r,k){ return r * N + k; }
  function rij(i){ return Math.floor(i / N); }
  function kol(i){ return i % N; }
  function buren(i) {
    var r = rij(i), k = kol(i), uit = [];
    BUUR.forEach(function (d) { var nr = r + d[0], nk = k + d[1]; if (nr >= 0 && nk >= 0 && nr < N && nk < N) uit.push(idx(nr, nk)); });
    return uit;
  }
  function verbindt(wie) {
    var gezien = {}, start = [];
    for (var r = 0; r < N; r++) for (var k = 0; k < N; k++) {
      var i = idx(r, k);
      if (bord[i] !== wie) continue;
      if ((wie === IK && r === 0) || (wie === COMP && k === 0)) { start.push(i); gezien[i] = true; }
    }
    var wacht = start.slice();
    while (wacht.length) {
      var i = wacht.shift();
      var r = rij(i), k = kol(i);
      if ((wie === IK && r === N - 1) || (wie === COMP && k === N - 1)) return true;
      buren(i).forEach(function (b) { if (!gezien[b] && bord[b] === wie) { gezien[b] = true; wacht.push(b); } });
    }
    return false;
  }
  function teken() {
    bordvak.innerHTML = "";
    for (var r = 0; r < N; r++) {
      var rijvak = document.createElement("div");
      rijvak.style.cssText = "display:flex;margin-left:" + (r * 15) + "px;";
      for (var k = 0; k < N; k++) {
        var i = idx(r, k);
        var d = document.createElement("div");
        var vul = bord[i] === IK ? "#dc2626" : bord[i] === COMP ? "#2563eb" : "#e5e7eb";
        d.style.cssText = "width:30px;height:28px;margin:1px;background:" + vul + ";cursor:pointer;" +
          "clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);";
        (function (index) { d.addEventListener("click", function () { zet(index); }); })(i);
        rijvak.appendChild(d);
      }
      bordvak.appendChild(rijvak);
    }
    tussen.textContent = "Jij bent rood en verbindt boven met onder. Blauw verbindt links met rechts." + (beurt === COMP ? " De computer denkt." : "");
  }
  function zet(i) {
    if (klaar || beurt !== IK || bord[i] !== 0) return;
    bord[i] = IK;
    if (verbindt(IK)) return einde(true);
    beurt = COMP; teken();
    setTimeout(compZet, 500);
  }
  function compZet() {
    if (klaar) return;
    var leeg = [];
    for (var i = 0; i < N * N; i++) if (bord[i] === 0) leeg.push(i);
    if (!leeg.length) return einde(false);
    var beste = leeg[0], score = -1e9;
    leeg.forEach(function (i) {
      var s = Math.random();
      buren(i).forEach(function (b) { if (bord[b] === COMP) s += 3; else if (bord[b] === IK) s += 1.5; });
      var r = rij(i), k = kol(i);
      s -= Math.abs(k - (N - 1) / 2) * 0.05;
      if (s > score) { score = s; beste = i; }
    });
    bord[beste] = COMP;
    if (verbindt(COMP)) return einde(false);
    beurt = IK; teken();
  }
  function einde(gewonnen) {
    klaar = true;
    tussen.textContent = gewonnen ? "Je hebt je randen verbonden!" : "Blauw verbond zijn randen.";
    Speelhal.klaar({ score: gewonnen ? 1 : 0, tijdMs: Date.now() - begin, zetten: 0, gewonnen: gewonnen, detail: gewonnen ? "randen verbonden" : "tegenstander verbond eerst" });
  }
  function nieuw() {
    bord = new Array(N * N).fill(0);
    klaar = false; beurt = IK; begin = Date.now();
    tussen.textContent = "";
    Speelhal.bezig(0); teken();
  }

  window.spelOpnieuw = nieuw; nieuw();
})();