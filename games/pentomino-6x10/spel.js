// // Pentomino 6×10: De klassieke rechthoek.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CFG = {"kol": 10, "rij": 6, "cel": 40};
  var B = CFG.kol || 10, H = CFG.rij || 6;
  var cel = CFG.cel || 40;
  var PIECES = [
    { id: "F", c: [[1, 0], [2, 0], [0, 1], [1, 1], [1, 2]], k: "#60a5fa" },
    { id: "I", c: [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4]], k: "#f87171" },
    { id: "L", c: [[0, 0], [0, 1], [0, 2], [0, 3], [1, 3]], k: "#fbbf24" },
    { id: "P", c: [[0, 0], [0, 1], [1, 0], [1, 1], [0, 2]], k: "#34d399" },
    { id: "N", c: [[1, 0], [1, 1], [0, 1], [0, 2], [0, 3]], k: "#c084fc" },
    { id: "T", c: [[0, 0], [1, 0], [2, 0], [1, 1], [1, 2]], k: "#fb923c" },
    { id: "U", c: [[0, 0], [2, 0], [0, 1], [1, 1], [2, 1]], k: "#22d3ee" },
    { id: "V", c: [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2]], k: "#a3e635" },
    { id: "W", c: [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2]], k: "#f472b6" },
    { id: "X", c: [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]], k: "#818cf8" },
    { id: "Y", c: [[0, 0], [1, 0], [0, 1], [0, 2], [0, 3]], k: "#2dd4bf" },
    { id: "Z", c: [[0, 0], [0, 1], [1, 1], [2, 1], [2, 2]], k: "#fca5a5" }
  ];
  var bord, geplaatst, gekozen = -1, rot = 0, gespiegeld = false, afgelopen, startTijd, zetten;

  var houder = document.createElement("div");
  houder.style.cssText = "display:flex;flex-direction:column;align-items:center;gap:10px;";
  vlak.appendChild(houder);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Kies een stuk, draai (R) of spiegel (F) het en klik op het bord om te leggen.";
  vlak.appendChild(klad);
  var meld = document.createElement("p");
  meld.className = "klaar-melding";
  vlak.appendChild(meld);

  function norm(cellen) {
    var mx = Math.min.apply(null, cellen.map(function (p) { return p[0]; }));
    var my = Math.min.apply(null, cellen.map(function (p) { return p[1]; }));
    return cellen.map(function (p) { return [p[0] - mx, p[1] - my]; });
  }
  function vorm(pi) {
    var c = PIECES[pi].c.map(function (p) { return p.slice(); });
    if (gespiegeld) c = c.map(function (p) { return [1 - p[0], p[1]]; });
    for (var r = 0; r < rot; r++) c = c.map(function (p) { return [p[1], -p[0]]; });
    return norm(c);
  }
  function idx(r, c) { return r * B + c; }

  function plaats(r, c) {
    if (gekozen < 0) return;
    var v = vorm(gekozen);
    var doel = v.map(function (p) { return [r + p[1], c + p[0]]; });
    for (var i = 0; i < doel.length; i++) {
      var rr = doel[i][0], cc = doel[i][1];
      if (rr < 0 || cc < 0 || rr >= H || cc >= B) return;
      if (bord[idx(rr, cc)] !== -1) return;
    }
    doel.forEach(function (p) { bord[idx(p[0], p[1])] = gekozen; });
    geplaatst[gekozen] = true;
    gekozen = -1; zetten++;
    Speelhal.bezig(geplaatst.filter(Boolean).length);
    teken(); controleer();
  }
  function haalWeg(pi) {
    for (var i = 0; i < B * H; i++) if (bord[i] === pi) bord[i] = -1;
    geplaatst[pi] = false;
  }

  function teken() {
    houder.innerHTML = "";
    var blok = document.createElement("div");
    blok.style.cssText = "display:grid;grid-template-columns:repeat(" + B + "," + cel + "px);border:2px solid #334155;";
    houder.appendChild(blok);
    for (var r = 0; r < H; r++) for (var c = 0; c < B; c++) {
      var vak = document.createElement("div");
      var pi = bord[idx(r, c)];
      vak.style.cssText = "box-sizing:border-box;width:" + cel + "px;height:" + cel + "px;border:1px solid #e2e8f0;background:" + (pi >= 0 ? PIECES[pi].k : "#fff") + ";cursor:pointer;";
      (function (rr, cc) { vak.addEventListener("click", function () {
        if (afgelopen) return;
        if (bord[idx(rr, cc)] >= 0) { var p = bord[idx(rr, cc)]; haalWeg(p); gekozen = p; rot = 0; gespiegeld = false; teken(); }
        else plaats(rr, cc);
      }); })(r, c);
      blok.appendChild(vak);
    }
    // palet
    var palet = document.createElement("div");
    palet.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:460px;";
    PIECES.forEach(function (p, pi) {
      if (geplaatst[pi] && gekozen !== pi) return;
      var kn = document.createElement("button");
      kn.type = "button"; kn.className = "knopje klein";
      kn.style.cssText = "padding:4px;min-width:44px;min-height:44px;" + (gekozen === pi ? "border-color:#2563eb;background:#dbeafe;" : "");
      var mini = document.createElement("div");
      var cc = p.c;
      var mx = Math.max.apply(null, cc.map(function (q) { return q[0]; })) + 1;
      var my = Math.max.apply(null, cc.map(function (q) { return q[1]; })) + 1;
      mini.style.cssText = "display:grid;grid-template-columns:repeat(" + mx + ",9px);grid-template-rows:repeat(" + my + ",9px);";
      for (var y = 0; y < my; y++) for (var x = 0; x < mx; x++) {
        var d = document.createElement("div");
        d.style.cssText = "width:9px;height:9px;" + (cc.some(function (q) { return q[0] === x && q[1] === y; }) ? "background:" + p.k + ";" : "");
        mini.appendChild(d);
      }
      kn.appendChild(mini);
      kn.addEventListener("click", function () { gekozen = gekozen === pi ? -1 : pi; rot = 0; gespiegeld = false; teken(); });
      palet.appendChild(kn);
    });
    houder.appendChild(palet);
    var extra = document.createElement("div");
    extra.style.cssText = "display:flex;gap:8px;";
    [["Draai (R)", function () { rot = (rot + 1) % 4; teken(); }], ["Spiegel (F)", function () { gespiegeld = !gespiegeld; teken(); }]].forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein"; b.style.cssText = "min-height:38px;padding:.4rem .8rem;";
      b.textContent = o[0]; b.addEventListener("click", o[1]);
      extra.appendChild(b);
    });
    houder.appendChild(extra);
  }

  function controleer() {
    if (bord.some(function (x) { return x === -1; })) return;
    afgelopen = true;
    meld.textContent = "De rechthoek is vol!";
    Speelhal.klaar({ score: Math.max(0, 800 - zetten * 5), tijdMs: Date.now() - startTijd, zetten: zetten, gewonnen: true, detail: "pentomino opgelost" });
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "r") { rot = (rot + 1) % 4; teken(); }
    else if (k === "f") { gespiegeld = !gespiegeld; teken(); }
  });

  function nieuw() {
    afgelopen = false; startTijd = Date.now(); zetten = 0; gekozen = -1; rot = 0; gespiegeld = false; meld.textContent = "";
    bord = new Array(B * H).fill(-1);
    geplaatst = PIECES.map(function () { return false; });
    Speelhal.bezig(0); teken();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
