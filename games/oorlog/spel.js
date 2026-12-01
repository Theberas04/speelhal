
// Oorlog: het snelste kaartspel dat iedereen kent.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUR = ["harten", "ruiten", "klaveren", "schoppen"];
  var WAARDE = ["", "aas", "2", "3", "4", "5", "6", "7", "8", "9", "10", "boer", "vrouw", "heer"];
  var mijn, zijn, pot, ronde, klaarVlag;
  var klad = document.createElement("p"); klad.className = "klad";
  var slagVak = document.createElement("p");
  slagVak.style.cssText = "font-size:1.3rem;color:#1b1f2a;text-align:center;";
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Volgende slag";
  var rij = document.createElement("p"); rij.appendChild(knop);
  var stand = document.createElement("p"); stand.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(slagVak); vlak.appendChild(rij); vlak.appendChild(stand);

  function naam(c) { return WAARDE[c.w] + " " + KLEUR[c.k].slice(0, 3); }

  function nieuw() {
    var dek = [];
    for (var k = 0; k < 4; k++) for (var w = 1; w <= 13; w++) dek.push({ k: k, w: w });
    for (var i = dek.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = dek[i]; dek[i] = dek[j]; dek[j] = t; }
    mijn = dek.slice(0, 26); zijn = dek.slice(26);
    pot = []; ronde = 0; klaarVlag = false;
    slagVak.textContent = "Druk op Volgende slag.";
    klad.textContent = "Elke slag draait de bovenste kaart; de hoogste wint beide.";
    Speelhal.bezig(0);
    teken();
  }

  function slag() {
    if (klaarVlag) return;
    if (!mijn.length || !zijn.length) return einde();
    var a = mijn.shift(), b = zijn.shift();
    pot.push(a, b);
    ronde++;
    var mijnWint = a.w >= b.w;
    if (a.w === b.w) {
      slagVak.textContent = "Gelijk: " + naam(a) + " tegen " + naam(b) + ". De pot (" + pot.length + ") blijft liggen.";
    } else {
      slagVak.textContent = "Jij " + naam(a) + " - computer " + naam(b) + ": " + (mijnWint ? "jij wint" : "computer wint");
      if (mijnWint) { for (var i = 0; i < pot.length; i++) mijn.push(pot[i]); }
      else { for (var j = 0; j < pot.length; j++) zijn.push(pot[j]); }
      pot = [];
    }
    Speelhal.bezig(mijn.length);
    teken();
    if (!mijn.length) einde();
    else if (!zijn.length) einde();
  }

  function einde() {
    klaarVlag = true;
    var gewonnen = mijn.length > zijn.length;
    Speelhal.klaar({ score: mijn.length, zetten: ronde, gewonnen: gewonnen,
      detail: gewonnen ? "alle kaarten veroverd" : "kaarten verloren" });
  }

  function teken() {
    stand.textContent = "Jij: " + mijn.length + " kaarten - computer: " + zijn.length + " kaarten - pot: " + pot.length + " - slagen: " + ronde;
  }

  knop.addEventListener("click", slag);
  document.addEventListener("keydown", function (e) { if (e.key === " ") slag(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
