// // Sudoku 7×7: Zeven bij zeven, blokken van 3 en 4.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CFG = {"N": 7, "region": [[2, 2, 2, 6, 6, 6, 6], [2, 2, 6, 6, 4, 6, 4], [2, 2, 1, 4, 4, 4, 4], [1, 1, 1, 1, 5, 5, 4], [0, 1, 1, 5, 5, 5, 5], [0, 0, 0, 3, 5, 3, 3], [0, 0, 0, 3, 3, 3, 3]], "base": [[5, 4, 3, 1, 0, 2, 6], [6, 0, 5, 3, 1, 4, 2], [1, 2, 4, 0, 3, 6, 5], [2, 1, 0, 5, 6, 3, 4], [4, 3, 6, 2, 5, 1, 0], [3, 5, 2, 6, 4, 0, 1], [0, 6, 1, 4, 2, 5, 3]], "symbols": ["1", "2", "3", "4", "5", "6", "7"], "givens": 22, "cel": 46};
  var N = CFG.N;
  var SYM = CFG.symbols;
  var donker = !!CFG.dark;
  var kleuren = !!CFG.kleuren;
  var cel = CFG.cel || (N <= 4 ? 56 : N <= 6 ? 50 : N <= 7 ? 46 : N <= 9 ? 40 : N <= 12 ? 28 : 24);
  var rand = !!(CFG.towers || CFG.littlekiller);

  var oplossing, bord, gegeven, gekozen = -1, afgelopen, startTijd, zetten, beurt, ronde, hints;
  var regioVlak, kooien = null, kooiVan = null, thermo = null, renban = null, arrow = null;
  var oddEven = null, kropkiH = null, kropkiV = null, rondeGiften = [];

  var houder = document.createElement("div");
  houder.style.cssText = "display:inline-block;position:relative;" +
    (donker ? "background:#0b1220;padding:10px;border-radius:14px;" : "");
  vlak.appendChild(houder);
  var palet = document.createElement("div");
  palet.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:10px;max-width:520px;";
  vlak.appendChild(palet);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  // ---- oplossing ----
  function basisBoxed() {
    var g = [];
    for (var r = 0; r < N; r++) { g.push([]); for (var c = 0; c < N; c++) g[r].push(((r * CFG.boxW) + Math.floor(r / CFG.boxH) + c) % N); }
    return g;
  }
  function permuteer(g) {
    var p = [], i, j, t;
    for (i = 0; i < N; i++) p.push(i);
    for (i = N - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = p[i]; p[i] = p[j]; p[j] = t; }
    for (r = 0; r < N; r++) for (var c = 0; c < N; c++) g[r][c] = p[g[r][c]];
    return g;
  }
  var r;
  function wissel(g) {
    var bh = CFG.boxH, bw = CFG.boxW, k, b, i, j, t, x, y, r2;
    for (k = 0; k < 40; k++) { b = Math.floor(Math.random() * (N / bh)); i = b * bh + Math.floor(Math.random() * bh); j = b * bh + Math.floor(Math.random() * bh); t = g[i]; g[i] = g[j]; g[j] = t; }
    for (k = 0; k < 20; k++) { var b1 = Math.floor(Math.random() * (N / bh)), b2 = Math.floor(Math.random() * (N / bh)); for (x = 0; x < bh; x++) { t = g[b1 * bh + x]; g[b1 * bh + x] = g[b2 * bh + x]; g[b2 * bh + x] = t; } }
    for (k = 0; k < 40; k++) { var c1 = Math.floor(Math.random() * (N / bw)); i = c1 * bw + Math.floor(Math.random() * bw); j = c1 * bw + Math.floor(Math.random() * bw); for (y = 0; y < N; y++) { t = g[y][i]; g[y][i] = g[y][j]; g[y][j] = t; } }
    for (k = 0; k < 20; k++) { var s1 = Math.floor(Math.random() * (N / bw)), s2 = Math.floor(Math.random() * (N / bw)); for (y = 0; y < N; y++) for (x = 0; x < bw; x++) { t = g[y][s1 * bw + x]; g[y][s1 * bw + x] = g[y][s2 * bw + x]; g[y][s2 * bw + x] = t; } }
    return g;
  }
  function bouwOplossing() {
    var g;
    if (CFG.region) { g = CFG.base.map(function (row) { return row.slice(); }); }
    else {
      g = basisBoxed(); permuteer(g); wissel(g);
      if (CFG.boxH === CFG.boxW && Math.random() < 0.5) {
        var tg = [];
        for (var c = 0; c < N; c++) { tg.push([]); for (var rr = 0; rr < N; rr++) tg[c].push(g[rr][c]); }
        g = tg;
      }
      permuteer(g);
    }
    return g;
  }
  function regio(r, c) { return CFG.region ? CFG.region[r][c] : Math.floor(r / CFG.boxH) * (N / CFG.boxW) + Math.floor(c / CFG.boxW); }

  function bouwRegioVlak() {
    regioVlak = [];
    for (var r = 0; r < N; r++) { regioVlak.push([]); for (var c = 0; c < N; c++) regioVlak[r].push(regio(r, c)); }
  }

  // ---- markeringen uit de oplossing ----
  function buren(r, c) {
    var u = [];
    if (r > 0) u.push([r - 1, c]);
    if (r < N - 1) u.push([r + 1, c]);
    if (c > 0) u.push([r, c - 1]);
    if (c < N - 1) u.push([r, c + 1]);
    return u;
  }
  function maakKooien(maxGrootte) {
    var gebruikt = [], r, c, i;
    for (r = 0; r < N; r++) { gebruikt.push([]); for (c = 0; c < N; c++) gebruikt[r].push(false); }
    kooien = []; kooiVan = [];
    for (r = 0; r < N; r++) { kooiVan.push([]); for (c = 0; c < N; c++) kooiVan[r].push(-1); }
    for (r = 0; r < N; r++) for (c = 0; c < N; c++) {
      if (gebruikt[r][c]) continue;
      var leden = [[r, c]]; gebruikt[r][c] = true;
      var doel = 1 + Math.floor(Math.random() * maxGrootte);
      var stappen = 0;
      while (leden.length < doel && stappen < 60) {
        stappen++;
        var anker = leden[Math.floor(Math.random() * leden.length)];
        var opties = buren(anker[0], anker[1]).filter(function (p) { return !gebruikt[p[0]][p[1]]; });
        if (!opties.length) continue;
        var k = opties[Math.floor(Math.random() * opties.length)];
        gebruikt[k[0]][k[1]] = true; leden.push(k);
      }
      var som = 0;
      leden.forEach(function (p) { som += oplossing[p[0]][p[1]] + 1; });
      var idx = kooien.length;
      kooien.push({ leden: leden, som: som });
      leden.forEach(function (p) { kooiVan[p[0]][p[1]] = idx; });
    }
  }
  function maakThermo() {
    thermo = [];
    var pogingen = N * 2;
    while (thermo.length < N && pogingen-- > 0) {
      var r = Math.floor(Math.random() * N), c = Math.floor(Math.random() * N);
      var pad = [[r, c]], vorige = null, stappen = 0;
      while (pad.length < 4 && stappen++ < 20) {
        var laatste = pad[pad.length - 1];
        var opties = buren(laatste[0], laatste[1]).filter(function (p) {
          if (vorige && p[0] === vorige[0] && p[1] === vorige[1]) return false;
          return oplossing[p[0]][p[1]] > oplossing[laatste[0]][laatste[1]];
        });
        if (!opties.length) break;
        var k = opties[Math.floor(Math.random() * opties.length)];
        vorige = laatste; pad.push(k);
      }
      if (pad.length >= 3) thermo.push(pad);
    }
  }
  function maakRenban() {
    renban = [];
    var pogingen = N * 2;
    while (renban.length < N && pogingen-- > 0) {
      var r = Math.floor(Math.random() * N), c = Math.floor(Math.random() * N);
      var d = Math.random() < 0.5;
      var pad = [], waarden = {}, ok = true, stappen = 0;
      while (pad.length < 3 + Math.floor(Math.random() * 2) && stappen++ < 10) {
        var rr = d ? r : r + pad.length;
        var cc = d ? c + pad.length : c;
        if (rr >= N || cc >= N) { ok = false; break; }
        var w = oplossing[rr][cc];
        if (waarden[w]) { ok = false; break; }
        waarden[w] = true; pad.push([rr, cc]);
      }
      if (ok && pad.length >= 3) renban.push(pad);
    }
  }
  function maakArrow() {
    arrow = [];
    var pogingen = N * 2;
    while (arrow.length < Math.max(2, Math.floor(N / 2)) && pogingen-- > 0) {
      var r = Math.floor(Math.random() * N), c = Math.floor(Math.random() * N);
      var pad = [], som = 0, stappen = 0, vorige = null;
      while (pad.length < 3 && stappen++ < 10) {
        var laatste = vorige || [r, c];
        var opties = buren(laatste[0], laatste[1]).filter(function (p) {
          return !(pad.length && pad[0][0] === p[0] && pad[0][1] === p[1]);
        });
        if (!opties.length) break;
        var k = opties[Math.floor(Math.random() * opties.length)];
        vorige = k; pad.push(k); som += oplossing[k[0]][k[1]] + 1;
      }
      if (pad.length === 3) arrow.push({ kop: [r, c], som: som + oplossing[r][c] + 1, staart: pad });
    }
  }
  function maakOddEven(soort) {
    oddEven = [];
    var aantal = Math.floor(N * N / 4);
    for (var i = 0; i < aantal; i++) {
      var r = Math.floor(Math.random() * N), c = Math.floor(Math.random() * N);
      var w = oplossing[r][c] + 1;
      if (soort === "oneven" && w % 2 === 1) oddEven.push([r, c]);
      if (soort === "even" && w % 2 === 0) oddEven.push([r, c]);
    }
  }
  function maakKropki(metRatio) {
    kropkiH = []; kropkiV = [];
    for (var r = 0; r < N; r++) { kropkiH.push([]); kropkiV.push([]); for (var c = 0; c < N; c++) { kropkiH[r].push(0); kropkiV[r].push(0); } }
    for (r = 0; r < N; r++) for (c = 0; c < N; c++) {
      if (c + 1 < N) { var a = oplossing[r][c] + 1, b = oplossing[r][c + 1] + 1; if (Math.abs(a - b) === 1) kropkiH[r][c] = 1; else if (metRatio && (a === 2 * b || b === 2 * a)) kropkiH[r][c] = 2; }
      if (r + 1 < N) { var d = oplossing[r][c] + 1, e = oplossing[r + 1][c] + 1; if (Math.abs(d - e) === 1) kropkiV[r][c] = 1; else if (metRatio && (d === 2 * e || e === 2 * d)) kropkiV[r][c] = 2; }
    }
  }
  function zicht(reeks) {
    var n = 0, hoog = 0;
    for (var i = 0; i < reeks.length; i++) if (reeks[i] > hoog) { hoog = reeks[i]; n++; }
    return n;
  }
  function maakTowers() { /* numbers berekend in randTekst */ }
  function maakLittleKiller() { /* in randTekst */ }

  // ---- bord opbouwen ----
  function randTekst(r, c, kol) {
    var n = N;
    if (CFG.towers) {
      if (r === 0 && c > 0 && c <= n) { var kol_ = []; for (var i = 0; i < n; i++) kol_.push(oplossing[i][c - 1] + 1); return "" + zicht(kol_); }
      if (r === kol - 1 && c > 0 && c <= n) { var k2 = []; for (i = n - 1; i >= 0; i--) k2.push(oplossing[i][c - 1] + 1); return "" + zicht(k2); }
      if (c === 0 && r > 0 && r <= n) { var rw = []; for (i = 0; i < n; i++) rw.push(oplossing[r - 1][i] + 1); return "" + zicht(rw); }
      if (c === kol - 1 && r > 0 && r <= n) { var rw2 = []; for (i = n - 1; i >= 0; i--) rw2.push(oplossing[r - 1][i] + 1); return "" + zicht(rw2); }
      return "";
    }
    if (CFG.littlekiller) {
      // sommen van de diagonalen (richting ↘ en ↙) buiten het bord
      function diagSom(stapel) { var s = 0; stapel.forEach(function (p) { s += oplossing[p[0]][p[1]] + 1; }); return s; }
      if (r === 0 && c > 0 && c <= n) {
        var diag = [], x = n - 1, y = c - 1; while (x >= 0 && y >= 0) { diag.push([x, y]); x--; y--; }
        return diag.length >= 2 ? "" + diagSom(diag) : "";
      }
      if (c === 0 && r > 0 && r <= n) {
        var diag2 = [], x2 = n - (r - 1) - 1, y2 = 0; while (x2 >= 0 && y2 < n) { diag2.push([x2, y2]); x2--; y2++; }
        return diag2.length >= 2 ? "" + diagSom(diag2) : "";
      }
      return "";
    }
    return "";
  }

  function conflicten() {
    var slecht = {};
    function keur(cellen) {
      var gezien = {};
      cellen.forEach(function (p) {
        var v = bord[p[0]][p[1]];
        if (v < 0) return;
        if (gezien[v] != null) { slecht[p[0] * N + p[1]] = 1; slecht[gezien[v]] = 1; }
        else gezien[v] = p[0] * N + p[1];
      });
    }
    var r, c, i;
    for (r = 0; r < N; r++) { var rij = []; for (c = 0; c < N; c++) rij.push([r, c]); keur(rij); }
    for (c = 0; c < N; c++) { var kols = []; for (r = 0; r < N; r++) kols.push([r, c]); keur(kols); }
    var groepen = {};
    for (r = 0; r < N; r++) for (c = 0; c < N; c++) { var g = regioVlak[r][c]; (groepen[g] = groepen[g] || []).push([r, c]); }
    Object.keys(groepen).forEach(function (k) { keur(groepen[k]); });
    return slecht;
  }

  function maakCel(R, C, slecht) {
    var vak = document.createElement("div");
    var v = bord[R][C];
    var gegevenVak = gegeven[R][C];
    var bg = donker ? "#1f2937" : "#fff";
    if (gegeven[R][C]) bg = donker ? "#111827" : "#eef1f9";
    if (oddEven && oddEven.some(function (p) { return p[0] === R && p[1] === C; })) bg = donker ? "#3f2d0f" : "#fde68a";
    if (arrow) arrow.forEach(function (a) { if (a.staart.some(function (p) { return p[0] === R && p[1] === C; })) bg = donker ? "#1e3a5f" : "#dbeafe"; });
    if (thermo) thermo.forEach(function (p) { if (p.some(function (q) { return q[0] === R && q[1] === C; })) bg = donker ? "#3b1414" : "#fee2e2"; });
    if (renban) renban.forEach(function (p, gi) { if (p.some(function (q) { return q[0] === R && q[1] === C; })) bg = ["#e0e7ff", "#dcfce7", "#fae8ff", "#ffedd5"][gi % 4]; });
    if (kooiVan) { /* kooien krijgen lichte tint */ var kk = kooiVan[R][C]; if (!donker) bg = ["#f1f5f9", "#eef2ff", "#ecfeff", "#fef9c3", "#f0fdf4"][kk % 5]; else bg = "#1f2937"; }
    if (gekozen === R * N + C) bg = donker ? "#1d4ed8" : "#dbeafe";
    if (slecht[R * N + C]) bg = "#fecaca";
    var randkleur = donker ? "#374151" : "#cbd5e1";
    vak.style.cssText = "width:" + cel + "px;height:" + cel + "px;box-sizing:border-box;display:grid;place-items:center;" +
      "border:1px solid " + randkleur + ";background:" + bg + ";cursor:pointer;user-select:none;position:relative;" +
      "font-weight:" + (gegevenVak ? "700" : "600") + ";font-size:" + (cel < 30 ? "0.7rem" : "1.15rem") + ";" +
      "color:" + (donker ? (gegevenVak ? "#e5e7eb" : "#93c5fd") : (gegevenVak ? "#111827" : "#1d4ed8")) + ";";
    if (kleuren && v >= 0) {
      var blok = document.createElement("div");
      blok.style.cssText = "width:60%;height:60%;border-radius:5px;background:" + SYM[v] + ";";
      vak.appendChild(blok);
    } else if (v >= 0) {
      vak.textContent = SYM[v];
    }
    if (arrow) arrow.forEach(function (a) { if (a.kop[0] === R && a.kop[1] === C) { var ring = document.createElement("div"); ring.style.cssText = "position:absolute;inset:12%;border:2px solid #7c3aed;border-radius:50%;"; vak.appendChild(ring); } });
    if (kooien) {
      var k2 = kooien[kooiVan[R][C]];
      var isAnker = k2.leden.every(function (p) { return p[0] > R || (p[0] === R && p[1] >= C); });
      if (isAnker) { var lab = document.createElement("span"); lab.style.cssText = "position:absolute;top:1px;left:2px;font-size:" + (cel < 30 ? "0.5rem" : "0.6rem") + ";color:" + (donker ? "#fca5a5" : "#b91c1c") + ";font-weight:700;"; lab.textContent = k2.som; vak.appendChild(lab); }
    }
    if (arrow) arrow.forEach(function (a) { if (a.kop[0] === R && a.kop[1] === C) { var s2 = document.createElement("span"); s2.style.cssText = "position:absolute;bottom:1px;left:2px;font-size:0.55rem;color:#7c3aed;font-weight:700;"; s2.textContent = a.som; vak.appendChild(s2); } });
    vak.addEventListener("click", function () { gekozen = R * N + C; teken(); });
    return vak;
  }

  function teken() {
    var slecht = conflicten();
    houder.innerHTML = "";
    var kol = N + (rand ? 2 : 0);
    var blok = document.createElement("div");
    blok.style.cssText = "display:grid;grid-template-columns:repeat(" + kol + "," + cel + "px);position:relative;";
    houder.appendChild(blok);
    for (var rr = 0; rr < kol; rr++) for (var cc = 0; cc < kol; cc++) {
      var opRand = rand && (rr === 0 || cc === 0 || rr === kol - 1 || cc === kol - 1);
      if (opRand) {
        var b = document.createElement("div");
        b.style.cssText = "width:" + cel + "px;height:" + cel + "px;display:grid;place-items:center;font-size:" + (cel < 30 ? "0.6rem" : "0.8rem") + ";color:" + (donker ? "#9ca3af" : "#6b7280") + ";";
        b.textContent = randTekst(rr, cc, kol);
        blok.appendChild(b);
      } else blok.appendChild(maakCel(rr - (rand ? 1 : 0), cc - (rand ? 1 : 0), slecht));
    }
    // kropki-stippen
    if (kropkiH) {
      for (var r3 = 0; r3 < N; r3++) for (var c3 = 0; c3 < N; c3++) {
        var off = rand ? 1 : 0;
        if (c3 + 1 < N && kropkiH[r3][c3]) {
          var d = document.createElement("div");
          var kleurD = kropkiH[r3][c3] === 1 ? "#fff" : "#111827";
          d.style.cssText = "position:absolute;width:" + (cel * 0.28) + "px;height:" + (cel * 0.28) + "px;border-radius:50%;" +
            "background:" + kleurD + ";border:1px solid #94a3b8;left:" + ((c3 + 1 + off) * cel - cel * 0.14) + "px;top:" + ((r3 + off) * cel + cel / 2 - cel * 0.14) + "px;";
          houder.appendChild(d);
        }
        if (r3 + 1 < N && kropkiV[r3][c3]) {
          var d2 = document.createElement("div");
          var kleurD2 = kropkiV[r3][c3] === 1 ? "#fff" : "#111827";
          d2.style.cssText = "position:absolute;width:" + (cel * 0.28) + "px;height:" + (cel * 0.28) + "px;border-radius:50%;" +
            "background:" + kleurD2 + ";border:1px solid #94a3b8;top:" + ((r3 + 1 + off) * cel - cel * 0.14) + "px;left:" + ((c3 + off) * cel + cel / 2 - cel * 0.14) + "px;";
          houder.appendChild(d2);
        }
      }
    }
    // palet
    palet.innerHTML = "";
    for (var i = 0; i < N; i++) {
      (function (val) {
        var kn = document.createElement("button");
        kn.type = "button"; kn.className = "knopje klein";
        kn.style.cssText = "min-width:38px;min-height:38px;font-size:1rem;font-weight:700;";
        if (kleuren) { kn.textContent = " "; kn.style.background = SYM[val]; kn.style.color = "#000"; }
        else kn.textContent = SYM[val];
        kn.addEventListener("click", function () { zet(val); });
        palet.appendChild(kn);
      })(i);
    }
    var wis = document.createElement("button");
    wis.type = "button"; wis.className = "knopje klein";
    wis.style.cssText = "min-width:38px;min-height:38px;";
    wis.textContent = "Wissen";
    wis.addEventListener("click", function () { zet(-1); });
    palet.appendChild(wis);
    if (CFG.tips) {
      var tip = document.createElement("button");
      tip.type = "button"; tip.className = "knopje klein"; tip.style.cssText = "min-width:38px;min-height:38px;";
      tip.textContent = "Tip";
      tip.addEventListener("click", geefTip);
      palet.appendChild(tip);
    }
  }

  function zet(val) {
    if (afgelopen || gekozen < 0) return;
    var R = Math.floor(gekozen / N), C = gekozen % N;
    if (gegeven[R][C]) return;
    if (bord[R][C] === val) return;
    bord[R][C] = val; zetten++;
    if (CFG.samen) { beurt = 1 - beurt; klad.textContent = "Speler " + (beurt + 1) + " is aan zet."; }
    Speelhal.bezig(gevuld());
    teken();
    var vol = bord.every(function (row) { return row.every(function (x) { return x >= 0; }); });
    if (vol) {
      var goed = bord.every(function (row, rr) { return row.every(function (x, cc) { return x === oplossing[rr][cc]; }); });
      if (goed) win();
      else klad.textContent = "Alles is gevuld, maar er zitten nog fouten in.";
    }
  }
  function geefTip() {
    if (afgelopen) return;
    var leeg = [];
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) if (bord[r][c] < 0) leeg.push([r, c]);
    if (!leeg.length) return;
    var k = leeg[Math.floor(Math.random() * leeg.length)];
    bord[k[0]][k[1]] = oplossing[k[0]][k[1]];
    hints++; zetten++;
    gekozen = k[0] * N + k[1];
    teken();
    if (bord.every(function (row, rr) { return row.every(function (x, cc) { return x === oplossing[rr][cc]; }); })) win();
  }
  function gevuld() {
    var n = 0;
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) if (bord[r][c] >= 0) n++;
    return n;
  }

  function win() {
    if (CFG.estafette && ronde < CFG.estafette.length - 1) {
      ronde++;
      klad.textContent = "Ronde " + (ronde + 1) + " van " + CFG.estafette.length + " — meer lege vakjes.";
      nieuwBord(CFG.estafette[ronde]);
      return;
    }
    afgelopen = true;
    klad.textContent = "Opgelost!";
    var sec = Math.round((Date.now() - startTijd) / 1000);
    Speelhal.bezig(N * N);
    Speelhal.klaar({ score: Math.max(0, N * N * 12 - sec) + (CFG.samen ? 0 : 0), tijdMs: Date.now() - startTijd, zetten: zetten, gewonnen: true, detail: "ingevuld in " + sec + " s" + (hints ? " (" + hints + " tips)" : "") });
  }

  function nieuwBord(giften) {
    oplossing = bouwOplossing();
    bouwRegioVlak();
    bord = []; gegeven = [];
    for (var r = 0; r < N; r++) { bord.push([]); gegeven.push([]); for (var c = 0; c < N; c++) { bord[r].push(-1); gegeven[r].push(false); } }
    // giften plaatsen
    var alle = [];
    for (r = 0; r < N; r++) for (var c = 0; c < N; c++) alle.push([r, c]);
    for (var i = alle.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = alle[i]; alle[i] = alle[j]; alle[j] = t; }
    for (i = 0; i < giften && i < alle.length; i++) { bord[alle[i][0]][alle[i][1]] = oplossing[alle[i][0]][alle[i][1]]; gegeven[alle[i][0]][alle[i][1]] = true; }
    if (CFG.cages) maakKooien(CFG.cages);
    if (CFG.thermo) maakThermo();
    if (CFG.renban) maakRenban();
    if (CFG.arrow) maakArrow();
    if (CFG.odd) maakOddEven("oneven");
    if (CFG.even) maakOddEven("even");
    if (CFG.kropki) maakKropki(!!CFG.ratio);
    gekozen = -1;
  }

  function nieuw() {
    afgelopen = false; startTijd = Date.now(); zetten = 0; hints = 0; beurt = 0; ronde = 0;
    rondeGiften = CFG.estafette || null;
    klad.textContent = CFG.samen ? "Speler 1 is aan zet. Vul samen het bord." : "Vul de lege vakjes. Tik een vakje en dan een cijfer, of typ.";
    nieuwBord(CFG.estafette ? CFG.estafette[0] : CFG.givens);
    Speelhal.bezig(0);
    teken();
  }

  // toetsenbord
  document.addEventListener("keydown", function (e) {
    var k = e.key;
    if (k === "ArrowUp" || k === "ArrowDown" || k === "ArrowLeft" || k === "ArrowRight") {
      if (gekozen < 0) gekozen = 0;
      var R = Math.floor(gekozen / N), C = gekozen % N;
      if (k === "ArrowUp" && R > 0) R--;
      if (k === "ArrowDown" && R < N - 1) R++;
      if (k === "ArrowLeft" && C > 0) C--;
      if (k === "ArrowRight" && C < N - 1) C++;
      gekozen = R * N + C; teken(); return;
    }
    if (k === "Backspace" || k === "Delete" || k === "0") { zet(-1); return; }
    if (k === " ") { var leeg = []; for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) if (bord[r][c] < 0) leeg.push(r * N + c); if (leeg.length) { gekozen = leeg[0]; teken(); } return; }
    var val = -1;
    for (var i2 = 0; i2 < N; i2++) {
      var s2 = "" + SYM[i2];
      if (/^[a-zA-Z]$/.test(s2) && s2.toLowerCase() === k.toLowerCase()) { val = i2; break; }
      if (s2 === k) { val = i2; break; }
    }
    if (val >= 0) zet(val);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
