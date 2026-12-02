// Vouwen: twee keer: waar zitten de gaten als je het vel openvouwt?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KEER = 2, N = 4, AANTAL = 8, vraag = 0, score = 0, klaarV = false;
  var vouwVak = document.createElement("div"); vouwVak.style.cssText = "display:flex;justify-content:center;"; vlak.appendChild(vouwVak);
  var regel = document.createElement("p"); regel.className = "klad"; vlak.appendChild(regel);
  var optiesVak = document.createElement("div"); optiesVak.style.cssText = "display:grid;grid-template-columns:repeat(4,150px);gap:10px;justify-content:center;margin-top:10px;"; vlak.appendChild(optiesVak);
  function schud(l) { for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
  function maakGaten(cx, cy) {
    var g = [[cx, cy], [3 - cx, cy]];
    if (KEER === 2) g = [[cx, cy], [3 - cx, cy], [cx, 3 - cy], [3 - cx, 3 - cy]];
    return g;
  }
  function zelfde(a, b) {
    if (a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) { var f = false; for (var j = 0; j < b.length; j++) { if (a[i][0] === b[j][0] && a[i][1] === b[j][1]) { f = true; break; } } if (!f) return false; }
    return true;
  }
  function grid(inhoud, maat) {
    var g = document.createElement("div"); g.style.cssText = "display:grid;grid-template-columns:repeat(" + N + "," + maat + "px);gap:3px;justify-content:center;";
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      var d = document.createElement("div"); var isG = false;
      inhoud.forEach(function (c) { if (c[0] === x && c[1] === y) isG = true; });
      d.style.cssText = "width:" + maat + "px;height:" + maat + "px;border-radius:5px;background:" + (isG ? "#f59e0b" : "#f6f7fb") + ";";
      g.appendChild(d);
    }
    return g;
  }
  function vouwGrid(cx, cy, maat) {
    var kol = [2, 3], rij = KEER === 2 ? [2, 3] : [0, 1, 2, 3];
    var g = document.createElement("div"); g.style.cssText = "display:grid;grid-template-columns:repeat(2," + maat + "px);gap:3px;justify-content:center;";
    rij.forEach(function (y) { kol.forEach(function (x) {
      var d = document.createElement("div"); var isG = (x === cx && y === cy);
      d.style.cssText = "width:" + maat + "px;height:" + maat + "px;border-radius:5px;background:" + (isG ? "#f59e0b" : "#f6f7fb") + ";";
      g.appendChild(d);
    }); });
    return g;
  }
  function nieuw() { vraag = 0; score = 0; klaarV = false; Speelhal.bezig(0); volgende(); }
  function volgende() {
    if (klaarV) return;
    if (vraag >= AANTAL) { klaarV = true; return einde(); }
    var cx = 2 + Math.floor(Math.random() * 2);
    var cy = KEER === 2 ? 2 + Math.floor(Math.random() * 2) : Math.floor(Math.random() * N);
    var goed = maakGaten(cx, cy);
    vouwVak.innerHTML = ""; vouwVak.appendChild(vouwGrid(cx, cy, 40));
    regel.textContent = "Vraag " + (vraag + 1) + " van " + AANTAL + ": waar zitten de gaten in het opengevouwen vel?";
    var kandidaten = [goed];
    kandidaten.push(KEER === 2 ? [[cx, cy], [cx, 3 - cy]] : [[cx, cy], [3 - cx, 3 - cy]]);
    kandidaten.push([[cx, cy]]);
    kandidaten.push([[(cx + 1) % 4, cy], [3 - ((cx + 1) % 4), cy]]);
    var uniek = [];
    kandidaten.forEach(function (k) { if (uniek.length < 4 && !uniek.some(function (u) { return zelfde(u, k); })) uniek.push(k); });
    var beveiliger = 0;
    while (uniek.length < 4 && beveiliger < 40) {
      beveiliger++;
      var a = [Math.floor(Math.random() * N), Math.floor(Math.random() * N)];
      var b = [[a[0], a[1]], [(a[0] + 2) % 4, (a[1] + 1) % 4]];
      if (!uniek.some(function (u) { return zelfde(u, b); })) uniek.push(b);
    }
    var gi = 0;
    for (var i = 0; i < uniek.length; i++) if (zelfde(uniek[i], goed)) gi = i;
    uniek = schud(uniek);
    gi = 0;
    for (var j = 0; j < uniek.length; j++) if (zelfde(uniek[j], goed)) gi = j;
    optiesVak.innerHTML = "";
    uniek.forEach(function (set, idx) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje"; b.style.cssText = "padding:8px;border-radius:12px;";
      b.appendChild(grid(set, 30));
      b.addEventListener("click", function () { kies(idx === gi); });
      optiesVak.appendChild(b);
    });
  }
  function kies(goed) { if (goed) { score += 10; Speelhal.bezig(score); } vraag++; volgende(); }
  function einde() { regel.textContent = "Klaar: " + score + " punten."; Speelhal.klaar({ score: score, gewonnen: score >= AANTAL * 5, detail: score + " punten" }); }
  window.spelOpnieuw = nieuw; nieuw();
})();
