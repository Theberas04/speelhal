// Lego-auto bouwen: kies precies de onderdelen die bij de auto horen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var NODIG = { "Wiel": 4, "Chassis": 1, "Motor": 1, "Stuur": 1, "Raam": 1 };
  var ALLE = ["Wiel", "Chassis", "Motor", "Stuur", "Raam", "Vleugel", "Zwembad", "Boom", "Pizza"];
  var gekozen, zetten, klaar, startTijd, ronde;
  var lijst = document.createElement("div");
  lijst.style.cssText = "display:flex;flex-wrap:wrap;gap:.4rem;max-width:520px;justify-content:center";
  vlak.appendChild(lijst);
  var overzicht = document.createElement("p");
  overzicht.style.cssText = "font-weight:600";
  vlak.appendChild(overzicht);
  var klad = document.createElement("p"); klad.className = "klad";
  klad.textContent = "Klik precies de onderdelen die nodig zijn: 4 wielen, 1 chassis, 1 motor, 1 stuur en 1 raam.";
  vlak.appendChild(klad);

  function nieuw() {
    gekozen = {}; zetten = 0; klaar = false; startTijd = performance.now();
    Speelhal.bezig(0);
    teken();
  }

  function kies(naam) {
    if (klaar) return;
    gekozen[naam] = (gekozen[naam] || 0) + 1;
    zetten++;
    Speelhal.bezig(zetten);
    teken();
    check();
  }

  function check() {
    var goed = true;
    for (var n in NODIG) { if ((gekozen[n] || 0) !== NODIG[n]) goed = false; }
    for (var a in gekozen) { if (!(a in NODIG)) goed = false; }
    if (goed) einde();
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: zetten, tijdMs: Math.round(performance.now() - startTijd), zetten: zetten, gewonnen: true, detail: "auto in " + zetten + " klikken compleet" });
  }

  function teken() {
    lijst.innerHTML = "";
    ALLE.forEach(function (naam) {
      var k = document.createElement("button");
      k.type = "button"; k.className = "knopje klein"; k.textContent = naam;
      k.addEventListener("click", function () { kies(naam); });
      lijst.appendChild(k);
    });
    var tekst = [];
    for (var n in NODIG) tekst.push(" \u00b7 " + n + " " + (gekozen[n] || 0) + "/" + NODIG[n]);
    overzicht.textContent = "Gekozen:" + (tekst.join("") || " nog niets") + "   (klikken: " + zetten + ")";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();