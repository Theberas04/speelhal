// Nonogram met letters: vul de vakjes zodat het woord verschijnt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var G = 5;
  var PATROON = [
    [1, 1, 0, 1, 0],
    [1, 0, 0, 1, 0],
    [1, 1, 0, 1, 0],
    [1, 0, 0, 1, 0],
    [1, 1, 0, 1, 0]
  ];
  var bord, begin, klaarVlag;
  var rooster = document.createElement("div");
  rooster.style.cssText = "display:grid;gap:3px;margin:0 auto;width:max-content;";
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(rooster); vlak.appendChild(klad);

  function reeks(lijn) { var uit = [], n = 0; for (var i = 0; i < lijn.length; i++) { if (lijn[i]) n++; else if (n) { uit.push(n); n = 0; } } if (n) uit.push(n); return uit.length ? uit.join(" ") : "0"; }

  function nieuw() {
    bord = [];
    for (var i = 0; i < G; i++) { bord.push([]); for (var j = 0; j < G; j++) bord[i].push(0); }
    begin = Date.now(); klaarVlag = false;
    gridBouwen();
    Speelhal.bezig(0);
    teken();
  }

  var cellen = [];
  function gridBouwen() {
    rooster.style.gridTemplateColumns = "auto repeat(" + G + ",40px)";
    rooster.style.gridTemplateRows = "auto repeat(" + G + ",40px)";
  }

  function klik(i, j) {
    if (klaarVlag) return;
    bord[i][j] = bord[i][j] ? 0 : 1;
    Speelhal.bezig(aantalGevuld());
    teken();
    if (isGoed()) { klaarVlag = true; Speelhal.klaar({ score: 0, tijdMs: Date.now() - begin, gewonnen: true, detail: "nonogram opgelost" }); }
  }

  function aantalGevuld() { var c = 0; for (var i = 0; i < G; i++) for (var j = 0; j < G; j++) if (bord[i][j]) c++; return c; }
  function isGoed() { for (var i = 0; i < G; i++) for (var j = 0; j < G; j++) if (bord[i][j] !== PATROON[i][j]) return false; return true; }

  function teken() {
    rooster.innerHTML = "";
    var hoek = document.createElement("div"); rooster.appendChild(hoek);
    for (var j0 = 0; j0 < G; j0++) {
      var kol = PATROON.map(function (r) { return r[j0]; });
      var h = document.createElement("div");
      h.style.cssText = "display:flex;align-items:flex-end;justify-content:center;font-size:.72rem;color:#6b7280;padding-bottom:2px;";
      h.textContent = reeks(kol);
      rooster.appendChild(h);
    }
    for (var i = 0; i < G; i++) {
      var l = document.createElement("div");
      l.style.cssText = "display:flex;align-items:center;justify-content:flex-end;font-size:.72rem;color:#6b7280;padding-right:4px;";
      l.textContent = reeks(PATROON[i]);
      rooster.appendChild(l);
      for (var j = 0; j < G; j++) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "knopje";
        b.style.cssText = "width:40px;height:40px;border-radius:5px;background:" + (bord[i][j] ? "#1b1f2a" : "#fff") + ";";
        (function (ii, jj) { b.addEventListener("click", function () { klik(ii, jj); }); })(i, j);
        rooster.appendChild(b);
      }
    }
    klad.textContent = "De getallen zeggen hoeveel gevulde vakjes er op een rij staan. Klik om te vullen of te wissen.";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
