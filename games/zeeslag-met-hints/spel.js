// Zeeslag met hints: vind waar de vloot ligt. Je krijgt de rij- en kolomtellingen
// van de scheepscellen. Plaats alle schepen van verschillende lengte -- ze raken
// elkaar niet, ook niet schuin -- zodat de tellingen kloppen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 8;
  var VLENGTE = [4, 3, 2, 2];

  var oplossing, plaats, geplaatst, gekozen, eersteKlik, zetten, klaar, begin;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:8px;align-items:center";
  vlak.appendChild(scherm);
  var meld = document.createElement("p"); meld.className = "klad"; vlak.appendChild(meld);

  function leeg() { return new Array(N * N).fill(-1); }
  function buren(i) {
    var r = Math.floor(i / N), c = i % N, uit = [];
    for (var dr = -1; dr <= 1; dr++) for (var dc = -1; dc <= 1; dc++) {
      if (!dr && !dc) continue;
      var rr = r + dr, cc = c + dc;
      if (rr >= 0 && rr < N && cc >= 0 && cc < N) uit.push(rr * N + cc);
    }
    return uit;
  }
  function magPlaatsen(bord, cellen) {
    for (var i = 0; i < cellen.length; i++) {
      var c = cellen[i];
      if (bord[c] !== -1) return false;
      var bu = buren(c);
      for (var j = 0; j < bu.length; j++) if (bord[bu[j]] !== -1) return false;
    }
    return true;
  }
  function maakOplossing() {
    for (var poging = 0; poging < 900; poging++) {
      var bord = leeg(), ok = true;
      for (var s = 0; s < VLENGTE.length; s++) {
        var len = VLENGTE[s], gezet = false, t = 0;
        while (t++ < 250 && !gezet) {
          var hor = Math.random() < 0.5;
          var r = Math.floor(Math.random() * N), c = Math.floor(Math.random() * N), cellen = [], mis = false;
          for (var k = 0; k < len; k++) {
            var rr = r + (hor ? 0 : k), cc = c + (hor ? k : 0);
            if (rr >= N || cc >= N) { mis = true; break; }
            cellen.push(rr * N + cc);
          }
          if (mis) continue;
          if (magPlaatsen(bord, cellen)) { cellen.forEach(function (x) { bord[x] = s; }); gezet = true; }
        }
        if (!gezet) { ok = false; break; }
      }
      if (ok) return bord;
    }
    return leeg();
  }
  function telRij(r) { var n = 0; for (var c = 0; c < N; c++) if (oplossing[c * N + r] >= 0) n++; return n; }
  function telKol(c) { var n = 0; for (var r = 0; r < N; r++) if (oplossing[c * N + r] >= 0) n++; return n; }
  function telRijSpeler(r) { var n = 0; for (var c = 0; c < N; c++) if (plaats[c * N + r] >= 0) n++; return n; }
  function telKolSpeler(c) { var n = 0; for (var r = 0; r < N; r++) if (plaats[c * N + r] >= 0) n++; return n; }

  function nieuw() {
    oplossing = maakOplossing();
    plaats = leeg(); geplaatst = new Array(VLENGTE.length).fill(false);
    gekozen = 0; eersteKlik = null; zetten = 0; klaar = false; begin = Date.now();
    meld.textContent = "Kies een lengte, klik het beginvak en dan het eindvak. De tellingen moeten kloppen.";
    Speelhal.bezig(0);
    teken();
  }

  function klik(i) {
    if (klaar || gekozen < 0) return;
    if (eersteKlik === null) { eersteKlik = i; teken(); return; }
    var start = eersteKlik; eersteKlik = null;
    if (start === i) { teken(); return; }
    var sr = Math.floor(start / N), sc = start % N, er = Math.floor(i / N), ec = i % N;
    var len = VLENGTE[gekozen];
    var cellen = [], mis = false;
    if (sr === er) { var a = Math.min(sc, ec), b = Math.max(sc, ec); if (b - a + 1 !== len) mis = true; else for (var c = a; c <= b; c++) cellen.push(sr * N + c); }
    else if (sc === ec) { var a2 = Math.min(sr, er), b2 = Math.max(sr, er); if (b2 - a2 + 1 !== len) mis = true; else for (var r2 = a2; r2 <= b2; r2++) cellen.push(r2 * N + sc); }
    else mis = true;
    if (mis) { meld.textContent = "Dat past niet: een schip van " + len + " moet recht liggen."; teken(); return; }
    if (!magPlaatsen(plaats, cellen)) { meld.textContent = "Daar ligt al een schip of het raakt er een aan."; teken(); return; }
    cellen.forEach(function (x) { plaats[x] = gekozen; });
    geplaatst[gekozen] = true;
    zetten++;
    Speelhal.bezig(zetten);
    gekozen = -1;
    for (var s = 0; s < VLENGTE.length; s++) if (!geplaatst[s]) { gekozen = s; break; }
    teken(); controleer();
  }
  function wis() {
    if (klaar) return;
    plaats = leeg(); geplaatst = new Array(VLENGTE.length).fill(false); gekozen = 0; eersteKlik = null; zetten = 0;
    teken();
  }
  function controleer() {
    if (geplaatst.some(function (x) { return !x; })) return;
    for (var r = 0; r < N; r++) if (telRijSpeler(r) !== telRij(r)) return;
    for (var c = 0; c < N; c++) if (telKolSpeler(c) !== telKol(c)) return;
    klaar = true;
    meld.textContent = "De vloot ligt goed en alle tellingen kloppen!";
    Speelhal.klaar({ score: Math.max(10, 200 - zetten * 10), gewonnen: true, tijdMs: Date.now() - begin, zetten: zetten, detail: "opgelost in " + zetten + " schepen" });
    teken();
  }

  function teken() {
    scherm.innerHTML = "";
    var grid = document.createElement("div"); grid.className = "grid";
    grid.style.gridTemplateColumns = "repeat(" + (N + 1) + ", 38px)"; grid.style.gap = "3px";
    for (var r = 0; r < N; r++) {
      for (var c = 0; c < N; c++) {
        var i = c * N + r;
        var cel = document.createElement("button"); cel.type = "button"; cel.className = "knopje";
        var bg = "#dce8f7", txt = "";
        if (plaats[i] >= 0) { bg = "#2563eb"; }
        else if (eersteKlik === i) { bg = "#ffe7a3"; }
        cel.style.cssText = "width:38px;height:38px;border-radius:6px;background:" + bg + ";color:#fff;font:700 .8rem system-ui;";
        cel.textContent = txt;
        (function (idx) { cel.addEventListener("click", function () { klik(idx); }); })(i);
        grid.appendChild(cel);
      }
      var rv = document.createElement("b"); rv.textContent = telRijSpeler(r) + "/" + telRij(r);
      rv.style.cssText = "text-align:center;font:700 .8rem system-ui;color:" + (telRijSpeler(r) === telRij(r) ? "#0f9d58" : "#6b7280");
      grid.appendChild(rv);
    }
    for (var c2 = 0; c2 < N; c2++) {
      var kv = document.createElement("b"); kv.textContent = telKolSpeler(c2) + "/" + telKol(c2);
      kv.style.cssText = "text-align:center;font:700 .8rem system-ui;color:" + (telKolSpeler(c2) === telKol(c2) ? "#0f9d58" : "#6b7280");
      grid.appendChild(kv);
    }
    var leegvak = document.createElement("span"); grid.appendChild(leegvak);
    scherm.appendChild(grid);

    var balk = document.createElement("div"); balk.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;justify-content:center";
    VLENGTE.forEach(function (len, s) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein";
      b.textContent = "schip " + len + (geplaatst[s] ? " ✓" : "");
      b.disabled = klaar || geplaatst[s];
      if (gekozen === s) b.style.background = "#c7d7ff";
      b.addEventListener("click", function () { if (!klaar && !geplaatst[s]) { gekozen = s; eersteKlik = null; teken(); } });
      balk.appendChild(b);
    });
    var wb = document.createElement("button"); wb.type = "button"; wb.className = "knopje klein";
    wb.textContent = "Wissen"; wb.disabled = klaar; wb.addEventListener("click", wis); balk.appendChild(wb);
    scherm.appendChild(balk);
    var info = document.createElement("div"); info.style.cssText = "font:600 .85rem system-ui;color:#6b7280";
    info.textContent = "Vloot: " + VLENGTE.join(", ") + "  ·  schepen raken elkaar niet, ook niet schuin."; scherm.appendChild(info);
  }

  window.spelRegels = {
    N: N, VLENGTE: VLENGTE, maakOplossing: maakOplossing, magPlaatsen: magPlaatsen,
    oplossing: function () { return oplossing; }, telRij: telRij, telKol: telKol
  };
  window.spelOpnieuw = nieuw;
  nieuw();
})();
