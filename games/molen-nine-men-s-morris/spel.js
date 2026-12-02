// Bordspel: molen (nine men's morris); maak drie op een rij en sla een steen van de computer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PUNTEN = [[0, 0], [3, 0], [6, 0], [6, 3], [6, 6], [3, 6], [0, 6], [0, 3],
    [1, 1], [3, 1], [5, 1], [5, 3], [5, 5], [3, 5], [1, 5], [1, 3],
    [2, 2], [3, 2], [4, 2], [4, 3], [4, 4], [3, 4], [2, 4], [2, 3]];
  var STENEN = 9;
  var CEL = 44, bord, hand, fase, beurt, klaar, gekozen, sla, begin, zetten;
  var buren, molens;
  var houder = document.createElement("div");
  houder.style.cssText = "position:relative;width:" + (6 * CEL + 30) + "px;height:" + (6 * CEL + 30) + "px;margin:0 auto";
  vlak.appendChild(houder);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  function maakBuren() {
    buren = PUNTEN.map(function (a) {
      var uit = [];
      PUNTEN.forEach(function (b, j) {
        if (a[0] === b[0] && a[1] === b[1]) return;
        if (a[0] !== b[0] && a[1] !== b[1]) return;
        var tussen = false;
        PUNTEN.forEach(function (c) {
          if (c[0] === a[0] && c[1] === a[1]) return;
          if (c[0] === b[0] && c[1] === b[1]) return;
          var op = (a[0] === b[0] && c[0] === a[0] && Math.min(a[1], b[1]) < c[1] && c[1] < Math.max(a[1], b[1])) ||
                   (a[1] === b[1] && c[1] === a[1] && Math.min(a[0], b[0]) < c[0] && c[0] < Math.max(a[0], b[0]));
          if (op) tussen = true;
        });
        if (!tussen) uit.push(j);
      });
      return uit;
    });
    molens = [];
    for (var i = 0; i < 24; i++) for (var k = 0; k < buren[i].length; k++) {
      var j = buren[i][k];
      for (var l = 0; l < buren[j].length; l++) {
        var m = buren[j][l];
        if (m === i) continue;
        var coll = (PUNTEN[i][0] === PUNTEN[j][0] && PUNTEN[j][0] === PUNTEN[m][0]) ||
                   (PUNTEN[i][1] === PUNTEN[j][1] && PUNTEN[j][1] === PUNTEN[m][1]);
        if (coll) molens.push([i, j, m]);
      }
    }
  }
  function inMolens(p, kleur) {
    return molens.some(function (t) { return t.indexOf(p) >= 0 && t.every(function (q) { return bord[q] === kleur; }); });
  }
  function tel(kleur) { return bord.filter(function (v) { return v === kleur; }).length; }
  function heeftZet(kleur) {
    // Met precies drie stenen mag je vliegen: overal naartoe.
    if (tel(kleur) === 3) { for (var e = 0; e < 24; e++) if (bord[e] === 0) return true; return false; }
    for (var i = 0; i < 24; i++) if (bord[i] === kleur) for (var k = 0; k < buren[i].length; k++) if (bord[buren[i][k]] === 0) return true;
    return false;
  }
  function alleInMolens(kleur) {
    var s = []; for (var i = 0; i < 24; i++) if (bord[i] === kleur) s.push(i);
    return s.length > 0 && s.every(function (p) { return inMolens(p, kleur); });
  }
  function magSla(doel) {  // je mag geen steen uit een molen halen, tenzij alles in molens staat
    if (bord[doel] !== 1 && bord[doel] !== 2) return false;
    if (!inMolens(doel, bord[doel])) return true;
    return alleInMolens(bord[doel]);
  }

  function nieuw() {
    maakBuren();
    bord = new Array(24).fill(0);
    hand = { 1: STENEN, 2: STENEN };
    fase = "plaats"; beurt = 1; klaar = false; gekozen = -1; sla = false; begin = Date.now(); zetten = 0;
    klad.textContent = "Nine men's morris: zet om de beurt, maak molens van drie en sla een steen. Met drie stenen mag je vliegen.";
    Speelhal.bezig(0);
    teken();
  }

  function controleerEinde() {
    if (klaar) return true;
    if (tel(1) < 3) { klaar = true; Speelhal.klaar({ score: 0, gewonnen: false, zetten: zetten, tijdMs: Date.now() - begin, detail: "De computer veroverde je stenen." }); return true; }
    if (tel(2) < 3) { klaar = true; Speelhal.klaar({ score: 1, gewonnen: true, zetten: zetten, tijdMs: Date.now() - begin, detail: "Je hebt de computer verslagen!" }); return true; }
    if (fase === "schuif") {
      if (beurt === 1 && !sla && !heeftZet(1)) { klaar = true; Speelhal.klaar({ score: 0, gewonnen: false, zetten: zetten, tijdMs: Date.now() - begin, detail: "Je kunt niet meer zetten." }); return true; }
      if (beurt === 2 && !heeftZet(2)) { klaar = true; Speelhal.klaar({ score: 1, gewonnen: true, zetten: zetten, tijdMs: Date.now() - begin, detail: "De computer zit vast." }); return true; }
    }
    return false;
  }

  function spelerKlik(p) {
    if (klaar || beurt !== 1) return;
    if (sla) {
      if (bord[p] === 2 && magSla(p)) { bord[p] = 0; sla = false; beurt = 2; teken(); if (!controleerEinde()) setTimeout(compDoe, 400); }
      else if (bord[p] === 2) { klad.textContent = "Die steen staat in een molen; kies een vrije steen."; }
      return;
    }
    if (fase === "plaats") {
      if (bord[p] !== 0) return;
      bord[p] = 1; hand[1]--; zetten++;
      teken();
      if (inMolens(p, 1)) { sla = true; teken(); return; }
      if (hand[1] === 0 && hand[2] === 0) fase = "schuif";
      beurt = 2; teken(); if (!controleerEinde()) setTimeout(compDoe, 400);
      return;
    }
    if (bord[p] === 1) { gekozen = p; teken(); return; }
    if (gekozen >= 0 && bord[p] === 0 && (buren[gekozen].indexOf(p) >= 0 || tel(1) === 3)) {
      bord[p] = 1; bord[gekozen] = 0; gekozen = -1; zetten++;
      teken();
      if (inMolens(p, 1)) { sla = true; teken(); return; }
      beurt = 2; teken(); if (!controleerEinde()) setTimeout(compDoe, 400);
      return;
    }
    teken();
  }

  function compSlaan() {
    var k = [], i;
    for (i = 0; i < 24; i++) if (bord[i] === 1) k.push(i);
    if (!k.length) return;
    var buiten = k.filter(function (p) { return !inMolens(p, 1); });
    var bron = buiten.length ? buiten : k;
    bord[bron[Math.floor(Math.random() * bron.length)]] = 0;
  }

  function compKiesPlaats() {
    var vrij = [], i, v;
    for (i = 0; i < 24; i++) if (bord[i] === 0) vrij.push(i);
    for (v = 0; v < vrij.length; v++) {
      var p = vrij[v]; bord[p] = 2;
      var m = inMolens(p, 2); bord[p] = 0;
      if (m) return p;
    }
    for (v = 0; v < vrij.length; v++) {
      var q = vrij[v]; bord[q] = 1;
      var m2 = inMolens(q, 1); bord[q] = 0;
      if (m2) return q;
    }
    return vrij[Math.floor(Math.random() * vrij.length)];
  }

  function compKiesMove() {
    var opties = [], i, k;
    if (tel(2) === 3) { for (i = 0; i < 24; i++) if (bord[i] === 2) for (k = 0; k < 24; k++) if (bord[k] === 0) opties.push([i, k]); }
    else for (i = 0; i < 24; i++) if (bord[i] === 2) for (k = 0; k < buren[i].length; k++) if (bord[buren[i][k]] === 0) opties.push([i, buren[i][k]]);
    if (!opties.length) return null;
    for (var o = 0; o < opties.length; o++) {
      var mv = opties[o]; bord[mv[0]] = 0; bord[mv[1]] = 2;
      var m = inMolens(mv[1], 2); bord[mv[1]] = 0; bord[mv[0]] = 2;
      if (m) return mv;
    }
    return opties[Math.floor(Math.random() * opties.length)];
  }

  function compDoe() {
    if (klaar || beurt !== 2) return;
    if (fase === "plaats") {
      var p = compKiesPlaats();
      bord[p] = 2; hand[2]--; zetten++;
      if (inMolens(p, 2)) compSlaan();
      if (hand[1] === 0 && hand[2] === 0) fase = "schuif";
      beurt = 1; teken(); controleerEinde();
      return;
    }
    var mv = compKiesMove();
    if (!mv) { klaar = true; Speelhal.klaar({ score: 1, gewonnen: true, zetten: zetten, tijdMs: Date.now() - begin, detail: "De computer zit vast." }); return; }
    bord[mv[1]] = 2; bord[mv[0]] = 0; zetten++;
    if (inMolens(mv[1], 2)) compSlaan();
    beurt = 1; teken(); controleerEinde();
  }

  function teken() {
    houder.innerHTML = "";
    buren.forEach(function (bs, i) {
      bs.forEach(function (j) {
        if (j <= i) return;
        var a = PUNTEN[i], b = PUNTEN[j], l = document.createElement("div");
        if (a[1] === b[1]) l.style.cssText = "position:absolute;left:" + (Math.min(a[0], b[0]) * CEL + 15) + "px;top:" + (a[1] * CEL + 14) + "px;width:" + (Math.abs(a[0] - b[0]) * CEL + 3) + "px;height:3px;background:#c9d3e6";
        else l.style.cssText = "position:absolute;left:" + (a[0] * CEL + 14) + "px;top:" + (Math.min(a[1], b[1]) * CEL + 15) + "px;width:3px;height:" + (Math.abs(a[1] - b[1]) * CEL + 3) + "px;background:#c9d3e6";
        houder.appendChild(l);
      });
    });
    PUNTEN.forEach(function (a, i) {
      var kn = document.createElement("button");
      kn.type = "button";
      var kleur = bord[i] === 1 ? "#2563eb" : bord[i] === 2 ? "#c0272d" : "#ffffff";
      kn.style.cssText = "position:absolute;left:" + (a[0] * CEL) + "px;top:" + (a[1] * CEL) + "px;width:30px;height:30px;border-radius:50%;border:3px solid " + (gekozen === i ? "#0f9d58" : "#6b7280") + ";background:" + kleur + ";padding:0;cursor:pointer";
      kn.addEventListener("click", function () { spelerKlik(i); });
      houder.appendChild(kn);
    });
  }

  window.__regels = { maakBuren: maakBuren, zetBord: function (b) { maakBuren(); bord = b.slice(); }, inMolens: inMolens,
    magSla: magSla, heeftZet: heeftZet, tel: tel, buren: function () { return buren; }, molens: function () { return molens; },
    STENEN: 9, bord: function () { return bord; } };
  window.spelOpnieuw = nieuw;
  nieuw();
})();