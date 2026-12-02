// Abalone: de echte regels op het grote zeshoekige bord (61 vakjes, 14 knikkers
// elk). Je schuift 1, 2 of 3 eigen knikkers in een rechte lijn. Duw je daarmee
// evenveel of minder tegenstanders weg (sumito) en is het vak daarachter vrij,
// dan schuiven ze op; staat er niets achter het randje, dan valt er een knikker
// af. Zes tegenstanders eraf duwen = winst.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var R0 = 4;
  var DIRS = [[1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1], [0, 1]];
  var AS = [[DIRS[0], DIRS[3]], [DIRS[1], DIRS[4]], [DIRS[2], DIRS[5]]];
  var cellen = [], index = {};
  (function bouw() {
    for (var q = -R0; q <= R0; q++) for (var r = -R0; r <= R0; r++) {
      if (Math.abs(q + r) > R0) continue;
      index[q + "," + r] = cellen.length; cellen.push({ q: q, r: r });
    }
  })();
  var MAAT = 30, CX = 240, CY = 210;
  function scherm(c) { return { sx: CX + MAAT * (c.q + c.r / 2), sy: CY + MAAT * 0.866 * c.r }; }
  function sleutel(i, d) { var c = cellen[i]; return index[(c.q + d[0]) + "," + (c.r + d[1])]; }
  function stap(i, d, n) { var c = cellen[i], s = index[(c.q + d[0] * n) + "," + (c.r + d[1] * n)]; return s === undefined ? -1 : s; }

  var bord, weg, klaar, begin, zetten, beurt, gekozen, richting;
  var doek = document.createElement("canvas"), stift;
  doek.width = 480; doek.height = 420; doek.style.cssText = "touch-action:none;max-width:100%";
  vlak.appendChild(doek); stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  function startBord() {
    var b = new Array(cellen.length).fill(0);
    cellen.forEach(function (c, i) {
      if (c.r >= 2 && (c.r === 4 || c.r === 3 || Math.abs(c.q) <= 1)) b[i] = 1;
      if (c.r <= -2 && (c.r === -4 || c.r === -3 || Math.abs(c.q) <= 1)) b[i] = 2;
    });
    return b;
  }
  // Duw de lijn `lijn` (van achter naar voor) in richting d.
  function duw(b, lijn, d, kleur) {
    var n = lijn.length, front = lijn[n - 1], tegen = kleur === 1 ? 2 : 1;
    var opp = [], k = 1, t = stap(front, d, k);
    while (t >= 0 && b[t] === tegen) { opp.push(t); k++; t = stap(front, d, k); }
    var beyond = stap(front, d, opp.length + 1);
    if (opp.length >= n) return false;                    // sumito: je moet meer knikkers hebben
    if (opp.length === 0 && beyond < 0) return false;     // je eigen knikker mag niet van het bord
    if (beyond >= 0 && b[beyond] !== 0) return false;     // het vak daarachter is bezet
    var seq = lijn.concat(opp);
    seq.forEach(function (c) { b[c] = 0; });
    lijn.forEach(function (c) { b[stap(c, d, 1)] = kleur; });
    var af = 0;
    opp.forEach(function (o) { var x = stap(o, d, 1); if (x < 0) af++; else b[x] = tegen; });
    return { knikkers: af };
  }
  // Alle legale lijnen (1..3 eigen knikkers) en richtingen.
  function lijnen(b, kleur) {
    var uit = [];
    AS.forEach(function (as) {
      [0, 1].forEach(function (ik) {
        var d = as[ik];
        for (var i = 0; i < b.length; i++) {
          if (b[i] !== kleur) continue;
          var lijn = [i], j = stap(i, d, 1);
          while (lijn.length < 3 && j >= 0 && b[j] === kleur) { lijn.push(j); j = stap(j, d, 1); }
          for (var len = 1; len <= lijn.length; len++) uit.push({ lijn: lijn.slice(0, len), d: d });
        }
      });
    });
    return uit;
  }
  function legaleZetten(b, kleur) { return lijnen(b, kleur).filter(function (z) { return duw(b.slice(), z.lijn, z.d, kleur); }); }

  function nieuw() {
    bord = startBord(); weg = { 1: 0, 2: 0 }; klaar = false; begin = Date.now(); zetten = 0; beurt = 1; gekozen = -1; richting = null;
    klad.textContent = "Jij bent wit (onder). Tik een knikker, dan eventueel een tweede in dezelfde lijn, en dan de richting waar je duwt.";
    Speelhal.bezig(0); teken();
  }
  function einde(gewonnen, tekst) {
    klaar = true;
    Speelhal.klaar({ score: gewonnen ? 6 : 0, gewonnen: gewonnen, tijdMs: Date.now() - begin, zetten: zetten, detail: tekst });
  }
  function doeZet(z) {
    var r = duw(bord, z.lijn, z.d, beurt);
    if (!r) return false;
    weg[beurt] += r.knikkers;
    zetten++; gekozen = -1; richting = null;
    teken();
    if (weg[1] >= 6) { einde(false, "Je verloor zes knikkers."); return true; }
    if (weg[2] >= 6) { einde(true, "Je duwde zes knikkers van de computer eraf!"); return true; }
    return true;
  }
  var selectie = [];
  function isLijn(cells) {
    if (cells.length <= 1) return true;
    var ok = false;
    AS.forEach(function (as) { [0, 1].forEach(function (ik) {
      var d = as[ik], kopie = cells.slice().sort(function (a, b) { return (cellen[a].q * d[0] + cellen[a].r * d[1]) - (cellen[b].q * d[0] + cellen[b].r * d[1]); });
      var goed = true;
      for (var i = 1; i < kopie.length; i++) if (stap(kopie[i - 1], d, 1) !== kopie[i]) goed = false;
      if (goed) ok = true;
    }); });
    return ok;
  }
  function zelfde(a, b) { return a.length === b.length && a.every(function (x) { return b.indexOf(x) >= 0; }); }
  function klik(i) {
    if (klaar || beurt !== 1) return;
    if (bord[i] === 1) {
      if (selectie.indexOf(i) >= 0) selectie = selectie.filter(function (x) { return x !== i; });
      else { selectie.push(i); if (!isLijn(selectie)) selectie = [i]; }
      gekozen = selectie[selectie.length - 1] || -1;
    } else if (bord[i] === 0 && selectie.length) {
      var beste = null;
      legaleZetten(bord, 1).forEach(function (z) {
        var doel = stap(z.lijn[z.lijn.length - 1], z.d, 1);
        if (doel === i && zelfde(z.lijn, selectie)) beste = z;
      });
      if (beste) { doeZet(beste); selectie = []; }
      else { klad.textContent = "Daar kun je niet duwen (te weinig knikkers of het vak daarachter is bezet)."; }
    } else { selectie = []; gekozen = -1; }
    teken();
  }
  function comp() {
    if (klaar || beurt !== 2) return;
    var zettenLijst = legaleZetten(bord, 2), beste = null, score = -1e9;
    zettenLijst.forEach(function (z) {
      var k = bord.slice(); var r = duw(k, z.lijn, z.d, 2);
      var s = (r && r.knikkers ? r.knikkers * 50 : 0) + Math.random();
      if (s > score) { score = s; beste = z; }
    });
    if (!beste) { beurt = 1; teken(); return; }
    doeZet(beste);
    if (!klaar) { beurt = 1; teken(); }
  }
  function hexVak(c, straal, vul, rand) {
    var p = scherm(c); stift.beginPath();
    for (var k = 0; k < 6; k++) { var a = Math.PI / 180 * (60 * k - 30); var px = p.sx + straal * Math.cos(a), py = p.sy + straal * Math.sin(a); if (k === 0) stift.moveTo(px, py); else stift.lineTo(px, py); }
    stift.closePath();
    if (vul) { stift.fillStyle = vul; stift.fill(); }
    if (rand) { stift.lineWidth = 1; stift.strokeStyle = rand; stift.stroke(); }
  }
  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, doek.width, doek.height);
    for (var i = 0; i < cellen.length; i++) {
      hexVak(cellen[i], MAAT * 0.46, "#eef1f8", "#cfd5e4");
      if (bord[i]) { hexVak(cellen[i], MAAT * 0.4, bord[i] === 1 ? "#f4f6ff" : "#1b1f2a", bord[i] === 1 ? "#2563eb" : "#000"); }
      if (selectie.indexOf(i) >= 0) hexVak(cellen[i], MAAT * 0.48, null, "#f59e0b");
    }
    klad.textContent = "Er af: jij duwde " + weg[2] + ", computer duwde " + weg[1] + ". " + (beurt === 1 ? "Jouw zet." : "Computer...");
  }
  doek.addEventListener("click", function (e) {
    var r = doek.getBoundingClientRect();
    var px = (e.clientX - r.left) * doek.width / r.width, py = (e.clientY - r.top) * doek.height / r.height;
    var beste = -1, bd = 1e9;
    cellen.forEach(function (c, idx) { var p = scherm(c); var d = Math.abs(p.sx - px) + Math.abs(p.sy - py); if (d < bd) { bd = d; beste = idx; } });
    if (bd < MAAT * 0.7) klik(beste);
  });
  setTimeout(function () { }, 0);

  window.__regels = { startBord: startBord, duw: duw, lijnen: lijnen, legaleZetten: legaleZetten, stap: stap,
    cellen: cellen, index: index, DIRS: DIRS, AS: AS, grootte: cellen.length, leeg: function () { return new Array(cellen.length).fill(0); } };
  window.spelOpnieuw = nieuw;
  nieuw();
})();