// Kubus: tegenoverliggende vlakken. Welk vlak ligt tegenover het gevraagde vlak?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CELLEN = [[0, 1], [1, 0], [1, 1], [1, 2], [1, 3], [2, 1]], LABELS = ["1", "2", "3", "4", "5", "6"], PAREN = [[0, 5], [1, 3], [2, 4]];
  var AANTAL = 8, vraag = 0, score = 0, klaarV = false;
  var netVak = document.createElement("div"); netVak.style.cssText = "display:flex;justify-content:center;margin-top:6px;"; vlak.appendChild(netVak);
  var regel = document.createElement("p"); regel.className = "klad"; vlak.appendChild(regel);
  var optiesVak = document.createElement("div"); optiesVak.style.cssText = "display:grid;grid-template-columns:repeat(5,86px);gap:10px;justify-content:center;margin-top:10px;"; vlak.appendChild(optiesVak);
  function schud(l) { for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
  function netGrid() {
    var maxx = 0, maxy = 0; CELLEN.forEach(function (c) { if (c[0] > maxx) maxx = c[0]; if (c[1] > maxy) maxy = c[1]; });
    var g = document.createElement("div"); g.style.cssText = "display:grid;grid-template-columns:repeat(" + (maxx + 1) + ",54px);gap:4px;justify-content:center;";
    var map = {}; CELLEN.forEach(function (c, i) { map[c[0] + "," + c[1]] = i; });
    for (var y = 0; y <= maxy; y++) for (var x = 0; x <= maxx; x++) {
      var d = document.createElement("div"); var heeft = map[x + "," + y] !== undefined;
      d.style.cssText = "width:54px;height:54px;display:flex;align-items:center;justify-content:center;border-radius:8px;font-weight:700;background:" + (heeft ? "#dbeafe" : "transparent") + ";";
      d.textContent = heeft ? LABELS[map[x + "," + y]] : "";
      g.appendChild(d);
    }
    return g;
  }
  function paarVan(i) { for (var k = 0; k < PAREN.length; k++) { if (PAREN[k][0] === i) return PAREN[k][1]; if (PAREN[k][1] === i) return PAREN[k][0]; } return -1; }
  function nieuw() { vraag = 0; score = 0; klaarV = false; Speelhal.bezig(0); volgende(); }
  function volgende() {
    if (klaarV) return;
    if (vraag >= AANTAL) { klaarV = true; return einde(); }
    var doel = Math.floor(Math.random() * CELLEN.length);
    var goed = paarVan(doel);
    netVak.innerHTML = ""; netVak.appendChild(netGrid());
    regel.textContent = "Vraag " + (vraag + 1) + " van " + AANTAL + ": welk vlak ligt tegenover vlak " + LABELS[doel] + "?";
    var opties = [];
    for (var i = 0; i < CELLEN.length; i++) if (i !== doel) opties.push({ i: i, label: LABELS[i] });
    opties = schud(opties);
    optiesVak.innerHTML = "";
    opties.forEach(function (o) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:86px;height:60px;font-size:1.2rem;font-weight:700;border-radius:10px;";
      b.textContent = o.label;
      b.addEventListener("click", function () { kies(o.i === goed); });
      optiesVak.appendChild(b);
    });
  }
  function kies(goed) { if (goed) { score += 10; Speelhal.bezig(score); } vraag++; volgende(); }
  function einde() { regel.textContent = "Klaar: " + score + " punten."; Speelhal.klaar({ score: score, gewonnen: score >= AANTAL * 5, detail: score + " punten" }); }
  window.spelOpnieuw = nieuw; nieuw();
})();
