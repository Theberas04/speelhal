// // Fillomino groot: Grote gebieden van gelijke grootte.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CFG = {"B": 12, "H": 12, "cel": 40};
  var B = CFG.B, H = CFG.H;
  var cel = CFG.cel || 46;
  var nummer, gegeven, bord, gekozen = -1, afgelopen, startTijd, zetten;

  var houder = document.createElement("div");
  houder.style.cssText = "display:inline-block;";
  vlak.appendChild(houder);
  var palet = document.createElement("div");
  palet.style.cssText = "display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin-top:10px;max-width:420px;";
  vlak.appendChild(palet);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Vul cijfers zodat elk gebied van gelijke cijfers precies zo groot is als het cijfer.";
  vlak.appendChild(klad);
  var meld = document.createElement("p");
  meld.className = "klaar-melding";
  vlak.appendChild(meld);

  function idx(r, c) { return r * B + c; }
  function buren(r, c) { var u = []; [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (d) { var rr = r + d[0], cc = c + d[1]; if (rr >= 0 && cc >= 0 && rr < H && cc < B) u.push([rr, cc]); }); return u; }

  function genereer() {
    nummer = []; gegeven = [];
    for (var r = 0; r < H; r++) { nummer.push([]); gegeven.push([]); for (var c = 0; c < B; c++) { nummer[r].push(0); gegeven[r].push(false); } }
    var used = []; for (r = 0; r < H; r++) { used.push([]); for (c = 0; c < B; c++) used[r].push(false); }
    var cellen = [];
    for (r = 0; r < H; r++) for (c = 0; c < B; c++) cellen.push([r, c]);
    for (var i = cellen.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = cellen[i]; cellen[i] = cellen[j]; cellen[j] = t; }
    cellen.forEach(function (p) {
      if (used[p[0]][p[1]]) return;
      var doel = 1 + Math.floor(Math.random() * 5);
      var leden = [p]; used[p[0]][p[1]] = true;
      var stappen = 0;
      while (leden.length < doel && stappen++ < 60) {
        var anker = leden[Math.floor(Math.random() * leden.length)];
        var opt = buren(anker[0], anker[1]).filter(function (q) { return !used[q[0]][q[1]]; });
        if (!opt.length) continue;
        var q = opt[Math.floor(Math.random() * opt.length)]; used[q[0]][q[1]] = true; leden.push(q);
      }
      leden.forEach(function (m) { nummer[m[0]][m[1]] = leden.length; });
    });
    // giften
    for (r = 0; r < H; r++) for (c = 0; c < B; c++) if (Math.random() < 0.32) gegeven[r][c] = true;
  }

  function maakCel(r, c) {
    var vak = document.createElement("div");
    var v = bord[idx(r, c)];
    var bg = gegeven[r][c] ? "#eef1f9" : "#fff";
    if (gegeven[r][c]) { var n = nummer[r][c]; bg = ["", "#dbeafe", "#dcfce7", "#fef9c3", "#fae8ff", "#ffedd5"][n] || "#eef1f9"; }
    if (gekozen === idx(r, c)) bg = "#bfdbfe";
    vak.style.cssText = "box-sizing:border-box;width:" + cel + "px;height:" + cel + "px;border:1px solid #cbd5e1;display:grid;place-items:center;cursor:pointer;user-select:none;font-weight:700;font-size:" + (cel < 30 ? "0.8rem" : "1.05rem") + ";background:" + bg + ";color:" + (gegeven[r][c] ? "#111827" : "#1d4ed8") + ";";
    if (v) vak.textContent = v;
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
        kn.type = "button"; kn.className = "knopje klein"; kn.style.cssText = "min-width:34px;min-height:34px;font-weight:700;";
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
    if (afgelopen || gekozen < 0 || gegeven[Math.floor(gekozen / B)][gekozen % B]) return;
    bord[gekozen] = v; zetten++;
    Speelhal.bezig(gevuld()); teken(); controleer();
  }
  function gevuld() { var n = 0; for (var i = 0; i < bord.length; i++) if (bord[i]) n++; return n; }
  function controleer() {
    if (bord.some(function (x) { return !x; })) return;
    // elk gebied: samenhangend, grootte == cijfer
    var gezien = new Array(B * H).fill(false);
    var goed = true;
    for (var i = 0; i < B * H && goed; i++) {
      if (gezien[i]) continue;
      var v = bord[i], stapel = [i], leden = [];
      gezien[i] = true;
      while (stapel.length) {
        var cur = stapel.pop(); leden.push(cur);
        var r = Math.floor(cur / B), c = cur % B;
        buren(r, c).forEach(function (q) { var j = idx(q[0], q[1]); if (!gezien[j] && bord[j] === v) { gezien[j] = true; stapel.push(j); } });
      }
      if (leden.length !== v) goed = false;
    }
    if (goed) {
      afgelopen = true;
      meld.textContent = "Alle gebieden kloppen!";
      Speelhal.klaar({ score: Math.max(0, B * H * 9 - Math.round((Date.now() - startTijd) / 1000)), tijdMs: Date.now() - startTijd, zetten: zetten, gewonnen: true, detail: "fillomino opgelost" });
    }
  }

  function nieuw() {
    afgelopen = false; startTijd = Date.now(); zetten = 0; gekozen = -1; meld.textContent = "";
    genereer();
    bord = new Array(B * H).fill(0);
    for (var r = 0; r < H; r++) for (var c = 0; c < B; c++) if (gegeven[r][c]) bord[idx(r, c)] = nummer[r][c];
    Speelhal.bezig(0); teken();
  }
  document.addEventListener("keydown", function (e) {
    var k = e.key;
    if (afgelopen || gekozen < 0) return;
    var r = Math.floor(gekozen / B), c = gekozen % B;
    if (k === "ArrowUp" && r > 0) { gekozen = idx(r - 1, c); teken(); return; }
    if (k === "ArrowDown" && r < H - 1) { gekozen = idx(r + 1, c); teken(); return; }
    if (k === "ArrowLeft" && c > 0) { gekozen = idx(r, c - 1); teken(); return; }
    if (k === "ArrowRight" && c < B - 1) { gekozen = idx(r, c + 1); teken(); return; }
    if (k === "Backspace" || k === "Delete") { plaats(0); return; }
    if (/^[1-9]$/.test(k)) plaats(parseInt(k, 10));
  });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
