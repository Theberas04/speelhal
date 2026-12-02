// Sudoku met 'groter dan'-tekens -- de tekens zeggen welk vakje groter is.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 4, BW = 2, BH = 2;
  var GEGEVEN = [[0, 1], [1, 3], [5, 2], [6, 3], [7, 1], [8, 2], [15, 2]];       // [[vak, cijfer], ...]
  var OPLOSSING = [1, 3, 2, 4, 4, 2, 3, 1, 2, 4, 1, 3, 3, 1, 4, 2];
  var GRIJS = [];           // vakken die een even cijfer moeten hebben
  var PAREN = [];           // [[a, b]] met b = a + 1
  var TEKENS = [[12, 13, ">"], [11, 15, ">"], [5, 9, "<"], [9, 13, ">"]];         // [[i, j, ">" of "<"]]
  var KOOIEN = [];         // [[a, b, som]]
  var MODUS = "gewoon";         // gewoon | samen | estafette
  var bord, gekozen, klaar, beurt, begonnen, beginTijd;

  var kop = document.createElement("p");
  kop.className = "klad";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", minmax(30px, 44px))";
  rooster.style.gap = "3px";
  var pad = document.createElement("div");
  pad.className = "grid";
  pad.style.gridTemplateColumns = "repeat(" + (N + 1) + ", minmax(38px, 48px))";
  pad.style.gap = "6px";
  pad.style.marginTop = "10px";
  vlak.appendChild(kop); vlak.appendChild(rooster); vlak.appendChild(pad);

  function gegevenVan(i) {
    for (var k = 0; k < GEGEVEN.length; k++) if (GEGEVEN[k][0] === i) return GEGEVEN[k][1];
    return 0;
  }
  function dubbel(i) {
    var v = bord[i], r = Math.floor(i / N), c = i % N;
    for (var j = 0; j < N * N; j++) {
      if (j === i || bord[j] !== v) continue;
      var rj = Math.floor(j / N), cj = j % N;
      if (rj === r || cj === c || ((rj / BH | 0) === (r / BH | 0) && (cj / BW | 0) === (c / BW | 0))) return true;
    }
    return false;
  }
  function opgelost() {
    for (var i = 0; i < N * N; i++) if (!bord[i]) return false;
    for (var i = 0; i < N * N; i++) if (dubbel(i)) return false;
    for (var k = 0; k < GRIJS.length; k++) if (bord[GRIJS[k]] % 2 !== 0) return false;
    for (var k = 0; k < PAREN.length; k++) if (bord[PAREN[k][1]] !== bord[PAREN[k][0]] + 1) return false;
    for (var k = 0; k < TEKENS.length; k++) {
      var a = bord[TEKENS[k][0]], b = bord[TEKENS[k][1]], op = TEKENS[k][2];
      if (op === ">" ? !(a > b) : !(a < b)) return false;
    }
    for (var k = 0; k < KOOIEN.length; k++) if (bord[KOOIEN[k][0]] + bord[KOOIEN[k][1]] !== KOOIEN[k][2]) return false;
    return true;
  }
  function badge(i, tekst) {
    for (var k = 0; k < TEKENS.length; k++) if (TEKENS[k][0] === i) return TEKENS[k][2];
    for (var k = 0; k < KOOIEN.length; k++) if (KOOIEN[k][0] === i) return KOOIEN[k][2] + "";
    return tekst;
  }

  function nieuw() {
    bord = new Array(N * N).fill(0);
    GEGEVEN.forEach(function (g) { bord[g[0]] = g[1]; });
    gekozen = -1; klaar = false; beurt = 0; begonnen = false; beginTijd = 0;
    if (MODUS === "samen") kop.textContent = "Om de beurt een cijfer. Speler 1 begint.";
    else if (MODUS === "estafette") kop.textContent = "Goed cijfer? Dan gaat de beurt naar de ander. Speler 1 begint.";
    else if (GRIJS.length) kop.textContent = "Grijze vakjes moeten een even cijfer krijgen.";
    else if (PAREN.length) kop.textContent = "Losse rand: het rechtervakje is één hoger.";
    else if (TEKENS.length) kop.textContent = "De tekens zeggen welk vakje groter is.";
    else if (KOOIEN.length) kop.textContent = "Vakjes met een streeplijn: samen de som in het hoekje.";
    else kop.textContent = "Vul de lege vakjes zo dat elk cijfer één keer per rij, kolom en blok staat.";
    Speelhal.bezig(0);
    teken();
  }

  function celKleur(i) {
    if (i === gekozen) return "#dbeafe";
    if (GRIJS.indexOf(i) >= 0) return "#e5e7eb";
    if (gegevenVan(i)) return "#f1f2f7";
    return "#fff";
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.style.cssText = "min-width:30px;min-height:30px;position:relative;font-weight:700;" +
        "font-size:" + (N > 6 ? ".8rem" : "1.05rem") + ";background:" + celKleur(i) + ";" +
        "border:1px solid #cbd2e0;";
      b.textContent = bord[i] ? bord[i] : "";
      if (GEGEVEN.length && dubbel(i)) b.style.color = "#c0272d";
      if (badge(i, "")) {
        var s = document.createElement("span");
        s.style.cssText = "position:absolute;top:-6px;right:-2px;font-size:.6rem;color:#7c3aed;font-weight:800;";
        s.textContent = badge(i, "");
        b.appendChild(s);
      }
      (function (index) {
        b.addEventListener("click", function () { kies(index); });
      })(i);
      rooster.appendChild(b);
    }
    pad.innerHTML = "";
    for (var v = 1; v <= N; v++) {
      (function (waarde) {
        var pb = document.createElement("button");
        pb.type = "button"; pb.className = "knopje klein";
        pb.style.cssText = "font-size:1rem;padding:.4rem;font-weight:700";
        pb.textContent = waarde;
        pb.addEventListener("click", function () { zet(waarde); });
        pad.appendChild(pb);
      })(v);
    }
    var wb = document.createElement("button");
    wb.type = "button"; wb.className = "knopje klein";
    wb.style.cssText = "font-size:.85rem;padding:.4rem";
    wb.textContent = "wis";
    wb.addEventListener("click", function () { zet(0); });
    pad.appendChild(wb);
  }

  function kies(i) {
    if (klaar || gegevenVan(i)) return;
    gekozen = i;
    teken();
  }

  function zet(v) {
    if (klaar || gekozen < 0 || gegevenVan(gekozen)) return;
    if (!begonnen) { begonnen = true; beginTijd = Date.now(); }
    bord[gekozen] = v;
    if (v) Speelhal.bezig(v);
    if (MODUS === "estafette" && v) {
      if (v === OPLOSSING[gekozen]) { beurt = 1 - beurt; kop.textContent = "Goed! Nu speler " + (beurt + 1) + "."; }
      else kop.textContent = "Net niet. Speler " + (beurt + 1) + " probeert opnieuw.";
    }
    if (MODUS === "samen") { beurt = 1 - beurt; kop.textContent = "Nu speler " + (beurt + 1) + "."; }
    teken();
    if (opgelost()) einde();
  }

  function einde() {
    klaar = true;
    var ms = begonnen ? Date.now() - beginTijd : 0;
    Speelhal.klaar({
      score: Math.max(0, 1000 - Math.round(ms / 1000)),
      tijdMs: ms,
      zetten: N * N,
      gewonnen: true,
      detail: "rooster van " + N + " bij " + N + " opgelost"
    });
  }

  document.addEventListener("keydown", function (e) {
    if (gekozen < 0) return;
    var n = parseInt(e.key, 10);
    if (n >= 1 && n <= N) zet(n);
    else if (e.key === "Backspace" || e.key === "0" || e.key === "Delete") zet(0);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
