// Nonogram Nonogram 20x20: een appel: kleur de vakjes volgens de getallen en zie het plaatje.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PATROON = [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 1, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0]];
  var H = PATROON.length, B = PATROON[0].length;
  var cel = B <= 15 ? 24 : 19;
  var bord, markeer, afgelopen, beginTijd, zetten, modus;

  var houder = document.createElement("div");
  houder.style.cssText = "display:grid;gap:0;justify-content:center;margin:0 auto;";
  vlak.appendChild(houder);
  var gereedschap = document.createElement("div");
  gereedschap.style.cssText = "display:flex;gap:8px;justify-content:center;margin-top:10px;flex-wrap:wrap;";
  vlak.appendChild(gereedschap);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik vakjes zwart tot de rijen en kolommen kloppen.";
  vlak.appendChild(klad);

  function runs(lijn) {
    var uit = [], n = 0;
    for (var i = 0; i < lijn.length; i++) {
      if (lijn[i]) { n++; } else if (n) { uit.push(n); n = 0; }
    }
    if (n) uit.push(n);
    return uit.length ? uit : [0];
  }
  var rijClues = [], kolClues = [], maxR = 1, maxK = 1;
  function bereken() {
    rijClues = []; kolClues = []; maxR = 1; maxK = 1;
    for (var r = 0; r < H; r++) { var rc = runs(PATROON[r]); rijClues.push(rc); if (rc.length > maxR) maxR = rc.length; }
    for (var c = 0; c < B; c++) {
      var kol = [];
      for (var r2 = 0; r2 < H; r2++) kol.push(PATROON[r2][c]);
      var kc = runs(kol); kolClues.push(kc); if (kc.length > maxK) maxK = kc.length;
    }
  }

  function teken() {
    houder.innerHTML = "";
    houder.style.gridTemplateColumns = "repeat(" + (maxR + B) + "," + cel + "px)";
    houder.style.gridTemplateRows = "repeat(" + (maxK + H) + "," + cel + "px)";
    var fs = cel < 22 ? "0.55rem" : "0.72rem";
    var r, c;
    for (r = 0; r < maxK; r++) {
      for (c = 0; c < maxR; c++) houder.appendChild(document.createElement("div"));
      for (c = 0; c < B; c++) {
        var w = document.createElement("div");
        w.style.cssText = "display:flex;flex-direction:column;align-items:center;justify-content:flex-end;font-size:" + fs + ";color:#374151;";
        kolClues[c].slice(-(maxK - r)).forEach(function (n) {
          var s = document.createElement("span"); s.textContent = n; w.appendChild(s);
        });
        houder.appendChild(w);
      }
    }
    for (r = 0; r < H; r++) {
      for (c = 0; c < maxR; c++) {
        var w2 = document.createElement("div");
        w2.style.cssText = "display:flex;align-items:center;justify-content:flex-end;gap:2px;padding-right:3px;font-size:" + fs + ";color:#374151;";
        rijClues[r].slice(-(maxR - c)).forEach(function (n) { w2.appendChild(document.createTextNode(n)); });
        houder.appendChild(w2);
      }
      for (c = 0; c < B; c++) houder.appendChild(maakVak(r, c));
    }
    gereedschap.innerHTML = "";
    [["Kleuren", 1], ["Markeren", 0]].forEach(function (o) {
      var kn = document.createElement("button");
      kn.type = "button"; kn.className = "knopje klein";
      kn.style.cssText = "min-height:44px;min-width:96px;" + (modus === o[1] ? "border-color:#2563eb;color:#2563eb;font-weight:700;" : "");
      kn.textContent = o[0];
      kn.addEventListener("click", function () { modus = o[1]; teken(); });
      gereedschap.appendChild(kn);
    });
  }

  function maakVak(r, c) {
    var vak = document.createElement("div");
    vak.style.cssText = "box-sizing:border-box;border:1px solid #cbd5e1;display:grid;place-items:center;cursor:pointer;user-select:none;background:#f8fafc;font-size:" + Math.round(cel * 0.7) + "px;color:#94a3b8;";
    if (bord[r][c] === 1) {
      var bin = document.createElement("div");
      bin.style.cssText = "width:84%;height:84%;border-radius:3px;background:#2563eb;";
      vak.appendChild(bin);
    } else if (markeer[r][c]) {
      vak.textContent = "x";
    }
    vak.addEventListener("click", function () { klik(r, c); });
    return vak;
  }
  function klik(r, c) {
    if (afgelopen) return;
    if (modus === 0) { markeer[r][c] = !markeer[r][c]; teken(); return; }
    bord[r][c] = bord[r][c] === 1 ? 0 : 1;
    markeer[r][c] = false;
    zetten++;
    Speelhal.bezig(geteld());
    teken();
    controleer();
  }
  function geteld() {
    var n = 0;
    for (var r = 0; r < H; r++) for (var c = 0; c < B; c++) if (PATROON[r][c] && bord[r][c]) n++;
    return n;
  }
  function controleer() {
    for (var r = 0; r < H; r++) for (var c = 0; c < B; c++)
      if ((PATROON[r][c] ? 1 : 0) !== bord[r][c]) return;
    if (afgelopen) return;
    afgelopen = true;
    klad.textContent = "Plaatje klopt!";
    Speelhal.klaar({ score: Math.round((Date.now() - beginTijd) / 1000), tijdMs: Date.now() - beginTijd, zetten: zetten, gewonnen: true, detail: "nonogram opgelost" });
  }
  function nieuw() {
    afgelopen = false; beginTijd = Date.now(); zetten = 0; modus = 1;
    bord = []; markeer = [];
    for (var r = 0; r < H; r++) {
      bord.push([]); markeer.push([]);
      for (var c = 0; c < B; c++) { bord[r].push(0); markeer[r].push(false); }
    }
    bereken();
    Speelhal.bezig(0);
    teken();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();