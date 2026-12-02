// Kubus: welke uitslag? Kies de uitslag die je tot een kubus kunt vouwen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var NETTEN = [{"cellen": [[0, 1], [1, 0], [1, 1], [1, 2], [1, 3], [2, 1]], "breed": 3, "hoog": 4, "goed": true}, {"cellen": [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [2, 0]], "breed": 3, "hoog": 3, "goed": false}, {"cellen": [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [2, 1]], "breed": 3, "hoog": 3, "goed": false}, {"cellen": [[0, 0], [0, 1], [0, 2], [1, 0], [1, 2], [2, 0]], "breed": 3, "hoog": 3, "goed": false}];
  var AANTAL = 8, vraag = 0, score = 0, klaarV = false;
  var regel = document.createElement("p"); regel.className = "klad"; vlak.appendChild(regel);
  var optiesVak = document.createElement("div"); optiesVak.style.cssText = "display:grid;grid-template-columns:repeat(4,150px);gap:10px;justify-content:center;margin-top:6px;"; vlak.appendChild(optiesVak);
  function schud(l) { for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
  function netGrid(net) {
    var g = document.createElement("div"); g.style.cssText = "display:grid;grid-template-columns:repeat(" + net.breed + ",26px);gap:3px;justify-content:center;";
    var bezet = {}; net.cellen.forEach(function (c) { bezet[c[0] + "," + c[1]] = true; });
    for (var y = 0; y < net.hoog; y++) for (var x = 0; x < net.breed; x++) {
      var d = document.createElement("div"); var on = bezet[x + "," + y];
      d.style.cssText = "width:26px;height:26px;border-radius:4px;background:" + (on ? "#3b5bdb" : "transparent") + ";";
      g.appendChild(d);
    }
    return g;
  }
  function nieuw() { vraag = 0; score = 0; klaarV = false; Speelhal.bezig(0); volgende(); }
  function volgende() {
    if (klaarV) return;
    if (vraag >= AANTAL) { klaarV = true; return einde(); }
    var goed = null, anderen = [];
    NETTEN.forEach(function (n) { if (n.goed) goed = n; else anderen.push(n); });
    anderen = schud(anderen).slice(0, 3);
    var opties = schud(anderen.concat([goed]));
    regel.textContent = "Vraag " + (vraag + 1) + " van " + AANTAL + ": welke uitslag wordt een kubus?";
    optiesVak.innerHTML = "";
    opties.forEach(function (n) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje"; b.style.cssText = "padding:8px;border-radius:12px;";
      b.appendChild(netGrid(n));
      b.addEventListener("click", function () { kies(n.goed); });
      optiesVak.appendChild(b);
    });
  }
  function kies(goed) { if (goed) { score += 10; Speelhal.bezig(score); } vraag++; volgende(); }
  function einde() { regel.textContent = "Klaar: " + score + " punten."; Speelhal.klaar({ score: score, gewonnen: score >= AANTAL * 5, detail: score + " punten" }); }
  window.spelOpnieuw = nieuw; nieuw();
})();
