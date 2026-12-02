// Dammen met tien stukken: vijf tegen vijf op een acht-bij-acht-bord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 8, IK = 1, COMP = 2; // 1=ik man, 3=ik dam, 2=comp man, 4=comp dam
  var D = [[-1,-1],[-1,1],[1,-1],[1,1]];
  var bord, klaar, begin, beurt, gekozen;

  var kader = document.createElement("div");
  kader.style.cssText = "max-width:420px;width:100%;display:flex;flex-direction:column;gap:.6rem;align-items:center;";
  vlak.appendChild(kader);
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 1fr)";
  rooster.style.width = "100%"; rooster.style.gap = "2px";
  kader.appendChild(rooster);
  var tussen = document.createElement("p");
  tussen.className = "klad"; tussen.style.margin = "0"; tussen.style.minHeight = "1.2em";
  kader.appendChild(tussen);

  function op(i) { return bord[i]; }
  function kleur(p) { return p === 0 ? 0 : ((p === 1 || p === 3) ? 1 : 2); }
  function isDam(p) { return p >= 3; }
  function rij(i) { return Math.floor(i / N); }
  function kol(i) { return i % N; }
  function buur(i, d, stap) { var r = rij(i) + d[0] * stap, k = kol(i) + d[1] * stap; if (r < 0 || k < 0 || r >= N || k >= N) return -1; return r * N + k; }
  function donker(i) { return (rij(i) + kol(i)) % 2 === 1; }

  function zettenVoor(kleurWie) {
    var uit = [];
    for (var i = 0; i < N * N; i++) {
      if (kleur(bord[i]) !== kleurWie || !donker(i)) continue;
      if (isDam(bord[i]) === false) {
        for (var d = 0; d < 4; d++) {
          var n = buur(i, D[d], 1);
          if (n < 0) continue;
          if (bord[n] === 0) {
            if (kleurWie === IK && rij(n) < rij(i) || kleurWie === COMP && rij(n) > rij(i)) {
              uit.push({ van: i, naar: n, slag: [] });
            }
          } else if (kleur(bord[n]) === 3 - kleurWie) {
            var n2 = buur(i, D[d], 2);
            if (n2 >= 0 && bord[n2] === 0) uit.push({ van: i, naar: n2, slag: [n] });
          }
        }
      } else {
        // dam: schuift zo ver als vrij is en slaat één stuk op afstand
        for (var e = 0; e < 4; e++) {
          var stap = 1, p = buur(i, D[e], stap);
          while (p >= 0 && bord[p] === 0) { uit.push({ van: i, naar: p, slag: [] }); stap++; p = buur(i, D[e], stap); }
          if (p >= 0 && kleur(bord[p]) === 3 - kleurWie) {
            var land = buur(i, D[e], stap + 1);
            if (land >= 0 && bord[land] === 0) uit.push({ van: i, naar: land, slag: [p] });
          }
        }
      }
    }
    return uit;
  }
  function teken() {
    rooster.innerHTML = "";
    var mijn, zijn;
    for (var i = 0; i < N * N; i++) {
      var d = document.createElement("div");
      var donk = donker(i);
      var kleurvak = donk ? "#c9a27a" : "#f3e3cf";
      d.style.cssText = "aspect-ratio:1;border-radius:5px;background:" + kleurvak + ";display:grid;place-items:center;";
      if (bord[i]) {
        var s = document.createElement("span");
        s.style.cssText = "width:74%;height:74%;border-radius:50%;display:grid;place-items:center;font-weight:700;color:#fff;" +
          "background:" + (kleur(bord[i]) === IK ? "#1b1f2a" : "#b91c1c") + ";border:2px solid " + (gekozen === i ? "#2563eb" : "transparent") + ";";
        if (isDam(bord[i])) { s.style.boxShadow = "inset 0 0 0 3px #fbbf24"; }
        d.appendChild(s);
      }
      if (beurt === IK && gekozen === i) d.style.outline = "2px solid #2563eb";
      (function (index) { d.addEventListener("click", function () { klik(index); }); })(i);
      rooster.appendChild(d);
    }
    mijn = bord.filter(function (p) { return kleur(p) === IK; }).length;
    zijn = bord.filter(function (p) { return kleur(p) === COMP; }).length;
    tussen.textContent = "Jij " + mijn + " -- computer " + zijn + (beurt === IK ? " -- kies een stuk" : " -- computer denkt");
  }
  function klik(i) {
    if (klaar || beurt !== IK) return;
    var opties = zettenVoor(IK).filter(function (z) { return z.van === i; });
    if (opties.length) { gekozen = i; teken(); return; }
    if (gekozen !== null) {
      var mv = zettenVoor(IK).filter(function (z) { return z.van === gekozen && z.naar === i; });
      if (mv.length) return verplaats(mv[0]);
    }
    gekozen = null; teken();
  }
  function verplaats(z) {
    bord[z.naar] = bord[z.van]; bord[z.van] = 0;
    z.slag.forEach(function (p) { bord[p] = 0; });
    var naar = z.naar;
    if (bord[naar] === IK && rij(naar) === 0) bord[naar] = 3;
    if (bord[naar] === COMP && rij(naar) === N - 1) bord[naar] = 4;
    Speelhal.bezig(bord.filter(function (p) { return kleur(p) === IK; }).length * 10);
    gekozen = null;
    if (!zettenVoor(COMP).length) return einde(true);
    beurt = COMP; teken(); setTimeout(compZet, 600);
  }
  function compZet() {
    if (klaar) return;
    var z = zettenVoor(COMP);
    if (!z.length) return einde(true);
    var beste = z[0], score = -1;
    z.forEach(function (m) { var s = m.slag.length * 10 + Math.random(); if (s > score) { score = s; beste = m; } });
    bord[beste.naar] = bord[beste.van]; bord[beste.van] = 0;
    beste.slag.forEach(function (p) { bord[p] = 0; });
    if (bord[beste.naar] === COMP && rij(beste.naar) === N - 1) bord[beste.naar] = 4;
    if (!zettenVoor(IK).length) return einde(false);
    beurt = IK; teken();
  }
  function einde(gewonnen) {
    klaar = true;
    tussen.textContent = gewonnen ? "Gewonnen!" : "Verloren.";
    Speelhal.klaar({ score: bord.filter(function (p) { return kleur(p) === IK; }).length, tijdMs: Date.now() - begin, zetten: 0, gewonnen: gewonnen, detail: gewonnen ? "tegenstander vast" : "geen zet meer" });
  }
  function nieuw() {
    bord = new Array(N * N).fill(0);
    var mijnPlekken = [], compPlekken = [];
    for (var i = 0; i < N * N; i++) { if (!donker(i)) continue; if (rij(i) >= 5) mijnPlekken.push(i); if (rij(i) <= 2) compPlekken.push(i); }
    for (var a = 0; a < 5; a++) bord[mijnPlekken[a]] = IK;
    for (var b = 0; b < 5; b++) bord[compPlekken[b]] = COMP;
    klaar = false; beurt = IK; gekozen = null; begin = Date.now();
    tussen.textContent = "";
    Speelhal.bezig(0); teken();
  }

  window.spelOpnieuw = nieuw; nieuw();
})();