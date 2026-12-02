// Kakuro met breuken: vul 1 tot 4 zodat elke rij, kolom en kooi klopt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 4;
  var OPL = [1, 2, 3, 4, 3, 4, 1, 2, 2, 1, 4, 3, 4, 3, 2, 1];
  var KOOIEN = [
    { cellen: [0, 1], op: "+", doel: 3 },
    { cellen: [2, 3], op: "*", doel: 12 },
    { cellen: [4, 5], op: "-", doel: 1 },
    { cellen: [6, 7, 11], op: "*", doel: 6 },
    { cellen: [8, 12], op: "+", doel: 6 },
    { cellen: [9, 13], op: "-", doel: 2 },
    { cellen: [10, 14], op: "/", doel: 2 },
    { cellen: [15], op: "=", doel: 1 }
  ];
  var bord, begin, klaarVlag;
  var rooster = document.createElement("div");
  rooster.style.cssText = "display:grid;grid-template-columns:repeat(4,64px);gap:3px;margin:0 auto;width:max-content;";
  var klad = document.createElement("p"); klad.className = "klad";
  var legend = document.createElement("p"); legend.className = "klad";
  vlak.appendChild(rooster); vlak.appendChild(legend); vlak.appendChild(klad);

  function kooiVan(i) { for (var k = 0; k < KOOIEN.length; k++) if (KOOIEN[k].cellen.indexOf(i) >= 0) return KOOIEN[k]; return null; }
  function eerste(i) { var k = kooiVan(i); return k && k.cellen[0] === i; }

  function nieuw() {
    bord = []; for (var i = 0; i < N * N; i++) bord.push(0);
    begin = Date.now(); klaarVlag = false;
    Speelhal.bezig(0);
    teken();
  }

  function klik(i) {
    if (klaarVlag) return;
    bord[i] = (bord[i] + 1) % (N + 1);
    Speelhal.bezig(aantalGevuld());
    teken();
    if (isGeldig()) { klaarVlag = true; Speelhal.klaar({ score: 0, tijdMs: Date.now() - begin, gewonnen: true, detail: "rekenblok opgelost" }); }
  }

  function aantalGevuld() { var c = 0; for (var i = 0; i < bord.length; i++) if (bord[i]) c++; return c; }

  function kooiKlopt(k) {
    var w = k.cellen.map(function (i) { return bord[i]; });
    for (var i = 0; i < w.length; i++) if (!w[i]) return false;
    if (k.op === "+") return w.reduce(function (a, b) { return a + b; }, 0) === k.doel;
    if (k.op === "*") return w.reduce(function (a, b) { return a * b; }, 1) === k.doel;
    if (k.op === "-") return Math.abs(w[0] - w[1]) === k.doel;
    if (k.op === "/") return Math.max(w[0], w[1]) / Math.min(w[0], w[1]) === k.doel;
    if (k.op === "=") return w[0] === k.doel;
    return false;
  }

  function isGeldig() {
    for (var i = 0; i < bord.length; i++) if (!bord[i]) return false;
    for (var r = 0; r < N; r++) { var gezien = []; for (var c = 0; c < N; c++) { var v = bord[r * N + c]; if (gezien[v]) return false; gezien[v] = true; } }
    for (var c2 = 0; c2 < N; c2++) { var g = []; for (var r2 = 0; r2 < N; r2++) { var v2 = bord[r2 * N + c2]; if (g[v2]) return false; g[v2] = true; } }
    for (var k = 0; k < KOOIEN.length; k++) if (!kooiKlopt(KOOIEN[k])) return false;
    return true;
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      b.style.cssText = "position:relative;width:64px;height:64px;font-size:1.5rem;font-weight:700;background:#fff;" +
        "color:" + (bord[i] === OPL[i] ? "#2563eb" : "#1b1f2a") + ";border-radius:" +
        (eerste(i) ? "10px 10px 3px 3px" : "3px") + ";";
      if (eerste(i)) {
        var k = kooiVan(i);
        var lbl = document.createElement("span");
        lbl.style.cssText = "position:absolute;top:1px;left:3px;font-size:.66rem;color:#2563eb;font-weight:600;";
        lbl.textContent = k.op === "=" ? String(k.doel) : k.doel + k.op;
        b.appendChild(lbl);
      }
      var cijfer = document.createElement("span"); cijfer.textContent = bord[i] || ""; b.appendChild(cijfer);
      (function (ii) { b.addEventListener("click", function () { klik(ii); }); })(i);
      rooster.appendChild(b);
    }
    legend.textContent = "Kooien: het kleine label toont het doel en de bewerking (+, -, * of /).";
    klad.textContent = "Elke rij en kolom heeft de cijfers 1 tot 4 precies één keer. Klik om te wisselen.";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
