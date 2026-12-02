// Sommenrace: aftrekken tot 1000. Tien sommen goed zo snel mogelijk.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var MAX = 1000, AANTAL = 10;
  var goed = 0, klaar = false, begin = 0, antwoord = 0;

  var doos = document.createElement("div");
  doos.style.cssText = "display:flex;flex-direction:column;gap:.8rem;align-items:center;";
  vlak.appendChild(doos);
  var teller = document.createElement("p");
  teller.className = "klad";
  var som = document.createElement("p");
  som.style.cssText = "font-size:2.1rem;font-weight:700;margin:.2rem 0;";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(2,minmax(110px,150px));gap:.6rem;";
  doos.appendChild(teller);
  doos.appendChild(som);
  doos.appendChild(rooster);

  function maakSom() {
    var a = 2 + Math.floor(Math.random() * (MAX - 1));
    var b = 1 + Math.floor(Math.random() * (a - 1));
    antwoord = a - b;
    som.textContent = a + " - " + b + " = ?";
    teller.textContent = "Som " + (goed + 1) + " van " + AANTAL;
    tekenKnoppen();
  }
  function tekenKnoppen() {
    rooster.innerHTML = "";
    var opties = [antwoord];
    while (opties.length < 4) {
      var k = antwoord + Math.floor(Math.random() * 7) - 3;
      if (k >= 0 && opties.indexOf(k) < 0) opties.push(k);
    }
    opties.sort(function () { return Math.random() - 0.5; });
    opties.forEach(function (getal) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje klein";
      knop.style.fontSize = "1.3rem";
      knop.textContent = getal;
      knop.addEventListener("click", function () { kies(getal); });
      rooster.appendChild(knop);
    });
  }
  function kies(getal) {
    if (klaar) return;
    if (getal === antwoord) {
      goed += 1;
      Speelhal.bezig(goed);
      if (goed >= AANTAL) { einde(); return; }
      maakSom();
    } else {
      som.style.color = "#c0272d";
      setTimeout(function () { som.style.color = ""; }, 200);
    }
  }
  function einde() {
    klaar = true;
    Speelhal.klaar({ score: goed, tijdMs: Date.now() - begin, zetten: AANTAL, gewonnen: true,
      detail: AANTAL + " sommen in " + ((Date.now() - begin) / 1000).toFixed(1) + " s" });
  }
  function nieuw() {
    goed = 0; klaar = false; begin = Date.now();
    Speelhal.bezig(0);
    maakSom();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
