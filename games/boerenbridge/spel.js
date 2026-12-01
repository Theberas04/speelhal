
// Boerenbridge: speel vijf slagen tegen de computer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUR = ["harten", "ruiten", "klaveren", "schoppen"];
  var WAARDE = ["", "aas", "2", "3", "4", "5", "6", "7", "8", "9", "10", "boer", "vrouw", "heer"];
  var BOD = true;
  var hand, comp, slag, spelerSlagen, compSlagen, bod, fase, klaarVlag, resultaat;
  var klad = document.createElement("p"); klad.className = "klad";
  var biedRij = document.createElement("p"); biedRij.className = "grid";
  biedRij.style.gridTemplateColumns = "repeat(5, 1fr)"; biedRij.style.gap = "6px";
  var handRij = document.createElement("p"); handRij.className = "grid";
  handRij.style.gridTemplateColumns = "repeat(5, 1fr)"; handRij.style.gap = "6px";
  var uitslag = document.createElement("p"); uitslag.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(biedRij); vlak.appendChild(handRij); vlak.appendChild(uitslag);

  function naam(c) { return WAARDE[c.w] + " " + KLEUR[c.k].slice(0, 3); }

  function nieuw() {
    var dek = [];
    for (var k = 0; k < 4; k++) for (var w = 1; w <= 13; w++) dek.push({ k: k, w: w });
    for (var i = dek.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = dek[i]; dek[i] = dek[j]; dek[j] = t; }
    hand = []; comp = [];
    for (var n = 0; n < 5; n++) { hand.push(dek.pop()); comp.push(dek.pop()); }
    slag = 0; spelerSlagen = 0; compSlagen = 0; klaarVlag = false; resultaat = "";
    if (BOD) { fase = "bieden"; bod = 0; } else { fase = "spelen"; bod = -1; }
    klad.textContent = BOD ? "Bied hoeveel slagen je denkt te halen." : "Speel je kaarten; wie de meeste slagen haalt wint.";
    Speelhal.bezig(0);
    teken();
  }

  function speel(i) {
    if (klaarVlag || fase !== "spelen" || !hand[i]) return;
    var mijn = hand.splice(i, 1)[0];
    var zijn = comp.splice(Math.floor(Math.random() * comp.length), 1)[0];
    var gewonnen = mijn.w >= zijn.w;
    if (gewonnen) spelerSlagen++; else compSlagen++;
    slag++;
    resultaat = "Jij " + naam(mijn) + " - computer " + naam(zijn) + ": " + (gewonnen ? "jij wint de slag" : "computer wint de slag");
    Speelhal.bezig(spelerSlagen);
    teken();
    if (slag >= 5 || !hand.length || !comp.length) einde();
  }

  function einde() {
    klaarVlag = true;
    var gewonnen = BOD ? spelerSlagen === bod : spelerSlagen > compSlagen;
    uitslag.textContent = "Klaar: jij " + spelerSlagen + " slagen, computer " + compSlagen +
      (BOD ? " (bod " + bod + ")" : "") + ".";
    Speelhal.klaar({ score: spelerSlagen, zetten: 5, gewonnen: gewonnen,
      detail: "jij " + spelerSlagen + " - computer " + compSlagen + (BOD ? " (bod " + bod + ")" : "") });
  }

  function kiesBod(b) { if (klaarVlag) return; bod = b; fase = "spelen"; teken(); }

  function teken() {
    biedRij.innerHTML = "";
    if (fase === "bieden") {
      for (var b = 1; b <= 5; b++) {
        var kn = document.createElement("button");
        kn.type = "button"; kn.className = "knopje klein"; kn.textContent = "Bod " + b;
        (function (bb) { kn.addEventListener("click", function () { kiesBod(bb); }); })(b);
        biedRij.appendChild(kn);
      }
    }
    handRij.innerHTML = "";
    for (var i = 0; i < hand.length; i++) {
      var c = hand[i];
      var kn2 = document.createElement("button");
      kn2.type = "button"; kn2.className = "knopje klein"; kn2.textContent = naam(c);
      (function (ii) { kn2.addEventListener("click", function () { speel(ii); }); })(i);
      handRij.appendChild(kn2);
    }
    if (fase === "spelen") klad.textContent = "Slag " + (slag + 1) + " van 5. Jij: " + spelerSlagen +
      " - computer: " + compSlagen;
    if (resultaat) uitslag.textContent = resultaat;
    if (klaarVlag) uitslag.textContent = "Klaar: jij " + spelerSlagen + " slagen, computer " + compSlagen + ".";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
