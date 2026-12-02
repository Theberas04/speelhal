// Bingo: markeer de afgeroepen landen. Een hele rij, kolom of diagonaal is bingo.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var POOL = ["Nederland", "België", "Frankrijk", "Spanje", "Italië", "Portugal", "Duitsland", "Griekenland", "Zwitserland", "Denemarken", "Noorwegen", "Zweden", "IJsland", "Oostenrijk", "Polen", "Ierland"];
  var kaart, geroepen, gemarkeerd, afgelopen, klok, laatste, aantalGeroepen;
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(3, minmax(88px, 150px))";
  rooster.style.gap = "8px"; rooster.style.justifyContent = "center";
  vlak.appendChild(rooster);
  var rijen = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

  function teken() {
    rooster.innerHTML = "";
    kaart.forEach(function (naam, i) {
      var kn = document.createElement("button");
      kn.type = "button"; kn.className = "knopje";
      kn.style.cssText = "min-height:64px;font-size:0.95rem;font-weight:700;padding:4px;";
      kn.style.background = gemarkeerd[i] ? "#cdebd6" : "#ffffff";
      kn.textContent = naam;
      kn.addEventListener("click", function () { klik(i); });
      rooster.appendChild(kn);
    });
    klad.textContent = laatste ? "Afgeroepen: " + laatste : "Wacht op de eerste afroeping...";
  }
  function klik(i) {
    if (afgelopen || gemarkeerd[i]) return;
    if (geroepen.indexOf(kaart[i]) >= 0) {
      gemarkeerd[i] = true;
      teken();
      controleer();
    } else {
      var kn = rooster.children[i];
      kn.style.background = "#f6c9c9";
      setTimeout(function () { if (!gemarkeerd[i]) kn.style.background = "#ffffff"; }, 260);
    }
  }
  function controleer() {
    for (var r = 0; r < rijen.length; r++) {
      if (rijen[r].every(function (i) { return gemarkeerd[i]; })) return einde();
    }
  }
  function einde() {
    afgelopen = true;
    if (klok) clearInterval(klok);
    Speelhal.klaar({ score: Math.max(0, 200 - aantalGeroepen), tijdMs: 0, zetten: aantalGeroepen,
      gewonnen: true, detail: "bingo na " + aantalGeroepen + " afroepingen" });
  }
  function roep() {
    if (afgelopen) return;
    var over = POOL.filter(function (n) { return geroepen.indexOf(n) < 0; });
    if (!over.length) return;
    laatste = over[Math.floor(Math.random() * over.length)];
    geroepen.push(laatste);
    aantalGeroepen += 1;
    Speelhal.bezig(aantalGeroepen);
    teken();
  }
  function nieuw() {
    var kopie = POOL.slice();
    for (var i = kopie.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = kopie[i]; kopie[i] = kopie[j]; kopie[j] = t; }
    kaart = kopie.slice(0, 9);
    geroepen = []; gemarkeerd = kaart.map(function () { return false; });
    afgelopen = false; laatste = ""; aantalGeroepen = 0;
    if (klok) clearInterval(klok);
    Speelhal.bezig(0);
    teken();
    klok = setInterval(roep, 1800);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
