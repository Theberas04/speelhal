// // Nurikabe groot: Twintig bij twintig eilanden.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CFG = {"B": 20, "H": 20, "mode": "nurikabe", "cel": 22};
  var B = CFG.B, H = CFG.H, MODE = CFG.mode;
  var maxS = MODE === "shakashaka" ? 3 : 2;
  var cel = CFG.cel || (B > 16 ? 22 : B > 12 ? 26 : B > 10 ? 32 : 40);
  var oplossing, bord, slot, clueTekst, cluePijl, afgelopen, startTijd, zetten;

  var houder = document.createElement("div");
  houder.style.cssText = "display:inline-block;";
  vlak.appendChild(houder);
  var bediening = document.createElement("div");
  bediening.style.cssText = "margin-top:10px;text-align:center;";
  vlak.appendChild(bediening);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function idx(r, c) { return r * B + c; }
  function inr(r, c) { return r >= 0 && c >= 0 && r < H && c < B; }
  function buren(r, c) { var u = []; [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (d) { if (inr(r + d[0], c + d[1])) u.push([r + d[0], c + d[1]]); }); return u; }
  var buuren = buren;
  function buur8(r, c) { var u = []; for (var dr = -1; dr <= 1; dr++) for (var dc = -1; dc <= 1; dc++) if ((dr || dc) && inr(r + dr, c + dc)) u.push([r + dr, c + dc]); return u; }
  function leeg2(v) { var a = []; for (var r = 0; r < H; r++) { a.push([]); for (var c = 0; c < B; c++) a[r].push(v); } return a; }

  function partitie(k) {
    // verdeelt het bord in k samenhangende regios
    var regio = leeg2(-1), vrij = [];
    for (var r = 0; r < H; r++) for (var c = 0; c < B; c++) vrij.push([r, c]);
    for (var i = vrij.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = vrij[i]; vrij[i] = vrij[j]; vrij[j] = t; }
    var zaden = vrij.slice(0, k);
    zaden.forEach(function (p, ii) { regio[p[0]][p[1]] = ii; });
    var grootte = new Array(k).fill(1), grens = zaden.slice();
    var rest = vrij.length - k, stappen = 0;
    while (rest > 0 && stappen < B * H * 20) {
      stappen++;
      var p = grens[Math.floor(Math.random() * grens.length)];
      var g = regio[p[0]][p[1]];
      var opt = buren(p[0], p[1]).filter(function (q) { return regio[q[0]][q[1]] < 0; });
      if (!opt.length) continue;
      var q = opt[Math.floor(Math.random() * opt.length)];
      regio[q[0]][q[1]] = g; grootte[g]++; grens.push(q); rest--;
    }
    return regio;
  }

  // ---- generatoren ----
  function genNurikabe() {
    oplossing = leeg2(1); // 1 = zee (zwart), 0 = eiland (wit)
    clueTekst = leeg2(""); cluePijl = leeg2(null);
    var gedaan = 0, cellen = [];
    for (var r = 0; r < H; r++) for (var c = 0; c < B; c++) cellen.push([r, c]);
    for (var i = cellen.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = cellen[i]; cellen[i] = cellen[j]; cellen[j] = t; }
    var eiland = leeg2(-1);
    cellen.forEach(function (p) {
      if (gedaan > B * H) return;
      if (oplossing[p[0]][p[1]] === 0) return;
      // niet naast bestaand eiland
      if (buuren(p[0], p[1]).some(function (q) { return oplossing[q[0]][q[1]] === 0; })) return;
      var doel = 1 + Math.floor(Math.random() * 4);
      var leden = [p]; oplossing[p[0]][p[1]] = 0; eiland[p[0]][p[1]] = 1;
      var stappen = 0;
      while (leden.length < doel && stappen++ < 40) {
        var anker = leden[Math.floor(Math.random() * leden.length)];
        var opt = buren(anker[0], anker[1]).filter(function (q) {
          return oplossing[q[0]][q[1]] === 1 && !buuren(q[0], q[1]).some(function (z) { return oplossing[z[0]][z[1]] === 0 && !leden.some(function (l) { return l[0] === z[0] && l[1] === z[1]; }); });
        });
        if (!opt.length) break;
        var q = opt[Math.floor(Math.random() * opt.length)];
        oplossing[q[0]][q[1]] = 0; leden.push(q); gedaan++;
      }
      var anker2 = leden[Math.floor(Math.random() * leden.length)];
      clueTekst[anker2[0]][anker2[1]] = "" + leden.length;
      gedaan += leden.length;
    });
  }

  function genHeyawake() {
    oplossing = leeg2(0);
    clueTekst = leeg2(""); cluePijl = leeg2(null);
    var kamers = partitie(Math.max(6, Math.floor(B * H / 12)));
    var zwart = {};
    for (var r = 0; r < H; r++) for (var c = 0; c < B; c++) {
      if (Math.random() < 0.22 && !buuren(r, c).some(function (q) { return zwart[idx(q[0], q[1])]; })) { zwart[idx(r, c)] = true; oplossing[r][c] = 1; }
    }
    // kies per kamer een wit anker met het aantal zwarte cellen
    var tel = {}, anker = {};
    for (r = 0; r < H; r++) for (c = 0; c < B; c++) { var g = kamers[r][c]; tel[g] = (tel[g] || 0) + (oplossing[r][c] === 1 ? 1 : 0); if (oplossing[r][c] === 0 && anker[g] == null) anker[g] = [r, c]; }
    arrKamer(kamers, anker, tel);
  }
  function arrKamer(kamers, anker, tel) {
    Object.keys(tel).forEach(function (g) {
      var a = anker[g]; if (!a) { // kamer zonder wit anker: maak een cel wit
        for (var r = 0; r < H; r++) for (var c = 0; c < B; c++) if (kamers[r][c] == g && oplossing[r][c] === 1) { oplossing[r][c] = 0; tel[g]--; a = [r, c]; break; }
      }
      if (a) clueTekst[a[0]][a[1]] = "" + tel[g];
    });
  }

  function genKuromasu() {
    oplossing = leeg2(0);
    clueTekst = leeg2(""); cluePijl = leeg2(null);
    var zwart = {};
    for (var r = 0; r < H; r++) for (var c = 0; c < B; c++) {
      if (Math.random() < 0.2 && !buuren(r, c).some(function (q) { return zwart[idx(q[0], q[1])]; })) { zwart[idx(r, c)] = true; oplossing[r][c] = 1; }
    }
    function zicht(r, c) {
      var n = 1;
      [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (d) {
        var rr = r + d[0], cc = c + d[1];
        while (inr(rr, cc) && oplossing[rr][cc] === 0) { n++; rr += d[0]; cc += d[1]; }
      });
      return n;
    }
    var aantal = Math.floor(B * H / 12);
    var geprobeerd = 0;
    while (aantal > 0 && geprobeerd++ < B * H * 2) {
      var rr = Math.floor(Math.random() * H), cc = Math.floor(Math.random() * B);
      if (oplossing[rr][cc] !== 0) continue;
      if (buuren(rr, cc).some(function (q) { return oplossing[q[0]][q[1]] === 1; })) continue;
      clueTekst[rr][cc] = "" + zicht(rr, cc);
      aantal--;
    }
  }

  function genTapa() {
    oplossing = leeg2(0);
    clueTekst = leeg2(""); cluePijl = leeg2(null);
    var zwart = {};
    for (var r = 0; r < H; r++) for (var c = 0; c < B; c++) {
      if (Math.random() < 0.28 && !buuren(r, c).some(function (q) { return zwart[idx(q[0], q[1])]; })) { zwart[idx(r, c)] = true; oplossing[r][c] = 1; }
    }
    // geen 2x2 zwart
    for (r = 0; r < H - 1; r++) for (var c2 = 0; c2 < B - 1; c2++) {
      var blok = oplossing[r][c2] + oplossing[r][c2 + 1] + oplossing[r + 1][c2] + oplossing[r + 1][c2 + 1];
      if (blok === 4) { oplossing[r][c2] = 0; }
    }
    var kandidaten = [];
    for (r = 1; r < H - 1; r++) for (var cc = 1; cc < B - 1; cc++) if (oplossing[r][cc] === 0 && !buur8(r, cc).some(function (q) { return oplossing[q[0]][q[1]] === 1; })) kandidaten.push([r, cc]);
    // schud
    for (var i = kandidaten.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = kandidaten[i]; kandidaten[i] = kandidaten[j]; kandidaten[j] = t; }
    kandidaten.slice(0, Math.floor(kandidaten.length / 3)).forEach(function (p) {
      var rond = buur8(p[0], p[1]);
      var opeenvolgend = rond.map(function (q) { return oplossing[q[0]][q[1]] === 1 ? 1 : 0; });
      var reeks = [], tellen = 0;
      for (var k = 0; k < opeenvolgend.length; k++) { if (opeenvolgend[k]) tellen++; else if (tellen) { reeks.push(tellen); tellen = 0; } }
      if (tellen) reeks.push(tellen);
      if (opeenvolgend[0] && opeenvolgend[opeenvolgend.length - 1] && reeks.length > 1) { reeks[0] += reeks[reeks.length - 1]; reeks.pop(); }
      if (reeks.length) clueTekst[p[0]][p[1]] = reeks.join("");
    });
  }

  function genShakashaka() {
    oplossing = leeg2(0);
    clueTekst = leeg2(""); cluePijl = leeg2(null);
    var vast = {};
    for (var r = 0; r < H; r++) for (var c = 0; c < B; c++) {
      if (Math.random() < 0.14 && !buuren(r, c).some(function (q) { return vast[idx(q[0], q[1])]; })) { vast[idx(r, c)] = true; oplossing[r][c] = 2; }
    }
    for (r = 0; r < H; r++) for (var c2 = 0; c2 < B; c2++) {
      if (oplossing[r][c2] === 0 && Math.random() < 0.32) oplossing[r][c2] = 1;
    }
    for (r = 0; r < H; r++) for (c2 = 0; c2 < B; c2++) {
      if (oplossing[r][c2] === 2) {
        var n = buren(r, c2).filter(function (q) { return oplossing[q[0]][q[1]] === 1; }).length;
        clueTekst[r][c2] = "" + n;
      }
    }
  }

  function genYajilin() {
    oplossing = leeg2(0);
    clueTekst = leeg2(""); cluePijl = leeg2(null);
    var zwart = {};
    for (var r = 0; r < H; r++) for (var c = 0; c < B; c++) {
      if (Math.random() < 0.16 && !buuren(r, c).some(function (q) { return zwart[idx(q[0], q[1])]; })) { zwart[idx(r, c)] = true; oplossing[r][c] = 1; }
    }
    var richtingen = [[-1, 0, "b"], [1, 0, "o"], [0, -1, "r"], [0, 1, "l"]];
    var aantal = Math.floor(B * H / 14);
    var poging = 0;
    while (aantal > 0 && poging++ < B * H * 3) {
      var rr = Math.floor(Math.random() * H), cc = Math.floor(Math.random() * B);
      if (oplossing[rr][cc] === 1) continue;
      var d = richtingen[Math.floor(Math.random() * 4)];
      var n = 0, x = rr + d[0], y = cc + d[1];
      while (inr(x, y)) { if (oplossing[x][y] === 1) n++; x += d[0]; y += d[1]; }
      clueTekst[rr][cc] = "" + n; cluePijl[rr][cc] = d[2];
      aantal--;
    }
  }

  function genereer() {
    if (MODE === "nurikabe") genNurikabe();
    else if (MODE === "heyawake") genHeyawake();
    else if (MODE === "kuromasu") genKuromasu();
    else if (MODE === "tapa") genTapa();
    else if (MODE === "shakashaka") genShakashaka();
    else genYajilin();
    slot = leeg2(0);
    for (var r = 0; r < H; r++) for (var c = 0; c < B; c++) {
      if (clueTekst[r][c] !== "") slot[r][c] = (MODE === "shakashaka" && oplossing[r][c] === 2) ? 2 : 1;
    }
  }

  function halfTeken(vak) {
    vak.style.background = "#fff";
    var h = document.createElement("div");
    h.style.cssText = "width:100%;height:100%;background:#111827;clip-path:polygon(0 0, 100% 0, 0 100%);";
    vak.appendChild(h);
  }

  function maakCel(r, c) {
    var vak = document.createElement("div");
    var st = bord[r][c];
    vak.style.cssText = "box-sizing:border-box;width:" + cel + "px;height:" + cel + "px;position:relative;border:1px solid #94a3b8;display:grid;place-items:center;cursor:pointer;user-select:none;";
    if (slot[r][c] === 2) { vak.style.background = "#111827"; vak.style.cursor = "default"; }
    else if (slot[r][c] === 1) { vak.style.background = "#fff"; vak.style.cursor = "default"; }
    else if (st === 1 && maxS === 2) vak.style.background = "#111827";
    else if (st === 2) vak.style.background = "#111827";
    else if (st === 1 && maxS === 3) halfTeken(vak);
    else vak.style.background = "#f8fafc";
    if (slot[r][c] === 1 || slot[r][c] === 2) {
      var t = document.createElement("span");
      t.style.cssText = "position:relative;z-index:2;font-size:" + (cel < 26 ? "0.55rem" : "0.75rem") + ";font-weight:700;color:" + (slot[r][c] === 2 ? "#fff" : "#111827") + ";";
      t.textContent = clueTekst[r][c];
      vak.appendChild(t);
    }
    if (cluePijl[r][c]) {
      var pijl = document.createElement("div");
      var rot = { b: 0, o: 180, l: 270, r: 90 }[cluePijl[r][c]];
      pijl.style.cssText = "position:absolute;top:1px;right:2px;width:0;height:0;border-left:5px solid transparent;border-right:5px solid transparent;border-top:8px solid #dc2626;transform:rotate(" + rot + "deg);";
      vak.appendChild(pijl);
    }
    if (!slot[r][c]) vak.addEventListener("click", function () { klik(r, c); });
    return vak;
  }

  function klik(r, c) {
    if (afgelopen) return;
    bord[r][c] = (bord[r][c] + 1) % maxS;
    zetten++;
    Speelhal.bezig(geteld());
    teken();
    var goed = true;
    for (var rr = 0; rr < H && goed; rr++) for (var cc = 0; cc < B; cc++) if (bord[rr][cc] !== oplossing[rr][cc]) { goed = false; break; }
    if (goed) {
      afgelopen = true;
      klad.textContent = "Opgelost!";
      Speelhal.klaar({ score: Math.max(0, B * H * 6 - Math.round((Date.now() - startTijd) / 1000)), tijdMs: Date.now() - startTijd, zetten: zetten, gewonnen: true, detail: "patroon klopt" });
    }
  }
  function geteld() { var n = 0; for (var r = 0; r < H; r++) for (var c = 0; c < B; c++) if (bord[r][c] === oplossing[r][c]) n++; return n; }

  function teken() {
    houder.innerHTML = "";
    var blok = document.createElement("div");
    blok.style.cssText = "display:grid;grid-template-columns:repeat(" + B + "," + cel + "px);";
    houder.appendChild(blok);
    for (var r = 0; r < H; r++) for (var c = 0; c < B; c++) blok.appendChild(maakCel(r, c));
  }

  var uitlegTxt = {
    nurikabe: "Klik om zee (zwart) te maken. Elk eiland heeft één cijfer met zijn grootte.",
    heyawake: "Klik om te zwart te maken. Het cijfer per kamer is het aantal zwarte vakjes.",
    kuromasu: "Klik om te zwart te maken. Het cijfer telt de zichtbare witte vakjes in vier richtingen.",
    tapa: "Klik om te zwart te maken. Een cijferreeks geeft de blokken zwarte vakjes eromheen.",
    shakashaka: "Klik om te wisselen: leeg, halve driehoek of vol. Zoek het patroon.",
    yajilin: "Klik om vakjes zwart te maken volgens de pijlen."
  };

  function nieuw() {
    afgelopen = false; startTijd = Date.now(); zetten = 0;
    genereer();
    bord = leeg2(0);
    klad.textContent = uitlegTxt[MODE] || "";
    Speelhal.bezig(0);
    teken();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
