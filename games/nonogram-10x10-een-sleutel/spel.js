// Nonogram 10x10: een sleutel: nonogram van 10 bij 10.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var OPLOSSING = ["..####....", ".#....#...", ".#....#...", ".#....#...", "..####....", "....#.....", "....#.....", "....###...", "....#.....", "....###..."];
  var R = OPLOSSING.length, C = OPLOSSING[0].length;
  var vul, kruis, klaar, begin = 0, zetten = 0, modus = "vul";

  function runs(lijn) {
    var uit = [], n = 0;
    for (var i = 0; i < lijn.length; i++) {
      if (lijn[i] === "#") n++;
      else { if (n) uit.push(n); n = 0; }
    }
    if (n) uit.push(n);
    return uit.length ? uit : [0];
  }
  var rijClue = OPLOSSING.map(runs);
  var kolClue = [];
  for (var c = 0; c < C; c++) {
    var kol = "";
    for (var r = 0; r < R; r++) kol += OPLOSSING[r][c];
    kolClue.push(runs(kol));
  }
  var CLUE = 1;
  rijClue.forEach(function (a) { CLUE = Math.max(CLUE, a.length); });
  kolClue.forEach(function (a) { CLUE = Math.max(CLUE, a.length); });

  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje";
  knop.style.marginBottom = "10px";
  vlak.appendChild(knop);
  var bord = document.createElement("div");
  bord.style.cssText = "display:grid;gap:2px;justify-content:start;";
  vlak.appendChild(bord);
  var voet = document.createElement("p");
  voet.className = "klein";
  vlak.appendChild(voet);

  function nieuw() {
    vul = []; kruis = [];
    for (var r = 0; r < R; r++) { vul.push(new Array(C).fill(false)); kruis.push(new Array(C).fill(false)); }
    klaar = false; begin = Date.now(); zetten = 0; modus = "vul";
    Speelhal.bezig(0);
    teken();
  }

  function cel(r, c) {
    var d = document.createElement("div");
    d.style.cssText = "width:30px;height:30px;box-sizing:border-box;";
    return d;
  }

  function teken() {
    knop.textContent = "Modus: " + (modus === "vul" ? "vullen" : "kruisje");
    bord.innerHTML = "";
    bord.style.gridTemplateColumns = "repeat(" + CLUE + ", 24px) repeat(" + C + ", 30px)";
    bord.style.gridAutoRows = "30px";
    for (var c = 0; c < C; c++) {
      var dc = document.createElement("div");
      dc.style.cssText = "grid-column:" + (CLUE + 1 + c) + ";grid-row:1 / span " + CLUE + ";display:flex;flex-direction:column;justify-content:flex-end;align-items:center;font-size:0.78rem;color:#374151;";
      kolClue[c].forEach(function (g) { var s = document.createElement("span"); s.textContent = g; s.style.lineHeight = "1.1"; dc.appendChild(s); });
      bord.appendChild(dc);
    }
    for (var r = 0; r < R; r++) {
      var dr = document.createElement("div");
      dr.style.cssText = "grid-column:1 / span " + CLUE + ";grid-row:" + (CLUE + 1 + r) + ";display:flex;align-items:center;justify-content:flex-end;gap:4px;padding-right:4px;font-size:0.78rem;color:#374151;box-sizing:border-box;";
      rijClue[r].forEach(function (g) { var s = document.createElement("span"); s.textContent = g; dr.appendChild(s); });
      bord.appendChild(dr);
      for (var c2 = 0; c2 < C; c2++) {
        var celEl = cel(r, c2);
        celEl.style.gridRow = (CLUE + 1 + r);
        celEl.style.gridColumn = (CLUE + 1 + c2);
        celEl.style.background = vul[r][c2] ? "#1f2937" : (kruis[r][c2] ? "#fee" : "#fff");
        celEl.style.border = "1px solid #cbd5e1";
        celEl.style.borderRadius = "3px";
        celEl.style.cursor = "pointer";
        celEl.style.fontSize = "1rem";
        celEl.style.textAlign = "center";
        celEl.style.lineHeight = "28px";
        celEl.style.color = "#dc2626";
        celEl.textContent = kruis[r][c2] ? "\u00d7" : "";
        (function (r2, c2x, el) {
          el.addEventListener("click", function () { klik(r2, c2x); });
          el.addEventListener("contextmenu", function (e) { e.preventDefault(); markeer(r2, c2x); });
          var timer = null;
          el.addEventListener("touchstart", function () { timer = setTimeout(function () { timer = null; markeer(r2, c2x); }, 450); }, { passive: true });
          el.addEventListener("touchend", function () { if (timer) { clearTimeout(timer); timer = null; } }, { passive: true });
        })(r, c2, celEl);
        bord.appendChild(celEl);
      }
    }
    var goed = 0;
    for (var a = 0; a < R; a++) for (var b = 0; b < C; b++) if ((OPLOSSING[a][b] === "#") === vul[a][b]) goed++;
    voet.textContent = "Goed geplaatst: " + goed + " / " + (R * C);
  }

  function klik(r, c) {
    if (klaar) return;
    zetten++;
    if (modus === "kruis") { markeer(r, c); return; }
    vul[r][c] = !vul[r][c];
    if (vul[r][c]) kruis[r][c] = false;
    controleer();
  }
  function markeer(r, c) {
    if (klaar) return;
    zetten++;
    modus = "kruis";
    kruis[r][c] = !kruis[r][c];
    if (kruis[r][c]) vul[r][c] = false;
    controleer();
  }

  function controleer() {
    var goed = true;
    for (var r = 0; r < R && goed; r++) for (var c = 0; c < C; c++) {
      if ((OPLOSSING[r][c] === "#") !== vul[r][c]) { goed = false; break; }
    }
    Speelhal.bezig(zetten);
    teken();
    if (goed) einde();
  }

  function einde() {
    klaar = true;
    var ms = Date.now() - begin;
    Speelhal.klaar({ score: Math.max(0, 900 - Math.round(ms / 1000)), tijdMs: ms, zetten: zetten, gewonnen: true, detail: "Nonogram 10x10: een sleutel opgelost" });
  }

  knop.addEventListener("click", function () { modus = modus === "vul" ? "kruis" : "vul"; teken(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
