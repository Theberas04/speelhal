// Sudoku: vul het rooster zodat elke rij, kolom en elk blok de cijfers 1 tot N heeft.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 9, BW = 3, BH = 3, MAAT = 34, WEG = 40;
  var opl, bord, vast, sel, klaar, begin;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", " + MAAT + "px)";
  rooster.style.gap = "2px";
  var pad = document.createElement("div");
  pad.className = "grid";
  pad.style.gridTemplateColumns = "repeat(" + N + ", " + MAAT + "px)";
  pad.style.gap = "4px";
  pad.style.marginTop = "10px";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(rooster);
  vlak.appendChild(pad);
  vlak.appendChild(klad);

  function mag(g, i, v) {
    var r = Math.floor(i / N), c = i % N, k;
    for (k = 0; k < N; k++) {
      if (g[r * N + k] === v || g[k * N + c] === v) return false;
    }
    var br = Math.floor(r / BH) * BH, bc = Math.floor(c / BW) * BW;
    for (var y = 0; y < BH; y++) for (var x = 0; x < BW; x++) {
      if (g[(br + y) * N + (bc + x)] === v) return false;
    }
    return true;
  }
  var stappen;
  function vul(g, i) {
    if (i === N * N) return true;
    if (stappen++ > 400000) return false;
    var orde = [], v;
    for (v = 1; v <= N; v++) orde.push(v);
    for (var k = orde.length - 1; k > 0; k--) {
      var j = Math.floor(Math.random() * (k + 1)); var t = orde[k]; orde[k] = orde[j]; orde[j] = t;
    }
    for (var a = 0; a < orde.length; a++) {
      v = orde[a];
      if (mag(g, i, v)) { g[i] = v; if (vul(g, i + 1)) return true; g[i] = 0; }
    }
    return false;
  }
  function oplossing() {
    for (var p = 0; p < 6; p++) {
      stappen = 0;
      var g = new Array(N * N).fill(0);
      if (vul(g, 0)) return g;
    }
    return null;
  }

  function nieuw() {
    opl = oplossing() || oplossing();
    bord = opl.slice();
    vast = new Array(N * N).fill(false);
    var plekken = [];
    for (var i = 0; i < N * N; i++) plekken.push(i);
    for (var s = plekken.length - 1; s > 0; s--) {
      var j = Math.floor(Math.random() * (s + 1)); var t = plekken[s]; plekken[s] = plekken[j]; plekken[j] = t;
    }
    for (var q = 0; q < plekken.length; q++) vast[plekken[q]] = q >= WEG;
    for (var r = 0; r < N * N; r++) if (!vast[r]) bord[r] = 0;
    sel = -1; klaar = false; begin = Date.now();
    klad.textContent = "Tik een leeg vakje, dan een cijfer. In een gekleurd blok geen twee gelijke cijfers.";
    Speelhal.bezig(0);
    teken();
  }

  function kies(i) {
    if (klaar || vast[i]) return;
    sel = i;
    teken();
  }
  function zet(v) {
    if (klaar || sel < 0) return;
    bord[sel] = v;
    teken();
    controleer();
  }

  function conflicten() {
    var uit = {};
    for (var i = 0; i < N * N; i++) {
      if (!bord[i]) continue;
      var r = Math.floor(i / N), c = i % N, k;
      for (k = 0; k < N; k++) {
        var a = r * N + k, b = k * N + c;
        if (a !== i && bord[a] === bord[i]) { uit[i] = true; uit[a] = true; }
        if (b !== i && bord[b] === bord[i]) { uit[i] = true; uit[b] = true; }
      }
      var br = Math.floor(r / BH) * BH, bc = Math.floor(c / BW) * BW;
      for (var y = 0; y < BH; y++) for (var x = 0; x < BW; x++) {
        var p = (br + y) * N + (bc + x);
        if (p !== i && bord[p] === bord[i]) { uit[i] = true; uit[p] = true; }
      }
    }
    return uit;
  }

  function teken() {
    var fout = conflicten();
    rooster.innerHTML = "";
    var gevuld = 0;
    for (var i = 0; i < N * N; i++) {
      if (bord[i]) gevuld++;
      var b = document.createElement("button");
      b.type = "button";
      b.style.cssText = "width:" + MAAT + "px;height:" + MAAT + "px;border-radius:6px;font-weight:700;" +
        "font-size:" + (MAAT > 40 ? "1.2rem" : "1rem") + ";border:1px solid #d7dbeb;padding:0;" +
        "background:" + ((Math.floor(i / N / BH) + Math.floor((i % N) / BW)) % 2 ? "#eef1f9" : "#fff") + ";";
      if (sel === i) b.style.outline = "3px solid #2563eb";
      if (vast[i]) { b.style.color = "#111827"; b.style.background = "#e6e9f2"; b.disabled = true; }
      else b.style.color = fout[i] ? "#c0272d" : "#2563eb";
      b.textContent = bord[i] || "";
      (function (idx) { b.addEventListener("click", function () { kies(idx); }); })(i);
      rooster.appendChild(b);
    }
    pad.innerHTML = "";
    for (var v = 1; v <= N; v++) {
      var pb = document.createElement("button");
      pb.type = "button"; pb.className = "knopje klein";
      pb.style.cssText = "aspect-ratio:auto;padding:.4rem 0;font-weight:700;font-size:1rem;";
      pb.textContent = v;
      (function (waarde) { pb.addEventListener("click", function () { zet(waarde); }); })(v);
      pad.appendChild(pb);
    }
    var wb = document.createElement("button");
    wb.type = "button"; wb.className = "knopje klein";
    wb.style.cssText = "aspect-ratio:auto;padding:.4rem 0;grid-column:span " + N + ";";
    wb.textContent = "Wissen";
    wb.addEventListener("click", function () { if (sel >= 0 && !vast[sel]) { bord[sel] = 0; teken(); } });
    pad.appendChild(wb);
    Speelhal.bezig(gevuld);
  }

  function controleer() {
    if (bord.indexOf(0) >= 0) return;
    var fout = conflicten();
    for (var i = 0; i < N * N; i++) if (fout[i]) return;
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: Math.max(0, N * N * 10 - Math.round((Date.now() - begin) / 1000)),
      tijdMs: Date.now() - begin, gewonnen: true, detail: "rooster van " + N + " bij " + N + " opgelost" });
  }

  document.addEventListener("keydown", function (e) {
    if (klaar || sel < 0) return;
    if (e.key >= "0" && e.key <= "9") {
      var v = parseInt(e.key, 10);
      if (v >= 1 && v <= N) zet(v);
      else if (v === 0) { bord[sel] = 0; teken(); }
    }
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
