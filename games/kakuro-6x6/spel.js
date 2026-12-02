// // Kakuro 6×6: Klein sommenkruiswoord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CFG = {"B": 6, "H": 6, "dichtheid": 0.34, "cel": 54};
  var B = CFG.B, H = CFG.H;
  var cel = CFG.cel || (B <= 6 ? 54 : B <= 8 ? 46 : 36);
  var zwart, oplossing, bord, gekozen = -1, afgelopen, startTijd, zetten;
  var hRuns, vRuns;

  var houder = document.createElement("div");
  houder.style.cssText = "display:inline-block;";
  vlak.appendChild(houder);
  var palet = document.createElement("div");
  palet.style.cssText = "display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin-top:10px;max-width:460px;";
  vlak.appendChild(palet);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Vul 1 tot 9 zodat elke rij en kolom zonder herhaling de som haalt.";
  vlak.appendChild(klad);

  function idx(r, c) { return r * B + c; }
  function wit(r, c) { return r >= 0 && c >= 0 && r < H && c < B && !zwart[idx(r, c)]; }

  function maakPatroon() {
    zwart = new Array(B * H).fill(false);
    var p = CFG.dichtheid || 0.34;
    for (var r = 0; r < H; r++) for (var c = 0; c < B; c++) {
      if (r === 0 || c === 0) { zwart[idx(r, c)] = true; continue; }
      if (Math.random() < p) zwart[idx(r, c)] = true;
    }
    // herhaal tot geen losse witte vakjes meer
    for (var stap = 0; stap < 40; stap++) {
      var veranderd = false;
      for (r = 1; r < H; r++) for (c = 1; c < B; c++) {
        if (zwart[idx(r, c)]) continue;
        var hl = 1; var cc = c - 1; while (cc >= 0 && wit(r, cc)) { hl++; cc--; }
        cc = c + 1; while (cc < B && wit(r, cc)) { hl++; cc++; }
        var vl = 1; var rr = r - 1; while (rr >= 0 && wit(rr, c)) { vl++; rr--; }
        rr = r + 1; while (rr < H && wit(rr, c)) { vl++; rr++; }
        if (hl < 2 && vl < 2) { zwart[idx(r, c)] = true; veranderd = true; }
      }
      if (!veranderd) break;
    }
  }

  function berekenRuns() {
    hRuns = []; vRuns = [];
    var r, c, cc;
    for (r = 0; r < H; r++) for (c = 0; c < B; c++) {
      if (!wit(r, c) || wit(r, c - 1)) continue;
      var run = []; cc = c; while (cc < B && wit(r, cc)) { run.push(idx(r, cc)); cc++; }
      if (run.length >= 2) hRuns.push({ cellen: run, som: 0, start: [r, c] });
    }
    for (c = 0; c < B; c++) for (r = 0; r < H; r++) {
      if (!wit(r, c) || wit(r - 1, c)) continue;
      var run2 = []; var rr = r; while (rr < H && wit(rr, c)) { run2.push(idx(rr, c)); rr++; }
      if (run2.length >= 2) vRuns.push({ cellen: run2, som: 0, start: [r, c] });
    }
  }

  function runVan(celIdx, richting) {
    var runs = richting === "h" ? hRuns : vRuns;
    for (var i = 0; i < runs.length; i++) if (runs[i].cellen.indexOf(celIdx) >= 0) return runs[i];
    return null;
  }

  function vul(seed) {
    var rand = mulberry(seed);
    var waarde = {}; // idx -> digit
    var stappen = [0];
    var witCellen = [];
    for (var r = 0; r < H; r++) for (var c = 0; c < B; c++) if (wit(r, c)) witCellen.push(idx(r, c));
    function kan(i, v) {
      var r = Math.floor(i / B), c = i % B;
      var cc = c - 1; while (cc >= 0 && wit(r, cc)) { if (waarde[idx(r, cc)] === v) return false; cc--; }
      cc = c + 1; while (cc < B && wit(r, cc)) { if (waarde[idx(r, cc)] === v) return false; cc++; }
      var rr = r - 1; while (rr >= 0 && wit(rr, c)) { if (waarde[idx(rr, c)] === v) return false; rr--; }
      rr = r + 1; while (rr < H && wit(rr, c)) { if (waarde[idx(rr, c)] === v) return false; rr++; }
      return true;
    }
    var orde = witCellen.slice();
    // eenvoudige heuristiek: minste buren eerst (korte runs)
    function bt(pos) {
      if (stappen[0] > 400000) throw "budget";
      if (pos >= orde.length) return true;
      var i = orde[pos];
      var vals = [1, 2, 3, 4, 5, 6, 7, 8, 9];
      for (var k = vals.length - 1; k > 0; k--) { var j = Math.floor(rand() * (k + 1)); var t = vals[k]; vals[k] = vals[j]; vals[j] = t; }
      for (k = 0; k < vals.length; k++) {
        stappen[0]++;
        if (kan(i, vals[k])) { waarde[i] = vals[k]; if (bt(pos + 1)) return true; delete waarde[i]; }
      }
      return false;
    }
    try { if (bt(0)) return waarde; } catch (e) { }
    return null;
  }
  function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  function genereer() {
    for (var poging = 0; poging < 30; poging++) {
      maakPatroon();
      berekenRuns();
      if (hRuns.length + vRuns.length < Math.floor(B * H / 5)) continue;
      var waarde = vul(poging * 7919 + 13);
      if (!waarde) continue;
      oplossing = new Array(B * H).fill(0);
      Object.keys(waarde).forEach(function (k) { oplossing[+k] = waarde[k]; });
      hRuns.forEach(function (run) { run.som = run.cellen.reduce(function (s, i) { return s + oplossing[i]; }, 0); });
      vRuns.forEach(function (run) { run.som = run.cellen.reduce(function (s, i) { return s + oplossing[i]; }, 0); });
      return true;
    }
    return false;
  }

  function maakCel(r, c) {
    var vak = document.createElement("div");
    vak.style.cssText = "box-sizing:border-box;width:" + cel + "px;height:" + cel + "px;display:grid;place-items:center;position:relative;border:1px solid #94a3b8;";
    if (zwart[idx(r, c)]) {
      vak.style.background = "#334155";
      var hs = null, vs = null;
      hRuns.forEach(function (run) { if (run.start[0] === r && run.start[1] - 1 === c) hs = run.som; });
      vRuns.forEach(function (run) { if (run.start[1] === c && run.start[0] - 1 === r) vs = run.som; });
      vak.style.backgroundImage = "linear-gradient(to top right, transparent 48%, #94a3b8 49%, #94a3b8 51%, transparent 52%)";
      if (hs != null) { var a = document.createElement("span"); a.style.cssText = "position:absolute;left:3px;bottom:1px;font-size:" + (cel < 40 ? "0.55rem" : "0.7rem") + ";color:#fff;"; a.textContent = hs; vak.appendChild(a); }
      if (vs != null) { var b = document.createElement("span"); b.style.cssText = "position:absolute;right:3px;top:1px;font-size:" + (cel < 40 ? "0.55rem" : "0.7rem") + ";color:#fff;"; b.textContent = vs; vak.appendChild(b); }
      return vak;
    }
    var v = bord[idx(r, c)];
    vak.style.background = gekozen === idx(r, c) ? "#dbeafe" : "#fff";
    vak.style.cursor = "pointer";
    vak.style.fontWeight = "700";
    vak.style.fontSize = (cel < 40 ? "0.85rem" : "1.05rem");
    if (v) vak.textContent = v;
    // dubbele waarde in run rood
    if (v) {
      var dubbel = false;
      var hh = runVan(idx(r, c), "h"), vv = runVan(idx(r, c), "v");
      if (hh && hh.cellen.filter(function (i) { return oplossing.length && bord[i] === v; }).length > 1) dubbel = true;
      if (vv && vv.cellen.filter(function (i) { return bord[i] === v; }).length > 1) dubbel = true;
      if (dubbel) vak.style.color = "#dc2626";
    }
    vak.addEventListener("click", function () { gekozen = idx(r, c); teken(); });
    return vak;
  }

  function teken() {
    houder.innerHTML = "";
    var blok = document.createElement("div");
    blok.style.cssText = "display:grid;grid-template-columns:repeat(" + B + "," + cel + "px);";
    houder.appendChild(blok);
    for (var r = 0; r < H; r++) for (var c = 0; c < B; c++) blok.appendChild(maakCel(r, c));
    palet.innerHTML = "";
    for (var i = 1; i <= 9; i++) {
      (function (val) {
        var kn = document.createElement("button");
        kn.type = "button"; kn.className = "knopje klein";
        kn.style.cssText = "min-width:34px;min-height:34px;font-weight:700;";
        kn.textContent = val;
        kn.addEventListener("click", function () { plaats(val); });
        palet.appendChild(kn);
      })(i);
    }
    var wis = document.createElement("button");
    wis.type = "button"; wis.className = "knopje klein"; wis.style.cssText = "min-width:34px;min-height:34px;";
    wis.textContent = "Wissen";
    wis.addEventListener("click", function () { plaats(0); });
    palet.appendChild(wis);
  }
  function plaats(v) {
    if (afgelopen || gekozen < 0 || zwart[gekozen]) return;
    bord[gekozen] = v; zetten++;
    Speelhal.bezig(gevuld());
    teken(); controleer();
  }
  function gevuld() { var n = 0; for (var i = 0; i < bord.length; i++) if (bord[i]) n++; return n; }
  function controleer() {
    var alle = hRuns.concat(vRuns);
    var klaar = true;
    for (var i = 0; i < alle.length; i++) {
      var run = alle[i], som = 0, gezien = {}, dubbel = false, leeg = false;
      run.cellen.forEach(function (ix) { var v = bord[ix]; if (!v) leeg = true; else { som += v; if (gezien[v]) dubbel = true; gezien[v] = true; } });
      if (leeg || dubbel || som !== run.som) { klaar = false; break; }
    }
    if (klaar) {
      afgelopen = true;
      klad.textContent = "Alle sommen kloppen!";
      Speelhal.klaar({ score: Math.max(0, B * H * 10 - Math.round((Date.now() - startTijd) / 1000)), tijdMs: Date.now() - startTijd, zetten: zetten, gewonnen: true, detail: "kakuro opgelost" });
    }
  }

  function nieuw() {
    afgelopen = false; startTijd = Date.now(); zetten = 0; gekozen = -1;
    if (!genereer()) { klad.textContent = "Kon geen bord maken; probeer Opnieuw."; return; }
    bord = new Array(B * H).fill(0);
    Speelhal.bezig(0);
    teken();
  }
  document.addEventListener("keydown", function (e) {
    var k = e.key;
    if (afgelopen || gekozen < 0) return;
    var r = Math.floor(gekozen / B), c = gekozen % B;
    if (k === "ArrowUp") { while (r > 1) { r--; if (wit(r, c)) break; } gekozen = idx(r, c); teken(); return; }
    if (k === "ArrowDown") { while (r < H - 1) { r++; if (wit(r, c)) break; } gekozen = idx(r, c); teken(); return; }
    if (k === "ArrowLeft") { while (c > 1) { c--; if (wit(r, c)) break; } gekozen = idx(r, c); teken(); return; }
    if (k === "ArrowRight") { while (c < B - 1) { c++; if (wit(r, c)) break; } gekozen = idx(r, c); teken(); return; }
    if (k === "Backspace" || k === "Delete") { plaats(0); return; }
    if (/^[1-9]$/.test(k)) plaats(parseInt(k, 10));
  });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
