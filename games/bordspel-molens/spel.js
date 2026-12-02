(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var LIJNEN = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
  var bord, fase, beurt, geplaatst, gekozen, klaar, begintijd, zetten;

  var klad = document.createElement("p");
  klad.className = "klad";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(3, minmax(72px, 96px))";
  rooster.style.gap = "8px";
  vlak.appendChild(kop());
  vlak.appendChild(rooster);
  vlak.appendChild(klad);

  function kop() {
    var h = document.createElement("h2");
    h.style.cssText = "font-size:1.1rem;margin:.2rem 0;";
    h.textContent = "Jij bent \u25cf, de computer is \u25cb.";
    return h;
  }

  function buren(i) {
    var x = i % 3, y = Math.floor(i / 3), uit = [];
    for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
      if (!dx && !dy) continue;
      var nx = x + dx, ny = y + dy;
      if (nx >= 0 && ny >= 0 && nx < 3 && ny < 3) uit.push(ny * 3 + nx);
    }
    return uit;
  }

  function heeftLijn(p) {
    for (var i = 0; i < LIJNEN.length; i++) {
      if (bord[LIJNEN[i][0]] === p && bord[LIJNEN[i][1]] === p && bord[LIJNEN[i][2]] === p) return true;
    }
    return false;
  }

  function kanSchuiven(p) {
    for (var i = 0; i < 9; i++) if (bord[i] === p) {
      var b = buren(i);
      for (var j = 0; j < b.length; j++) if (!bord[b[j]]) return true;
    }
    return false;
  }

  function nieuw() {
    bord = ["", "", "", "", "", "", "", "", ""];
    fase = "plaatsen"; beurt = "speler"; geplaatst = { speler: 0, computer: 0 };
    gekozen = -1; klaar = false; begintijd = Date.now(); zetten = 0;
    Speelhal.bezig(0);
    teken();
  }

  function klik(i) {
    if (klaar || beurt !== "speler") return;
    if (fase === "plaatsen") {
      if (bord[i]) return;
      bord[i] = "X"; geplaatst.speler++; zetten++;
      naZet();
    } else {
      if (gekozen < 0) {
        if (bord[i] === "X") { gekozen = i; teken(); }
        return;
      }
      if (bord[i] === "") {
        if (buren(gekozen).indexOf(i) < 0) return;
        bord[i] = "X"; bord[gekozen] = ""; gekozen = -1; zetten++;
        naZet();
      } else if (bord[i] === "X") { gekozen = i; teken(); }
    }
  }

  function naZet() {
    teken();
    if (heeftLijn("X")) return einde(true, "drie op een rij");
    if (fase === "plaatsen" && geplaatst.speler === 3 && geplaatst.computer === 3) fase = "schuiven";
    if (fase === "schuiven" && !kanSchuiven("X")) return einde(false, "je kon geen stuk meer verzetten");
    beurt = "computer";
    setTimeout(function () { if (!klaar) computer(); }, 500);
  }

  function computer() {
    if (klaar) return;
    if (fase === "plaatsen") {
      var plek = bestePlaats();
      bord[plek] = "O"; geplaatst.computer++;
    } else {
      var zet = besteVerzet();
      if (!zet) return einde(true, "de computer zat vast");
      bord[zet[1]] = "O"; bord[zet[0]] = "";
    }
    teken();
    if (heeftLijn("O")) return einde(false, "de computer maakt drie op een rij");
    if (fase === "plaatsen" && geplaatst.speler === 3 && geplaatst.computer === 3) fase = "schuiven";
    if (fase === "schuiven" && !kanSchuiven("O")) return einde(true, "de computer zat vast");
    beurt = "speler";
    teken();
  }

  function bestePlaats() {
    var vrij = [];
    for (var i = 0; i < 9; i++) if (!bord[i]) vrij.push(i);
    var i2;
    for (i2 = 0; i2 < vrij.length; i2++) { bord[vrij[i2]] = "O"; if (heeftLijn("O")) { bord[vrij[i2]] = ""; return vrij[i2]; } bord[vrij[i2]] = ""; }
    for (i2 = 0; i2 < vrij.length; i2++) { bord[vrij[i2]] = "X"; if (heeftLijn("X")) { bord[vrij[i2]] = ""; return vrij[i2]; } bord[vrij[i2]] = ""; }
    if (vrij.indexOf(4) >= 0) return 4;
    return vrij[Math.floor(Math.random() * vrij.length)];
  }

  function besteVerzet() {
    var stukken = [], i, j, b;
    for (i = 0; i < 9; i++) if (bord[i] === "O") stukken.push(i);
    for (i = 0; i < stukken.length; i++) {
      b = buren(stukken[i]);
      for (j = 0; j < b.length; j++) if (!bord[b[j]]) {
        bord[b[j]] = "O"; bord[stukken[i]] = "";
        var wint = heeftLijn("O");
        bord[stukken[i]] = "O"; bord[b[j]] = "";
        if (wint) return [stukken[i], b[j]];
      }
    }
    var opties = [];
    for (i = 0; i < stukken.length; i++) {
      b = buren(stukken[i]);
      for (j = 0; j < b.length; j++) if (!bord[b[j]]) opties.push([stukken[i], b[j]]);
    }
    if (!opties.length) return null;
    return opties[Math.floor(Math.random() * opties.length)];
  }

  function einde(win, detail) {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({
      score: win ? Math.max(0, 100 - zetten) : 0, tijdMs: Date.now() - begintijd,
      zetten: zetten, gewonnen: win, detail: detail
    });
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < 9; i++) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "min-height:72px;font-size:1.8rem;font-weight:700;";
      if (i === gekozen) b.style.background = "#fde9c9";
      b.textContent = bord[i] === "X" ? "\u25cf" : (bord[i] === "O" ? "\u25cb" : "");
      b.addEventListener("click", (function (k) { return function () { klik(k); }; })(i));
      rooster.appendChild(b);
    }
    klad.textContent = fase === "plaatsen" ? "Plaats je stukken: " + geplaatst.speler + "/3." :
      "Schuif een stuk naar een leeg vak ernaast.";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
