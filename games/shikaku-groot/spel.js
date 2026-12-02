// // Shikaku groot: Groot bord, veel rechthoeken.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CFG = {"B": 12, "H": 12, "cel": 40};
  var B = CFG.B, H = CFG.H;
  var cel = CFG.cel || 40;
  var clues, rects, afgelopen, startTijd, zetten, sleep = null;

  var houder = document.createElement("div");
  houder.style.cssText = "display:inline-block;position:relative;touch-action:none;";
  vlak.appendChild(houder);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Sleep een rechthoek om precies één cijfer. De oppervlakte moet het cijfer zijn.";
  vlak.appendChild(klad);
  var meld = document.createElement("p");
  meld.className = "klaar-melding";
  vlak.appendChild(meld);

  var KLEUREN = ["#dbeafe", "#dcfce7", "#fef9c3", "#fae8ff", "#ffedd5", "#e0f2fe", "#fee2e2", "#ede9fe"];

  function genereer() {
    clues = []; for (var r = 0; r < H; r++) { clues.push([]); for (var c = 0; c < B; c++) clues[r].push(0); }
    var used = []; for (r = 0; r < H; r++) { used.push([]); for (c = 0; c < B; c++) used[r].push(false); }
    var cellen = [];
    for (r = 0; r < H; r++) for (c = 0; c < B; c++) cellen.push([r, c]);
    for (var i = cellen.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = cellen[i]; cellen[i] = cellen[j]; cellen[j] = t; }
    cellen.forEach(function (p) {
      if (used[p[0]][p[1]]) return;
      var beste = null;
      for (var h = 1; h <= H - p[0]; h++) for (var w = 1; w <= B - p[1]; w++) {
        var vrij = true;
        for (var rr = p[0]; rr < p[0] + h && vrij; rr++) for (var cc = p[1]; cc < p[1] + w; cc++) if (used[rr][cc]) { vrij = false; break; }
        if (vrij && h * w <= 6 && (!beste || h * w > beste.area)) beste = { h: h, w: w, area: h * w };
      }
      if (!beste) beste = { h: 1, w: 1, area: 1 };
      for (var rr2 = p[0]; rr2 < p[0] + beste.h; rr2++) for (var cc2 = p[1]; cc2 < p[1] + beste.w; cc2++) used[rr2][cc2] = true;
      // cijfer op een willekeurige plek in de rechthoek
      var lr = p[0] + Math.floor(Math.random() * beste.h), lc = p[1] + Math.floor(Math.random() * beste.w);
      clues[lr][lc] = beste.area;
    });
  }

  function celVan(clientX, clientY) {
    var box = houder.getBoundingClientRect();
    var c = Math.floor((clientX - box.left) / cel), r = Math.floor((clientY - box.top) / cel);
    if (r < 0 || c < 0 || r >= H || c >= B) return null;
    return [r, c];
  }

  function teken() {
    houder.innerHTML = "";
    var blok = document.createElement("div");
    blok.style.cssText = "display:grid;grid-template-columns:repeat(" + B + "," + cel + "px);border:2px solid #334155;";
    houder.appendChild(blok);
    var dek = []; for (var r = 0; r < H; r++) { dek.push([]); for (var c = 0; c < B; c++) dek[r].push(-1); }
    rects.forEach(function (rc, i) { for (var rr = rc.r1; rr <= rc.r2; rr++) for (var cc = rc.c1; cc <= rc.c2; cc++) dek[rr][cc] = i; });
    if (sleep) { for (var rr2 = sleep.r1; rr2 <= sleep.r2; rr2++) for (var cc2 = sleep.c1; cc2 <= sleep.c2; cc2++) dek[rr2][cc2] = -2; }
    for (r = 0; r < H; r++) for (c = 0; c < B; c++) {
      var vak = document.createElement("div");
      vak.style.cssText = "box-sizing:border-box;width:" + cel + "px;height:" + cel + "px;border:1px solid #cbd5e1;display:grid;place-items:center;font-weight:700;font-size:" + (cel < 30 ? "0.7rem" : "0.95rem") + ";";
      if (dek[r][c] >= 0) { vak.style.background = KLEUREN[dek[r][c] % KLEUREN.length]; vak.dataset.rect = dek[r][c]; }
      else if (dek[r][c] === -2) vak.style.background = "#bfdbfe";
      if (clues[r][c]) vak.textContent = clues[r][c];
      blok.appendChild(vak);
    }
  }

  function controleer() {
    // elke cel gedekt?
    var dek = []; for (var r = 0; r < H; r++) { dek.push([]); for (var c = 0; c < B; c++) dek[r].push(false); }
    var goed = true;
    rects.forEach(function (rc) {
      for (var rr = rc.r1; rr <= rc.r2; rr++) for (var cc = rc.c1; cc <= rc.c2; cc++) { if (dek[rr][cc]) goed = false; dek[rr][cc] = true; }
      var gebied = (rc.r2 - rc.r1 + 1) * (rc.c2 - rc.c1 + 1);
      var aantal = 0;
      for (var r2 = rc.r1; r2 <= rc.r2; r2++) for (var c2 = rc.c1; c2 <= rc.c2; c2++) if (clues[r2][c2]) aantal++;
      if (aantal !== 1) goed = false; else {
        for (r2 = rc.r1; r2 <= rc.r2; r2++) for (c2 = rc.c1; c2 <= rc.c2; c2++) if (clues[r2][c2]) { if (clues[r2][c2] !== gebied) goed = false; }
      }
    });
    for (r = 0; r < H; r++) for (var cc3 = 0; cc3 < B; cc3++) if (!dek[r][cc3]) goed = false;
    if (goed) {
      afgelopen = true;
      meld.textContent = "Alle rechthoeken kloppen!";
      Speelhal.klaar({ score: Math.max(0, B * H * 10 - Math.round((Date.now() - startTijd) / 1000)), tijdMs: Date.now() - startTijd, zetten: zetten, gewonnen: true, detail: "shikaku opgelost" });
    }
  }

  function startSleep(r, c) { sleep = { r1: r, c1: c, r2: r, c2: c }; teken(); }
  function beweegSleep(r, c) {
    if (!sleep) return;
    sleep.r2 = Math.max(sleep.r1, r); sleep.c2 = Math.max(sleep.c1, c);
    teken();
  }
  function eindigSleep(r, c) {
    if (!sleep) return;
    var rc = { r1: sleep.r1, c1: sleep.c1, r2: Math.max(sleep.r1, r), c2: Math.max(sleep.c1, c) };
    // als het een klik was: verwijder bestaande rechthoek op die plek
    if (rc.r1 === rc.r2 && rc.c1 === rc.c2) {
      var i = -1;
      rects.forEach(function (x, k) { if (rc.r1 >= x.r1 && rc.r1 <= x.r2 && rc.c1 >= x.c1 && rc.c1 <= x.c2) i = k; });
      if (i >= 0) rects.splice(i, 1);
    } else {
      // verwijder overlappende rechthoeken
      rects = rects.filter(function (x) { return x.r2 < rc.r1 || x.r1 > rc.r2 || x.c2 < rc.c1 || x.c1 > rc.c2; });
      rects.push(rc); zetten++;
    }
    sleep = null; teken(); controleer();
  }

  houder.addEventListener("pointerdown", function (e) { var p = celVan(e.clientX, e.clientY); if (p) { e.preventDefault(); startSleep(p[0], p[1]); } });
  houder.addEventListener("pointermove", function (e) { if (sleep) { var p = celVan(e.clientX, e.clientY); if (p) { e.preventDefault(); beweegSleep(p[0], p[1]); } } });
  window.addEventListener("pointerup", function (e) { if (sleep) { var p = celVan(e.clientX, e.clientY); eindigSleep(p ? p[0] : sleep.r1, p ? p[1] : sleep.c1); } });

  function nieuw() {
    afgelopen = false; startTijd = Date.now(); zetten = 0; rects = []; sleep = null; meld.textContent = "";
    genereer(); teken();
    Speelhal.bezig(0);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
