
// Hoge kaart: elke ronde één kaart; wie de hoogste heeft wint de ronde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUR = ["harten", "ruiten", "klaveren", "schoppen"];
  var WAARDE = ["", "aas", "2", "3", "4", "5", "6", "7", "8", "9", "10", "boer", "vrouw", "heer"];
  var stapel, ronde, mijnPunten, zijnPunten, klaarVlag;
  var klad = document.createElement("p"); klad.className = "klad";
  var slagVak = document.createElement("p");
  slagVak.style.cssText = "font-size:1.3rem;color:#1b1f2a;text-align:center;min-height:2rem;";
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Volgende kaart";
  var rij = document.createElement("p"); rij.appendChild(knop);
  vlak.appendChild(klad); vlak.appendChild(slagVak); vlak.appendChild(rij);

  function naam(c) { return WAARDE[c.w] + " " + KLEUR[c.k].slice(0, 3); }

  function nieuw() {
    stapel = [];
    for (var k = 0; k < 4; k++) for (var w = 1; w <= 13; w++) stapel.push({ k: k, w: w });
    for (var i = stapel.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = stapel[i]; stapel[i] = stapel[j]; stapel[j] = t; }
    ronde = 0; mijnPunten = 0; zijnPunten = 0; klaarVlag = false;
    slagVak.textContent = "Druk op Volgende kaart.";
    klad.textContent = "Tien rondes; elke ronde trekt ieder één kaart.";
    Speelhal.bezig(0);
    teken();
  }

  function slag() {
    if (klaarVlag) return;
    if (ronde >= 10 || stapel.length < 2) return einde();
    var a = stapel.pop(), b = stapel.pop();
    ronde++;
    if (a.w > b.w) mijnPunten++; else if (b.w > a.w) zijnPunten++;
    slagVak.textContent = "Jij " + naam(a) + " - computer " + naam(b) + ": " +
      (a.w > b.w ? "jij wint" : b.w > a.w ? "computer wint" : "gelijk");
    Speelhal.bezig(mijnPunten);
    teken();
    if (ronde >= 10) einde();
  }

  function einde() {
    klaarVlag = true;
    var gewonnen = mijnPunten > zijnPunten;
    Speelhal.klaar({ score: mijnPunten, zetten: ronde, gewonnen: gewonnen,
      detail: "jij " + mijnPunten + " - computer " + zijnPunten });
  }

  function teken() {
    klad.textContent = "Ronde " + ronde + " van 10 - jij " + mijnPunten + " - computer " + zijnPunten;
  }

  knop.addEventListener("click", slag);
  document.addEventListener("keydown", function (e) { if (e.key === " ") slag(); });

  // Tien rondes lang trekt iedere speler één kaart; de hoogste kaart wint het
  // punt. Gelijkspel levert niemand een punt op. Na tien rondes wint wie de
  // meeste punten heeft.
  window.spelOpnieuw = nieuw;
  nieuw();
})();
