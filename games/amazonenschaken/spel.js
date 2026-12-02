// Amazonenschaken: zet de amazones schaakmat (kleine amazons).
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 6, IK = 1, COMP = 2, Pijl = 3;
  var DIRS = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
  var bord, fase, gekozen, klaar, begin, beurt;

  var kader = document.createElement("div");
  kader.style.cssText = "max-width:400px;width:100%;display:flex;flex-direction:column;gap:.6rem;align-items:center;";
  vlak.appendChild(kader);
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 1fr)";
  rooster.style.width = "100%"; rooster.style.gap = "3px";
  kader.appendChild(rooster);
  var tussen = document.createElement("p");
  tussen.className = "klad"; tussen.style.margin = "0"; tussen.style.minHeight = "1.2em";
  kader.appendChild(tussen);

  function idx(r, c) { return r * N + c; }
  function rij(i) { return Math.floor(i / N); }
  function kol(i) { return i % N; }
  function vrij(i) { return bord[i] === 0; }
  function koningin(i) {
    var uit = [], r = rij(i), c = kol(i);
    DIRS.forEach(function (d) {
      var nr = r + d[0], nc = c + d[1];
      while (nr >= 0 && nc >= 0 && nr < N && nc < N && vrij(idx(nr, nc))) { uit.push(idx(nr, nc)); nr += d[0]; nc += d[1]; }
    });
    return uit;
  }
  function amazones(wie) { var uit = []; for (var i = 0; i < N * N; i++) if (bord[i] === wie) uit.push(i); return uit; }
  function mobiliteit(wie) { var n = 0; amazones(wie).forEach(function (a) { n += koningin(a).length; }); return n; }
  function teken() {
    var opties = [];
    if (beurt === IK && fase === 1 && gekozen !== null) opties = koningin(gekozen).map(function (d) { return { t: "naar", i: d }; });
    if (beurt === IK && fase === 2) opties = koningin(gekozen).map(function (d) { return { t: "pijl", i: d }; });
    rooster.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      var d = document.createElement("div");
      var vul = "#f3e3cf";
      if (bord[i] === Pijl) vul = "#6b7280";
      d.style.cssText = "aspect-ratio:1;border-radius:5px;background:" + vul + ";display:grid;place-items:center;";
      if (bord[i] === IK || bord[i] === COMP) {
        var s = document.createElement("span");
        s.style.cssText = "width:74%;height:74%;border-radius:50%;display:grid;place-items:center;font-weight:700;color:#fff;" +
          "background:" + (bord[i] === IK ? "#2563eb" : "#dc2626") + ";border:2px solid " + (gekozen === i && fase === 1 ? "#fbbf24" : "transparent") + ";";
        s.textContent = "A";
        d.appendChild(s);
      }
      if (bord[i] === Pijl) d.textContent = "×";
      var klikbaar = false;
      if (beurt === IK) {
        if (fase === 0 && bord[i] === IK) klikbaar = true;
        else if (fase === 1 && opties.some(function (o) { return o.i === i; })) klikbaar = true;
        else if (fase === 2 && opties.some(function (o) { return o.i === i; })) klikbaar = true;
      }
      if (klikbaar) { d.style.cursor = "pointer"; (function (index) { d.addEventListener("click", function () { klik(index); }); })(i); }
      rooster.appendChild(d);
    }
    tussen.textContent = "Jij (blauw) tegen rood. Kies een amazone, een doel en dan een pijl." + (beurt === COMP ? " De computer denkt." : "");
  }
  function klik(i) {
    if (klaar || beurt !== IK) return;
    if (fase === 0 && bord[i] === IK) { gekozen = i; fase = 1; return teken(); }
    if (fase === 1 && koningin(gekozen).indexOf(i) >= 0) { bord[gekozen] = 0; bord[i] = IK; gekozen = i; fase = 2; return teken(); }
    if (fase === 2 && koningin(gekozen).indexOf(i) >= 0) {
      bord[i] = Pijl; fase = 0; gekozen = null;
      if (!mobiliteit(COMP)) return einde(true);
      beurt = COMP; teken(); setTimeout(compZet, 500);
    }
  }
  function compZet() {
    if (klaar) return;
    var zetten = [];
    amazones(COMP).forEach(function (a) {
      koningin(a).slice(0, 8).forEach(function (doel) {
        bord[a] = 0; bord[doel] = COMP;
        koningin(doel).slice(0, 8).forEach(function (pijl) { zetten.push([a, doel, pijl]); });
        bord[doel] = 0; bord[a] = COMP;
      });
    });
    if (!zetten.length) return einde(true);
    var beste = zetten[0], score = -1e9;
    zetten.forEach(function (z) {
      bord[z[0]] = 0; bord[z[1]] = COMP; bord[z[2]] = Pijl;
      var s = mobiliteit(COMP) - mobiliteit(IK);
      bord[z[2]] = 0; bord[z[1]] = 0; bord[z[0]] = COMP;
      if (s > score) { score = s; beste = z; }
    });
    bord[beste[0]] = 0; bord[beste[1]] = COMP; bord[beste[2]] = Pijl;
    if (!mobiliteit(IK)) return einde(false);
    beurt = IK; teken();
  }
  function einde(gewonnen) {
    klaar = true;
    tussen.textContent = gewonnen ? "De amazones zijn vastgezet!" : "Jouw amazones kunnen niet meer.";
    Speelhal.klaar({ score: gewonnen ? 1 : 0, tijdMs: Date.now() - begin, zetten: 0, gewonnen: gewonnen, detail: gewonnen ? "tegenstander vastgezet" : "zelf vastgelopen" });
  }
  function nieuw() {
    bord = new Array(N * N).fill(0);
    bord[idx(0, 1)] = COMP; bord[idx(0, 4)] = COMP;
    bord[idx(N - 1, 1)] = IK; bord[idx(N - 1, 4)] = IK;
    fase = 0; gekozen = null; klaar = false; beurt = IK; begin = Date.now();
    tussen.textContent = "";
    Speelhal.bezig(0); teken();
  }

  window.spelOpnieuw = nieuw; nieuw();
})();