// Fanorona: speel fanorona en sla de stenen van de tegenstander.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var R = 5, C = 9, IK = 1, COMP = 2;
  var DIRS = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
  var bord, klaar, begin, beurt, gekozen;

  var kader = document.createElement("div");
  kader.style.cssText = "width:100%;display:flex;flex-direction:column;gap:.6rem;align-items:center;overflow:auto;";
  vlak.appendChild(kader);
  var rooster = document.createElement("div");
  rooster.style.cssText = "display:flex;flex-direction:column;gap:3px;";
  kader.appendChild(rooster);
  var tussen = document.createElement("p");
  tussen.className = "klad"; tussen.style.margin = "0"; tussen.style.minHeight = "1.2em";
  kader.appendChild(tussen);

  function idx(r, c) { return r * C + c; }
  function op(r, c) { return (r < 0 || c < 0 || r >= R || c >= C) ? -1 : bord[idx(r, c)]; }
  function stapBuren(i) {
    var r = Math.floor(i / C), c = i % C, uit = [];
    DIRS.forEach(function (d) { if (op(r + d[0], c + d[1]) === 0) uit.push(idx(r + d[0], c + d[1])); });
    return uit;
  }
  function teken() {
    rooster.innerHTML = "";
    for (var r = 0; r < R; r++) {
      var rijvak = document.createElement("div");
      rijvak.style.cssText = "display:flex;gap:3px;";
      for (var c = 0; c < C; c++) {
        var i = idx(r, c);
        var d = document.createElement("div");
        d.style.cssText = "width:30px;height:30px;border-radius:6px;background:" + ((r + c) % 2 === 0 ? "#f3e3cf" : "#ead7bd") + ";display:grid;place-items:center;";
        if (bord[i]) {
          var s = document.createElement("span");
          s.style.cssText = "width:72%;height:72%;border-radius:50%;background:" + (bord[i] === IK ? "#2563eb" : "#dc2626") + ";border:2px solid " + (gekozen === i ? "#fbbf24" : "transparent") + ";";
          d.appendChild(s);
        }
        (function (index) { d.style.cursor = "pointer"; d.addEventListener("click", function () { klik(index); }); })(i);
        rijvak.appendChild(d);
      }
      rooster.appendChild(rijvak);
    }
    var ik = bord.filter(function (p) { return p === IK; }).length;
    var comp = bord.filter(function (p) { return p === COMP; }).length;
    tussen.textContent = "Jij " + ik + " -- computer " + comp + (beurt === COMP ? " -- computer denkt" : "");
  }
  function slagen(van, naar) {
    var r = Math.floor(naar / C), c = naar % C;
    var dr = Math.floor(naar / C) - Math.floor(van / C), dc = (naar % C) - (van % C);
    var uit = [];
    [[dr, dc], [-dr, -dc]].forEach(function (d) {
      if (op(r + d[0], c + d[1]) === COMP && (op(r + 2 * d[0], c + 2 * d[1]) === 0 || op(r + 2 * d[0], c + 2 * d[1]) === -1)) uit.push(idx(r + d[0], c + d[1]));
    });
    return uit;
  }
  function klik(i) {
    if (klaar || beurt !== IK) return;
    if (bord[i] === IK) { gekozen = i; teken(); return; }
    if (gekozen !== null && stapBuren(gekozen).indexOf(i) >= 0) {
      bord[i] = IK; bord[gekozen] = 0;
      slagen(gekozen, i).forEach(function (p) { bord[p] = 0; });
      gekozen = null;
      if (!bord.some(function (p) { return p === COMP; }) || !stappen(COMP).length) return einde(true);
      beurt = COMP; teken(); setTimeout(compZet, 600);
      return;
    }
    gekozen = null; teken();
  }
  function stappen(wie) {
    var uit = [];
    for (var i = 0; i < R * C; i++) if (bord[i] === wie) stapBuren(i).forEach(function (n) { uit.push({ van: i, naar: n }); });
    return uit;
  }
  function compZet() {
    if (klaar) return;
    var z = stappen(COMP);
    if (!z.length) return einde(true);
    var beste = z[0], score = -1;
    z.forEach(function (m) { var s = slagen(m.van, m.naar).length; if (s > score) { score = s; beste = m; } });
    bord[beste.naar] = COMP; bord[beste.van] = 0;
    slagen(beste.van, beste.naar).forEach(function (p) { bord[p] = 0; });
    if (!bord.some(function (p) { return p === IK; }) || !stappen(IK).length) return einde(false);
    beurt = IK; teken();
  }
  function einde(gewonnen) {
    klaar = true;
    tussen.textContent = gewonnen ? "Alle stenen van de computer geslagen!" : "De computer won.";
    Speelhal.klaar({ score: bord.filter(function (p) { return p === IK; }).length, tijdMs: Date.now() - begin, zetten: 0, gewonnen: gewonnen, detail: gewonnen ? "tegenstander verslagen" : "stenen verloren" });
  }
  function nieuw() {
    bord = new Array(R * C).fill(0);
    for (var c = 0; c < C; c++) { bord[idx(0, c)] = COMP; bord[idx(1, c)] = COMP; bord[idx(3, c)] = IK; bord[idx(4, c)] = IK; }
    klaar = false; beurt = IK; gekozen = null; begin = Date.now();
    tussen.textContent = "";
    Speelhal.bezig(0); teken();
  }

  window.spelOpnieuw = nieuw; nieuw();
})();