// Wat hoort er niet bij? het lichaam. Wijs het woord aan dat er niet bij past.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 10;
  var score = 0, goed = 0, beurt = 0, klaar = false, vraag = "", juist = "", opties = [];
  var tijd = 60, begin = Date.now(), klokLoop = null;

  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:14px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  var P = [
    ["oog", "oor", "neus", "stoel"],
    ["hand", "voet", "knie", "bord"],
    ["tand", "tong", "lippen", "fiets"],
    ["haar", "hoofd", "wang", "regen"],
    ["hart", "long", "maag", "klok"],
    ["arm", "been", "rug", "tafel"],
    ["teen", "enkel", "heup", "brood"],
    ["schouder", "elleboog", "pols", "lamp"],
    ["nek", "buik", "kin", "tulp"],
    ["huid", "spier", "bot", "deur"]
  ];

  function nieuweVraag() {
    var k = P[Math.floor(Math.random() * P.length)];
    vraag = "Welk woord hoort er niet bij het rijtje van het lichaam?";
    juist = k[3];
    opties = schud([k[0], k[1], k[2], k[3]]);
    teken();
  }

  function nieuw() {
    score = 0; goed = 0; beurt = 0; klaar = false; tijd = 60; begin = Date.now();
    Speelhal.bezig(0);
    klad.textContent = "Nog 60 seconden.";
    nieuweVraag();
    clearInterval(klokLoop);
    klokLoop = setInterval(function () {
      tijd--;
      klad.textContent = "Nog " + tijd + " seconden \u2014 " + goed + " goed";
      if (tijd <= 0) einde();
    }, 1000);
  }

  function kies(waarde) {
    if (klaar) return;
    if (waarde === juist) { goed++; score += 10; Speelhal.bezig(score); }
    else { score = Math.max(0, score - 5); Speelhal.bezig(score); }
    beurt++;
    nieuweVraag();
  }

  function einde() {
    klaar = true;
    clearInterval(klokLoop);
    scherm.innerHTML = "";
    klad.textContent = "Klaar: " + goed + " goed, " + score + " punten.";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, zetten: beurt,
      gewonnen: goed > 0, detail: goed + " goed" });
  }

  function teken() {
    scherm.innerHTML = "";
    var kop = document.createElement("div");
    kop.style.cssText = "font-size:.95rem;color:#6b7280";
    kop.textContent = "Vraag " + (beurt + 1);
    scherm.appendChild(kop);
    var vr = document.createElement("div");
    vr.style.cssText = "font:700 1.25rem system-ui;text-align:center";
    vr.textContent = vraag;
    scherm.appendChild(vr);
    var rij = document.createElement("div");
    rij.style.cssText = "display:flex;gap:12px;flex-wrap:wrap;justify-content:center";
    opties.forEach(function (waarde) {
      var kn = document.createElement("button");
      kn.type = "button"; kn.className = "knopje klein";
      kn.style.cssText = "font:600 1.15rem system-ui;min-width:110px;min-height:60px";
      kn.textContent = waarde;
      kn.addEventListener("click", function () { kies(waarde); });
      rij.appendChild(kn);
    });
    scherm.appendChild(rij);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
