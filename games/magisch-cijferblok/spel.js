// Magisch cijferblok: vul het 3 bij 3 blok zodat elke rij, kolom en diagonaal 15 is.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var OPLOSSING = [[2, 7, 6], [9, 5, 1], [4, 3, 8]];
  var bord, vast, gekozen, klaar, begin;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(3,64px)";
  rooster.style.gap = "6px";
  var pad = document.createElement("div");
  pad.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:12px;width:220px;";
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  vlak.appendChild(rooster); vlak.appendChild(pad); vlak.appendChild(uitleg);

  function nieuw() {
    klaar = false; gekozen = null; begin = Date.now();
    bord = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
    vast = [[false, false, false], [false, false, false], [false, false, false]];
    var weg = 5, budget = 50;
    while (weg > 0 && budget-- > 0) {
      var r = Math.floor(Math.random() * 3), c = Math.floor(Math.random() * 3);
      if (!vast[r][c]) { vast[r][c] = true; bord[r][c] = OPLOSSING[r][c]; weg--; }
    }
    uitleg.textContent = "Tik een leeg vakje aan en daarna een cijfer. Elke rij, kolom en diagonaal moet 15 worden.";
    Speelhal.bezig(0);
    teken();
  }

  function kiesVak(r, c) {
    if (klaar || vast[r][c]) return;
    gekozen = [r, c];
    teken();
  }

  function zetCijfer(n) {
    if (klaar || !gekozen) return;
    bord[gekozen[0]][gekozen[1]] = n;
    if (controleer()) return einde();
    gekozen = null;
    teken();
  }

  function controleer() {
    for (var i = 0; i < 3; i++) {
      if (!bord[i][0] || bord[i][0] + bord[i][1] + bord[i][2] !== 15) return false;
      if (!bord[0][i] || bord[0][i] + bord[1][i] + bord[2][i] !== 15) return false;
    }
    if (bord[0][0] + bord[1][1] + bord[2][2] !== 15) return false;
    if (bord[0][2] + bord[1][1] + bord[2][0] !== 15) return false;
    return true;
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: 500, tijdMs: Date.now() - begin, gewonnen: true, detail: "het magische blok klopt" });
  }

  function teken() {
    rooster.innerHTML = "";
    for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++) {
      var b = document.createElement("div");
      var g = gekozen && gekozen[0] === r && gekozen[1] === c;
      b.style.cssText = "width:64px;height:64px;display:grid;place-items:center;font-size:1.5rem;font-weight:700;" +
        "border-radius:10px;cursor:pointer;background:" + (vast[r][c] ? "#dbe4f5" : (g ? "#2563eb" : "#fff")) +
        ";color:" + (g ? "#fff" : "#1b1f2a") + ";border:1px solid " + (g ? "#2563eb" : "#e6e8f0") + ";";
      b.textContent = bord[r][c] || "";
      (function (rr, cc) { b.addEventListener("click", function () { kiesVak(rr, cc); }); })(r, c);
      rooster.appendChild(b);
    }
    pad.innerHTML = "";
    for (var n = 1; n <= 9; n++) {
      var kn = document.createElement("button");
      kn.type = "button"; kn.className = "knopje";
      kn.style.cssText = "width:56px;height:48px;flex:0 0 auto;font-size:1.2rem;font-weight:700;border-radius:10px;";
      kn.textContent = String(n);
      (function (nn) { kn.addEventListener("click", function () { zetCijfer(nn); }); })(n);
      pad.appendChild(kn);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
