// Kubusuitslagen: welke uitslag vouwt tot een kubus?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 8, vraag = 0, score = 0, afgelopen = false;
  var GELDIG = [
    [[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]],
    [[0,0],[1,0],[2,0],[1,1],[1,2],[1,3]],
    [[0,0],[1,0],[1,1],[2,1],[2,2],[3,2]]
  ];
  var ONGELDIG = [
    [[0,0],[1,0],[2,0],[3,0],[4,0],[5,0]],
    [[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]],
    [[0,0],[0,1],[0,2],[1,2],[2,2],[3,2]],
    [[0,0],[1,0],[0,1],[1,1],[2,0],[0,2]],
    [[0,0],[1,0],[2,0],[1,1],[2,1],[3,1]]
  ];

  function bord(cellen) {
    var kolommen = 0, rijen = 0, i;
    for (i = 0; i < cellen.length; i++) { kolommen = Math.max(kolommen, cellen[i][0] + 1); rijen = Math.max(rijen, cellen[i][1] + 1); }
    var g = document.createElement("div");
    g.style.cssText = "display:grid;grid-template-columns:repeat(" + kolommen + ", 26px);gap:3px;justify-content:center;";
    var bezet = {};
    for (i = 0; i < cellen.length; i++) bezet[cellen[i][1] * 10 + cellen[i][0]] = true;
    for (var y = 0; y < rijen; y++) for (var x = 0; x < kolommen; x++) {
      var c = document.createElement("div");
      var vol = bezet[y * 10 + x];
      c.style.cssText = "width:26px;height:26px;border-radius:4px;background:" + (vol ? "#3b5bdb" : "transparent") + ";";
      g.appendChild(c);
    }
    return g;
  }
  function schud(l) {
    for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = l[i]; l[i] = l[j]; l[j] = t; }
    return l;
  }

  var regel = document.createElement("p");
  regel.className = "klad";
  vlak.appendChild(regel);

  var optiesVak = document.createElement("div");
  optiesVak.className = "grid";
  optiesVak.style.gridTemplateColumns = "repeat(3, 170px)";
  optiesVak.style.gap = "12px";
  optiesVak.style.justifyContent = "center";
  vlak.appendChild(optiesVak);

  function nieuw() { vraag = 0; score = 0; afgelopen = false; Speelhal.bezig(0); volgende(); }

  function volgende() {
    if (vraag >= AANTAL) {
      afgelopen = true;
      Speelhal.klaar({ score: score, tijdMs: null, gewonnen: true, detail: score + " van " + AANTAL + " goed" });
      regel.textContent = "Klaar: " + score + " van " + AANTAL + ".";
      optiesVak.innerHTML = "";
      return;
    }
    var goed = GELDIG[Math.floor(Math.random() * GELDIG.length)];
    var fout = schud(ONGELDIG.slice()).slice(0, 2);
    var opties = schud([{ cellen: goed, juist: true }, { cellen: fout[0], juist: false }, { cellen: fout[1], juist: false }]);
    regel.textContent = "Vraag " + (vraag + 1) + " van " + AANTAL + ": welke uitslag vouwt tot een kubus?";
    optiesVak.innerHTML = "";
    opties.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje"; b.style.cssText = "padding:10px;border-radius:12px;";
      b.appendChild(bord(o.cellen));
      b.addEventListener("click", function () { kies(o); });
      optiesVak.appendChild(b);
    });
  }

  function kies(o) {
    if (afgelopen) return;
    if (o.juist) { score += 10; Speelhal.bezig(score); }
    vraag += 1; volgende();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
