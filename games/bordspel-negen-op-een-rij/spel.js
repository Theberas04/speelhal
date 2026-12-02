// Bordspel: negen op een rij -- zet drie op een rij tegen de computer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var bord, klaar, zetten, begin;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(3, 84px)";
  rooster.style.gap = "8px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(klad);

  var LIJNEN = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  function winnaar(v) {
    for (var i = 0; i < LIJNEN.length; i++) {
      var l = LIJNEN[i];
      if (bord[l[0]] === v && bord[l[1]] === v && bord[l[2]] === v) return true;
    }
    return false;
  }
  function leeg() { var v = []; for (var i = 0; i < 9; i++) if (!bord[i]) v.push(i); return v; }

  function nieuw() {
    bord = new Array(9).fill(0);
    klaar = false; zetten = 0; begin = Date.now();
    klad.textContent = "Jij bent X, de computer is O. Drie op een rij wint.";
    Speelhal.bezig(0);
    teken();
  }

  function zet(i, wie) {
    bord[i] = wie; zetten++;
    Speelhal.bezig(zetten);
    teken();
    if (winnaar(wie)) {
      klaar = true; teken();
      klad.textContent = wie === 1 ? "Drie op een rij! Je wint." : "De computer heeft drie op een rij.";
      Speelhal.klaar({ score: wie === 1 ? 3 : 0, zetten: zetten, tijdMs: Date.now() - begin, gewonnen: wie === 1,
        detail: wie === 1 ? "jij won" : "de computer won" });
      return true;
    }
    if (!leeg().length) {
      klaar = true; klad.textContent = "Gelijkspel.";
      Speelhal.klaar({ score: 0, zetten: zetten, tijdMs: Date.now() - begin, gewonnen: false, detail: "gelijkspel" });
      return true;
    }
    return false;
  }

  function computer() {
    var vrij = leeg();
    var keuze = -1, i;
    for (i = 0; i < vrij.length; i++) { bord[vrij[i]] = 2; if (winnaar(2)) { bord[vrij[i]] = 0; keuze = vrij[i]; break; } bord[vrij[i]] = 0; }
    if (keuze < 0) for (i = 0; i < vrij.length; i++) { bord[vrij[i]] = 1; var w = winnaar(1); bord[vrij[i]] = 0; if (w) { keuze = vrij[i]; break; } }
    if (keuze < 0 && bord[4] === 0) keuze = 4;
    if (keuze < 0) { var hoek = [0,2,6,8].filter(function (h) { return !bord[h]; }); if (hoek.length) keuze = hoek[Math.floor(Math.random() * hoek.length)]; }
    if (keuze < 0) keuze = vrij[Math.floor(Math.random() * vrij.length)];
    zet(keuze, 2);
  }

  function klik(i) {
    if (klaar || bord[i]) return;
    if (zet(i, 1)) return;
    computer();
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < 9; i++) {
      var vak = document.createElement("button");
      vak.type = "button"; vak.className = "knopje";
      vak.style.cssText = "width:84px;height:84px;font-weight:700;font-size:2rem;background:" +
        (bord[i] === 1 ? "#dbeafe" : bord[i] === 2 ? "#fde8e8" : "#eef1f8") + ";";
      vak.textContent = bord[i] === 1 ? "X" : bord[i] === 2 ? "O" : "";
      (function (idx) { vak.addEventListener("click", function () { klik(idx); }); })(i);
      rooster.appendChild(vak);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
