// Rekenen: aftrekken tot 1000. Zoveel sommen goed in 60 seconden.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var TIJD = 60, MAX = 1000;
  var score = 0, goed = 0, fout = 0, klaar = false, begin = 0, rest = TIJD, antwoord = 0, klokTik = null;

  var doos = document.createElement("div");
  doos.style.cssText = "display:flex;flex-direction:column;gap:.8rem;align-items:center;";
  vlak.appendChild(doos);
  var som = document.createElement("p");
  som.style.cssText = "font-size:2.1rem;font-weight:700;margin:.2rem 0;";
  var klok = document.createElement("p");
  klok.className = "klad";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(2,minmax(110px,150px));gap:.6rem;";
  doos.appendChild(som);
  doos.appendChild(klok);
  doos.appendChild(rooster);

  function maakSom() {
    var a = 2 + Math.floor(Math.random() * (MAX - 1));
    var b = 1 + Math.floor(Math.random() * (a - 1));
    antwoord = a - b;
    som.textContent = a + " - " + b + " = ?";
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
    if (getal === antwoord) { score += 10; goed++; } else { score = Math.max(0, score - 5); fout++; }
    Speelhal.bezig(score);
    if (score < 0) score = 0;
    maakSom();
  }
  function tik() {
    if (klaar) return;
    rest -= 1;
    klok.textContent = "Nog " + rest + " seconden";
    if (rest <= 0) einde();
  }
  function einde() {
    if (klaar) return;
    klaar = true;
    clearInterval(klokTik);
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, zetten: goed + fout, gewonnen: goed > 0,
      detail: goed + " goed, " + fout + " fout" });
  }
  function nieuw() {
    score = 0; goed = 0; fout = 0; klaar = false; rest = TIJD; begin = Date.now();
    if (klokTik) clearInterval(klokTik);
    klok.textContent = "Nog " + rest + " seconden";
    Speelhal.bezig(0);
    maakSom();
    klokTik = setInterval(tik, 1000);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
