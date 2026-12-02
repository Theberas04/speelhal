// Puzzel met een geheim: verzamel de letters en vorm het woord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 7, H = 7, WOORD = "SPEEL";
  var speler, letters, doel, zetten, klaarV, beginTijd;
  var bordEl = document.createElement("div"); bordEl.style.cssText = "display:grid;grid-template-columns:repeat(" + B + ",50px);gap:4px;justify-content:center;"; vlak.appendChild(bordEl);
  var regel = document.createElement("p"); regel.className = "klad"; vlak.appendChild(regel);
  function gepakt() { var n = 0; letters.forEach(function (l) { if (l.gepakt) n++; }); return n; }
  function nieuw() {
    speler = { x: 0, y: 0 }; zetten = 0; klaarV = false; beginTijd = Date.now();
    var pos = [[2, 1], [4, 2], [1, 3], [5, 4], [3, 5]];
    letters = [];
    WOORD.split("").forEach(function (ch, i) { letters.push({ x: pos[i][0], y: pos[i][1], ch: ch, n: i, gepakt: false }); });
    doel = { x: 6, y: 6 };
    Speelhal.bezig(0); teken();
  }
  function teken() {
    bordEl.innerHTML = "";
    for (var y = 0; y < H; y++) for (var x = 0; x < B; x++) {
      var d = document.createElement("div");
      var bg = "#eef1f9", txt = "";
      if (x === doel.x && y === doel.y) { bg = "#cdebd6"; txt = "\u2605"; }
      letters.forEach(function (l) {
        if (l.x === x && l.y === y) { bg = l.gepakt ? "#cdebd6" : "#dbeafe"; txt = l.gepakt ? l.ch : "?"; }
      });
      if (x === speler.x && y === speler.y) { bg = "#fde68a"; txt = "\u263A"; }
      d.style.cssText = "width:50px;height:50px;display:flex;align-items:center;justify-content:center;background:" + bg + ";border-radius:8px;font-weight:700;font-size:1.2rem;cursor:pointer;";
      d.textContent = txt;
      (function (px, py) { d.addEventListener("click", function () { stap(px, py); }); })(x, y);
      bordEl.appendChild(d);
    }
    regel.textContent = "Verzamel " + WOORD.split("").join("-") + " in volgorde en ga naar de ster. Gepakt: " + gepakt() + " van " + WOORD.length + ". Zetten: " + zetten + ".";
  }
  function stap(px, py) {
    if (klaarV) return;
    if (Math.abs(px - speler.x) + Math.abs(py - speler.y) !== 1) return;
    speler = { x: px, y: py }; zetten++;
    letters.forEach(function (l) {
      if (l.x === px && l.y === py && !l.gepakt && l.n === gepakt()) l.gepakt = true;
    });
    Speelhal.bezig(zetten); teken();
    if (speler.x === doel.x && speler.y === doel.y && gepakt() === WOORD.length) {
      klaarV = true;
      regel.textContent = "Geheim woord gevonden: " + WOORD + " in " + zetten + " zetten.";
      Speelhal.klaar({ score: zetten, tijdMs: Date.now() - beginTijd, zetten: zetten, gewonnen: true, detail: "geheim woord: " + WOORD });
    }
  }
  document.addEventListener("keydown", function (e) {
    var k = e.key, dx = 0, dy = 0;
    if (k === "ArrowUp" || k === "w" || k === "W") dy = -1;
    else if (k === "ArrowDown" || k === "s" || k === "S") dy = 1;
    else if (k === "ArrowLeft" || k === "a" || k === "A") dx = -1;
    else if (k === "ArrowRight" || k === "d" || k === "D") dx = 1;
    else return;
    stap(speler.x + dx, speler.y + dy);
  });
  window.spelOpnieuw = nieuw; nieuw();
})();
