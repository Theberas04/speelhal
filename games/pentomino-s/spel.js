// Pentomino's: leg de stukken zó dat het hele figuur gevuld is.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var BREEDTE = 5, HOOGTE = 6, CEL = 50;
  var STUKKEN = [
    { cellen: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0]] },
    { cellen: [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4]] },
    { cellen: [[0, 0], [1, 0], [2, 0], [3, 0], [3, 1]] },
    { cellen: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1]] },
    { cellen: [[0, 0], [1, 0], [1, 1], [1, 2], [0, 2]] },
    { cellen: [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1]] }
  ];
  var doel, stukken, bezet, keuze, zetten, klaar, begin;
  var sch = document.createElement("div");
  sch.style.cssText = "display:flex;gap:24px;flex-wrap:wrap;align-items:flex-start;justify-content:center;";
  vlak.appendChild(sch);
  var bord = document.createElement("div");
  bord.className = "grid";
  bord.style.gridTemplateColumns = "repeat(" + BREEDTE + ", " + CEL + "px)";
  bord.style.gap = "2px";
  var palet = document.createElement("div");
  palet.className = "grid";
  palet.style.gap = "8px";
  var meld = document.createElement("p");
  meld.className = "klad";
  var draai = document.createElement("button");
  draai.type = "button";
  draai.className = "knopje klein";
  draai.textContent = "Draai het stuk";
  sch.appendChild(bord); sch.appendChild(palet);
  vlak.appendChild(draai); vlak.appendChild(meld);

  function normaliseer(cellen) {
    var mx = Math.min.apply(null, cellen.map(function (c) { return c[0]; }));
    var my = Math.min.apply(null, cellen.map(function (c) { return c[1]; }));
    return cellen.map(function (c) { return [c[0] - mx, c[1] - my]; });
  }
  function rot(cellen) { return normaliseer(cellen.map(function (c) { return [c[1], -c[0]]; })); }

  function nieuw() {
    doel = {};
    for (var y = 0; y < HOOGTE; y++) for (var x = 0; x < BREEDTE; x++) doel[x + "," + y] = true;
    stukken = STUKKEN.map(function (s) { return { cellen: normaliseer(s.cellen), pos: null }; });
    bezet = {}; keuze = -1; zetten = 0; klaar = false; begin = Date.now();
    meld.textContent = "Kies een stuk, draai het zo nodig en klik op het bord.";
    Speelhal.bezig(0); teken();
  }
  function kanPlaatsen(si, ax, ay) {
    var s = stukken[si];
    for (var i = 0; i < s.cellen.length; i++) {
      var x = ax + s.cellen[i][0], y = ay + s.cellen[i][1];
      if (!doel[x + "," + y] || bezet[x + "," + y] !== undefined) return false;
    }
    return true;
  }
  function plaats(si, ax, ay) {
    var s = stukken[si];
    s.pos = [ax, ay];
    s.cellen.forEach(function (c) { bezet[(ax + c[0]) + "," + (ay + c[1])] = si; });
  }
  function haalWeg(si) {
    var s = stukken[si];
    if (!s.pos) return;
    s.cellen.forEach(function (c) { delete bezet[(s.pos[0] + c[0]) + "," + (s.pos[1] + c[1])]; });
    s.pos = null;
  }
  function klikVak(x, y) {
    if (klaar) return;
    var i = bezet[x + "," + y];
    if (i !== undefined) { haalWeg(i); keuze = i; }
    else if (keuze >= 0 && kanPlaatsen(keuze, x, y)) { plaats(keuze, x, y); zetten++; Speelhal.bezig(zetten); }
    teken(); controleer();
  }
  function controleer() {
    var gevuld = Object.keys(bezet).length, totaal = 0, k;
    for (k in doel) totaal++;
    if (gevuld !== totaal) return;
    klaar = true;
    meld.textContent = "Het figuur is compleet! (" + zetten + " plaatsingen)";
    Speelhal.klaar({ score: Math.max(1, 300 - zetten), tijdMs: Date.now() - begin, zetten: zetten, gewonnen: true, detail: zetten + " plaatsingen" });
  }
  var KLEUREN = ["#e03b3b", "#e08b3b", "#e0c93b", "#3bbf6a", "#2563eb", "#7c3aed", "#e2504a", "#2fa05a"];
  function teken() {
    bord.innerHTML = "";
    for (var y = 0; y < HOOGTE; y++) for (var x = 0; x < BREEDTE; x++) {
      var cel = document.createElement("div");
      var i = bezet[x + "," + y];
      cel.style.cssText = "width:" + CEL + "px;height:" + CEL + "px;border-radius:6px;border:1px dashed #c7d7ff;background:" + (i !== undefined ? KLEUREN[i % KLEUREN.length] : "#f7f8fc") + ";";
      cel.addEventListener("click", (function (xx, yy) { return function () { klikVak(xx, yy); }; }(x, y)));
      bord.appendChild(cel);
    }
    palet.innerHTML = "";
    stukken.forEach(function (s, i) {
      var houder = document.createElement("div");
      houder.style.cssText = "padding:6px;border:2px solid " + (keuze === i ? "#2563eb" : "#e6e8f0") + ";border-radius:8px;cursor:pointer;opacity:" + (s.pos ? ".35" : "1") + ";";
      var mx = 0, my = 0;
      s.cellen.forEach(function (c) { mx = Math.max(mx, c[0]); my = Math.max(my, c[1]); });
      var mini = document.createElement("div");
      mini.className = "grid";
      mini.style.gridTemplateColumns = "repeat(" + (mx + 1) + ", 14px)";
      mini.style.gap = "1px";
      var bezetMini = {};
      s.cellen.forEach(function (c) { bezetMini[c[0] + "," + c[1]] = true; });
      for (var yy = 0; yy <= my; yy++) for (var xx = 0; xx <= mx; xx++) {
        var m = document.createElement("div");
        m.style.cssText = "width:14px;height:14px;border-radius:3px;background:" + (bezetMini[xx + "," + yy] ? KLEUREN[i % KLEUREN.length] : "transparent") + ";";
        mini.appendChild(m);
      }
      houder.appendChild(mini);
      houder.addEventListener("click", function () { keuze = i; teken(); });
      palet.appendChild(houder);
    });
  }
  function doeDraai() {
    if (keuze < 0 || klaar) return;
    var s = stukken[keuze];
    if (s.pos) haalWeg(keuze);
    s.cellen = rot(s.cellen);
    zetten++; Speelhal.bezig(zetten); teken();
  }
  draai.addEventListener("click", doeDraai);
  document.addEventListener("keydown", function (e) { if (e.key.toLowerCase() === "r") doeDraai(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
