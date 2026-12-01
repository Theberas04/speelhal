// zinnen-bouwen: zet de woorden in de juiste volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ZINNEN = ["de hond rent door de tuin", "oma bakt een appeltaart voor het feest", "de trein rijdt langzaam door de bergen", "twee kinderen bouwen een kasteel van zand", "de bakker verkoopt vers brood op de markt", "morgen gaan we samen naar de dierentuin", "in de winter schaatsen we op het ijs"];
  var ronde, score, doel, gekozen, rest, gecontroleerd, slot, klaar;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:14px;align-items:center;max-width:680px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    ronde = 0; score = 0; klaar = false; slot = false;
    Speelhal.bezig(0);
    laadZin();
  }

  function laadZin() {
    doel = ZINNEN[ronde].split(" ");
    var poging = 0;
    do { rest = doel.slice().sort(function () { return Math.random() - 0.5; }); poging++; }
    while (rest.join(" ") === doel.join(" ") && poging < 20);
    gekozen = []; gecontroleerd = false; slot = false;
    teken();
  }

  function naarGeplakt(i) {
    if (klaar || slot) return;
    gekozen.push(rest.splice(i, 1)[0]);
    gecontroleerd = false;
    teken();
  }

  function naarRest(i) {
    if (klaar || slot) return;
    rest.push(gekozen.splice(i, 1)[0]);
    gecontroleerd = false;
    teken();
  }

  function teken() {
    scherm.innerHTML = "";
    var teller = document.createElement("p");
    teller.className = "klad";
    teller.textContent = "Zin " + (ronde + 1) + " van " + ZINNEN.length;
    scherm.appendChild(teller);
    var bouw = bouwRij(gekozen, naarRest, "de zin");
    scherm.appendChild(bouw);
    var keuze = bouwRij(rest, naarGeplakt, "nog te kiezen");
    keuze.style.opacity = ".85";
    scherm.appendChild(keuze);
    if (rest.length === 0 && !gecontroleerd && !slot && !klaar) controleer();
  }

  function bouwRij(woorden, bijKlik, naam) {
    var rij = document.createElement("div");
    rij.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;justify-content:center;min-height:48px;" +
      "align-items:center;padding:8px;border:1px dashed #d5d9e4;border-radius:10px;width:100%";
    if (!woorden.length) {
      var leeg = document.createElement("span");
      leeg.className = "klad";
      leeg.textContent = naam;
      rij.appendChild(leeg);
    }
    woorden.forEach(function (w, i) {
      var knop = document.createElement("button");
      knop.type = "button"; knop.className = "knopje klein";
      knop.textContent = w;
      knop.addEventListener("click", function () { bijKlik(i); });
      rij.appendChild(knop);
    });
    return rij;
  }

  function controleer() {
    gecontroleerd = true;
    if (gekozen.join(" ") === doel.join(" ")) {
      score += 10; Speelhal.bezig(score); klad.textContent = "Goed!";
      slot = true;
      setTimeout(function () {
        ronde++;
        if (ronde >= ZINNEN.length) return einde();
        laadZin();
      }, 900);
    } else {
      klad.textContent = "Dat klopt nog niet: klik een woord aan om het terug te zetten.";
    }
  }

  function einde() {
    klaar = true; slot = false;
    var max = ZINNEN.length * 10;
    klad.textContent = "Klaar! " + score + " van " + max + " punten.";
    Speelhal.klaar({ score: score, gewonnen: score >= max / 2, detail: score / 10 + " van " + ZINNEN.length + " zinnen" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
