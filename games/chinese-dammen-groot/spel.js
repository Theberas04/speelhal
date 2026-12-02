// Chinese dammen groot: op het ECHTE stervormige bord (121 putjes), ruim getekend. een zespuntige ster van 121 putjes
// (een middenzeshoek van 61 plus zes punten van elk 10). Je schuift een putje
// verder of springt in een rechte lijn over een bezet putje naar het lege putje
// erachter (ook meerdere sprongen achter elkaar). Winst: al je tien stukken
// staan in de overliggende punt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var DIRS = [[1, -1, 0], [1, 0, -1], [0, 1, -1], [-1, 1, 0], [-1, 0, 1], [0, -1, 1]];
  var cellen = [], index = {};
  function key(x, y, z) { return x + "," + y + "," + z; }
  function inSter(x, y, z) {
    var m = Math.max(Math.abs(x), Math.abs(y), Math.abs(z));
    if (m <= 4) return true;                                        // middenzeshoek (61)
    if (x >= 5 && x <= 8 && -(8 - x) <= y && y <= 0) return true;   // +x punt
    if (x <= -5 && x >= -8 && 0 <= y && y <= (8 + x)) return true;  // -x punt
    if (y >= 5 && y <= 8 && -(8 - y) <= z && z <= 0) return true;   // +y punt
    if (y <= -5 && y >= -8 && 0 <= z && z <= (8 + y)) return true;  // -y punt
    if (z >= 5 && z <= 8 && -(8 - z) <= x && x <= 0) return true;   // +z punt
    if (z <= -5 && z >= -8 && 0 <= x && x <= (8 + z)) return true;  // -z punt
    return false;
  }
  (function bouw() {
    for (var x = -8; x <= 8; x++) for (var y = -8; y <= 8; y++) {
      var z = -x - y;
      if (inSter(x, y, z)) { index[key(x, y, z)] = cellen.length; cellen.push({ x: x, y: y, z: z }); }
    }
  })();
  var MAAT = 26, CX = 360, CY = 240;
  function scherm(c) { return { sx: CX + MAAT * (c.x + c.z / 2), sy: CY + MAAT * 0.866 * c.z }; }
  var buren = cellen.map(function (c) {
    var uit = [];
    DIRS.forEach(function (d) { var s = index[key(c.x + d[0], c.y + d[1], c.z + d[2])]; if (s !== undefined) uit.push(s); });
    return uit;
  });
  function puntArm(c) {
    var x = c.x, y = c.y, z = c.z;
    if (Math.max(Math.abs(x), Math.abs(y), Math.abs(z)) <= 4) return "midden";
    if (x >= 5 && x <= 8 && -(8 - x) <= y && y <= 0) return "+x";
    if (x <= -5 && x >= -8 && 0 <= y && y <= (8 + x)) return "-x";
    if (y >= 5 && y <= 8 && -(8 - y) <= z && z <= 0) return "+y";
    if (y <= -5 && y >= -8 && 0 <= z && z <= (8 + y)) return "-y";
    if (z >= 5 && z <= 8 && -(8 - z) <= x && x <= 0) return "+z";
    return "-z";
  }
  var START = { 1: "+x", 2: "-x" };      // blauw start in +x, moet naar -x
  var DOEL = { 1: "-x", 2: "+x" };
  var startCellen = { 1: [], 2: [] }, doelCellen = { 1: [], 2: [] };
  cellen.forEach(function (c, i) { var a = puntArm(c); if (a === START[1]) startCellen[1].push(i); if (a === DOEL[1]) doelCellen[1].push(i); if (a === START[2]) startCellen[2].push(i); if (a === DOEL[2]) doelCellen[2].push(i); });

  var doek = document.createElement("canvas"), stift;
  doek.width = 720; doek.height = 480; doek.style.cssText = "touch-action:none;max-width:100%";
  vlak.appendChild(doek); stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  var bord, gekozen, doelen, klaar, begin, zetten, beurt;

  function bereik(i) {
    var gezien = {}, uit = [], wacht = [i];
    gezien[i] = 1;
    while (wacht.length) {
      var c = wacht.shift();
      buren[c].forEach(function (n) {
        if (bord[n] === 0) { if (!gezien[n]) { gezien[n] = 1; uit.push(n); wacht.push(n); } }
        else {
          var nc = cellen[n], cc = cellen[c];
          var j = index[key(2 * nc.x - cc.x, 2 * nc.y - cc.y, 2 * nc.z - cc.z)];
          if (j !== undefined && bord[j] === 0 && !gezien[j]) { gezien[j] = 1; uit.push(j); wacht.push(j); }
        }
      });
    }
    return uit;
  }
  function thuis() {
    return doelCellen[1].every(function (i) { return bord[i] === 1; });
  }
  function einde(gewonnen, tekst) {
    klaar = true;
    Speelhal.klaar({ score: zetten, zetten: zetten, gewonnen: gewonnen, tijdMs: Date.now() - begin, detail: tekst });
  }
  function klik(i) {
    if (klaar || beurt !== 1) return;
    if (gekozen >= 0 && doelen.indexOf(i) >= 0) {
      bord[i] = 1; bord[gekozen] = 0; zetten++; gekozen = -1; doelen = [];
      teken();
      if (thuis()) return einde(true, "Alle tien stukken over in " + zetten + " zetten!");
      beurt = 2; setTimeout(comp, 300); return;
    }
    if (bord[i] === 1) { gekozen = i; doelen = bereik(i); } else { gekozen = -1; doelen = []; }
    teken();
  }
  function comp() {
    if (klaar || beurt !== 2) return;
    var beste = null, score = -1e9;
    for (var i = 0; i < bord.length; i++) if (bord[i] === 2) {
      bereik(i).forEach(function (j) {
        var thuis2 = doelCellen[2].indexOf(j) >= 0 ? 30 : 0;
        var s = thuis2 - Math.abs(cellen[j].x - 8) + Math.random();
        if (s > score) { score = s; beste = { van: i, naar: j }; }
      });
    }
    if (!beste) { beurt = 1; teken(); return; }
    bord[beste.naar] = 2; bord[beste.van] = 0; zetten++;
    teken();
    if (doelCellen[2].every(function (i) { return bord[i] === 2; })) return einde(false, "De computer bracht alles over.");
    beurt = 1;
  }
  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, doek.width, doek.height);
    cellen.forEach(function (c, i) {
      var p = scherm(c);
      stift.beginPath(); stift.arc(p.sx, p.sy, 9, 0, Math.PI * 2);
      var a = puntArm(c);
      stift.fillStyle = a === DOEL[1] ? "#d9f2dd" : a === START[1] ? "#dbe6ff" : a === START[2] ? "#f4d9d9" : a === DOEL[2] ? "#fff2d6" : "#e2e6f0";
      stift.fill();
      stift.lineWidth = 1.5; stift.strokeStyle = "#b9bfd0"; stift.stroke();
      if (bord[i] === 1 || bord[i] === 2) { stift.beginPath(); stift.arc(p.sx, p.sy, 7, 0, Math.PI * 2); stift.fillStyle = bord[i] === 1 ? "#2563eb" : "#c0272d"; stift.fill(); }
      if (i === gekozen) { stift.lineWidth = 3; stift.strokeStyle = "#f59e0b"; stift.beginPath(); stift.arc(p.sx, p.sy, 11, 0, Math.PI * 2); stift.stroke(); }
      if (doelen.indexOf(i) >= 0) { stift.beginPath(); stift.arc(p.sx, p.sy, 4, 0, Math.PI * 2); stift.fillStyle = "#f59e0b"; stift.fill(); }
    });
    klad.textContent = "Jij blauw: breng al je stukken naar de overliggende punt. Over: " + doelCellen[1].reduce(function (n, i) { return n + (bord[i] === 1 ? 1 : 0); }, 0) + "/10.";
  }
  doek.addEventListener("click", function (e) {
    var r = doek.getBoundingClientRect();
    var px = (e.clientX - r.left) * doek.width / r.width, py = (e.clientY - r.top) * doek.height / r.height;
    var beste = -1, bd = 1e9;
    cellen.forEach(function (c, idx) { var p = scherm(c), d = Math.abs(p.sx - px) + Math.abs(p.sy - py); if (d < bd) { bd = d; beste = idx; } });
    if (bd < MAAT) klik(beste);
  });

  function nieuw() {
    bord = new Array(cellen.length).fill(0);
    startCellen[1].forEach(function (i) { bord[i] = 1; });
    startCellen[2].forEach(function (i) { bord[i] = 2; });
    gekozen = -1; doelen = []; klaar = false; begin = Date.now(); zetten = 0; beurt = 1;
    teken();
  }
  window.__regels = { cellen: cellen, index: index, buren: buren, bereik: bereik, puntArm: puntArm,
    startCellen: startCellen, doelCellen: doelCellen, key: key, inSter: inSter,
    bord: function () { var b = new Array(cellen.length).fill(0); startCellen[1].forEach(function (i) { b[i] = 1; }); startCellen[2].forEach(function (i) { b[i] = 2; }); return b; } };
  window.spelOpnieuw = nieuw;
  nieuw();
})();