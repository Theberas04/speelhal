// Dobbelsteen-netten: welk netje vouwt tot een kubus?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RONDEN = [{"netten": [[[0, 1], [1, 0], [1, 1], [1, 2], [2, 1], [3, 1]], [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]], [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [1, 0]], [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [2, 1]]], "juist": 0}, {"netten": [[[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]], [[1, 0], [1, 1], [1, 2], [0, 1], [2, 1], [1, 3]], [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [1, 1]], [[0, 0], [0, 1], [0, 2], [0, 3], [1, 0], [1, 3]]], "juist": 1}, {"netten": [[[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], [[0, 0], [1, 0], [2, 0], [3, 0], [1, 1], [2, -1]], [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [2, 1]], [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2]]], "juist": 0}, {"netten": [[[0, 0], [0, 1], [0, 2], [0, 3], [1, 0], [1, 3]], [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [2, 1]], [[0, 1], [1, 0], [1, 1], [1, 2], [2, 1], [3, 1]], [[0, 0], [1, 0], [2, 0], [3, 0], [1, 1], [2, -1]]], "juist": 2}];
  var ronde, goed, klaar, begonnen, startTijd;
  var knoppen = document.createElement("div");
  knoppen.style.cssText = "display:flex;gap:16px;flex-wrap:wrap;align-items:flex-start;";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(knoppen);
  vlak.appendChild(klad);
  klad.textContent = "Welk netje kun je opvouwen tot een kubus?";

  function net(cellen) {
    var mr = Math.min.apply(null, cellen.map(function (c) { return c[0]; }));
    var mc = Math.min.apply(null, cellen.map(function (c) { return c[1]; }));
    var maxr = Math.max.apply(null, cellen.map(function (c) { return c[0]; }));
    var maxc = Math.max.apply(null, cellen.map(function (c) { return c[1]; }));
    var div = document.createElement("div");
    div.style.cssText = "position:relative;width:" + ((maxc - mc + 1) * 24) + "px;height:" +
      ((maxr - mr + 1) * 24) + "px;background:#f7f8fc;border-radius:8px;padding:4px;";
    cellen.forEach(function (c) {
      var d = document.createElement("div");
      d.style.cssText = "position:absolute;left:" + ((c[1] - mc) * 24 + 4) + "px;top:" + ((c[0] - mr) * 24 + 4) +
        "px;width:22px;height:22px;background:#2764a8;border:1px solid #fff;";
      div.appendChild(d);
    });
    return div;
  }
  function nieuw() {
    ronde = 0; goed = 0; klaar = false; begonnen = false; startTijd = 0;
    Speelhal.bezig(0);
    toon();
  }
  function toon() {
    if (ronde >= RONDEN.length) { einde(); return; }
    var r = RONDEN[ronde];
    knoppen.innerHTML = "";
    r.netten.forEach(function (cellen, i) {
      var houder = document.createElement("div");
      houder.style.cssText = "display:grid;place-items:center;padding:6px;background:#fff;border:2px solid #c9cee0;border-radius:10px;cursor:pointer;";
      houder.appendChild(net(cellen));
      houder.addEventListener("click", function () { kies(i, houder); });
      knoppen.appendChild(houder);
    });
  }
  function kies(i, houder) {
    if (klaar) return;
    if (!begonnen) { begonnen = true; startTijd = Date.now(); }
    if (i === RONDEN[ronde].juist) { goed++; Speelhal.bezig(goed); houder.style.borderColor = "#0f9d58"; }
    else houder.style.borderColor = "#c0272d";
    ronde++;
    setTimeout(function () { if (!klaar) toon(); }, 450);
  }
  function einde() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: goed, tijdMs: begonnen ? Date.now() - startTijd : 0, zetten: RONDEN.length, gewonnen: goed > 0,
      detail: goed + " van " + RONDEN.length + " goed" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
