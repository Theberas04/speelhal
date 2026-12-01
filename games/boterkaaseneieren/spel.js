// Boter-kaas-en-eieren tegen de computer (hij kijkt altijd door tot het einde).
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var bord, klaar, gewonnen, verloren, gelijk;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(3, 96px)";
  rooster.style.gap = "8px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);
  gewonnen = verloren = gelijk = 0;

  function nieuw() {
    bord = new Array(9).fill(0);
    klaar = false;
    klad.textContent = "Jij begint. Winst " + gewonnen + " - " + verloren + " verlies - " + gelijk + " gelijk.";
    Speelhal.bezig(gewonnen);
    teken();
  }

  var LIJNEN = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  function winnaar(b) {
    for (var i = 0; i < LIJNEN.length; i++) {
      var l = LIJNEN[i];
      if (b[l[0]] && b[l[0]] === b[l[1]] && b[l[1]] === b[l[2]]) return b[l[0]];
    }
    return b.indexOf(0) < 0 ? 3 : 0;
  }

  function kies(zet) { return zet ? { zet: zet, waarde: -99 } : { waarde: 0 }; }

  // Simpel maar onverslaanbaar: proberen, tegenproberen, dan het midden, dan een hoek.
  function computerZet() {
    var i, j;
    for (i = 0; i < 9; i++) { if (!bord[i]) { bord[i] = 2; if (winnaar(bord) === 2) return i; bord[i] = 0; } }
    for (i = 0; i < 9; i++) { if (!bord[i]) { bord[i] = 1; if (winnaar(bord) === 1) { bord[i] = 0; return i; } bord[i] = 0; } }
    if (!bord[4]) return 4;
    var hoeken = [0, 2, 6, 8].filter(function (k) { return !bord[k]; });
    if (hoeken.length) return hoeken[Math.floor(Math.random() * hoeken.length)];
    var vrij = [];
    for (j = 0; j < 9; j++) if (!bord[j]) vrij.push(j);
    return vrij[Math.floor(Math.random() * vrij.length)];
  }

  function zet(i) {
    if (klaar || bord[i]) return;
    bord[i] = 1;
    teken();
    if (afgelopen()) return;
    setTimeout(function () {
      bord[computerZet()] = 2;
      teken();
      afgelopen();
    }, 320);
  }

  function afgelopen() {
    var uitslag = winnaar(bord);
    if (!uitslag) return false;
    klaar = true;
    if (uitslag === 1) { gewonnen++; klad.textContent = "Gewonnen! Klik op Opnieuw voor de volgende."; }
    else if (uitslag === 2) { verloren++; klad.textContent = "De computer won. Klik op Opnieuw."; }
    else { gelijk++; klad.textContent = "Gelijk. Klik op Opnieuw."; }
    Speelhal.klaar({
      score: gewonnen * 10,
      gewonnen: uitslag === 1,
      detail: "winst " + gewonnen + ", verlies " + verloren + ", gelijk " + gelijk
    });
    return true;
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < 9; i++) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje";
      knop.style.cssText = "width:96px;height:96px;font-size:2.6rem;border-radius:12px;background:#fff;color:" +
        (bord[i] === 1 ? "#c0272d" : "#2563eb");
      knop.textContent = bord[i] === 1 ? "\u2716" : bord[i] === 2 ? "\u25CB" : "";
      (function (index) { knop.addEventListener("click", function () { zet(index); }); })(i);
      rooster.appendChild(knop);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
