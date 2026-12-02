// rekenen met plus en min (groep 8): Zoveel mogelijk sommen goed.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 10;
  var goed = 0, klaar = false, begin = 0, antwoord = 0, vraag = "";

  var doos = document.createElement("div");
  doos.style.cssText = "display:flex;flex-direction:column;gap:.8rem;align-items:center;";
  vlak.appendChild(doos);
  var teller = document.createElement("p");
  teller.className = "klad";
  var som = document.createElement("p");
  som.style.cssText = "font-size:2.1rem;font-weight:700;margin:.2rem 0;";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(2,minmax(96px,140px));gap:.6rem;";
  doos.appendChild(teller);
  doos.appendChild(som);
  doos.appendChild(rooster);

  function schud(a) {
    for (var j = a.length - 1; j > 0; j--) {
      var r = Math.floor(Math.random() * (j + 1));
      var t = a[j]; a[j] = a[r]; a[r] = t;
    }
    return a;
  }

  function maakSom() {
    var a = 2 + Math.floor(Math.random() * 500000);
    var b = 1 + Math.floor(Math.random() * 500000);
    if (Math.random() < 0.5) {
      antwoord = a + b;
      vraag = a + " + " + b + " = ?";
    } else {
      if (a < b) { var t = a; a = b; b = t; }
      antwoord = a - b;
      vraag = a + " - " + b + " = ?";
    }
  }

  function maakOpties() {
    var opties = [antwoord], poging = 0;
    while (opties.length < 4 && poging++ < 60) {
      var k = antwoord + Math.floor(Math.random() * 9) - 4;
      if (k >= 0 && opties.indexOf(k) < 0) opties.push(k);
    }
    while (opties.length < 4) opties.push(antwoord + opties.length * 3 + 1);
    return schud(opties);
  }

  function toon() {
    teller.textContent = "Som " + (goed + 1) + " van " + AANTAL;
    som.style.color = "";
    som.textContent = vraag;
    rooster.innerHTML = "";
    maakOpties().forEach(function (g) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje klein";
      b.style.cssText = "font-size:1.3rem;min-height:52px;";
      b.textContent = g;
      b.addEventListener("click", function () { kies(g); });
      rooster.appendChild(b);
    });
  }

  function kies(g) {
    if (klaar) return;
    if (g === antwoord) {
      goed += 1;
      Speelhal.bezig(goed);
      if (goed >= AANTAL) { einde(); return; }
      maakSom();
      toon();
    } else {
      som.style.color = "#c0272d";
      setTimeout(function () { som.style.color = ""; }, 200);
    }
  }

  function einde() {
    klaar = true;
    rooster.innerHTML = "";
    som.textContent = goed + " van " + AANTAL + " goed!";
    Speelhal.klaar({
      score: goed,
      tijdMs: Date.now() - begin,
      zetten: AANTAL,
      gewonnen: goed >= Math.ceil(AANTAL / 2),
      detail: goed + " van " + AANTAL + " sommen goed"
    });
  }

  function nieuw() {
    goed = 0; klaar = false; begin = Date.now();
    Speelhal.bezig(0);
    maakSom();
    toon();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
