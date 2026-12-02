// Spelling Spelling: gevoelens: kies de juiste spelling.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [{"goed": "zenuwachtig", "fout": "zenuwachtug"}, {"goed": "verdrietig", "fout": "verdriedig"}, {"goed": "gelukkig", "fout": "gelukig"}, {"goed": "dankbaar", "fout": "dankbar"}, {"goed": "verlegen", "fout": "verleegen"}, {"goed": "tevreden", "fout": "tevrede"}, {"goed": "eenzaam", "fout": "eenszaam"}, {"goed": "verbaasd", "fout": "verbaast"}, {"goed": "opgewonden", "fout": "opgewonde"}, {"goed": "teleurgesteld", "fout": "teleurgestelt"}];
  var nr = 0, score = 0, klaar = false, begin = 0, bezig = false;
  var doos = document.createElement("div");
  doos.style.cssText = "display:flex;flex-direction:column;gap:.8rem;align-items:center;";
  vlak.appendChild(doos);
  var teller = document.createElement("p"); teller.className = "klad";
  var vraag = document.createElement("p"); vraag.style.cssText = "font-size:1.1rem;font-weight:600;text-align:center;";
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(2,minmax(120px,180px));gap:.6rem;";
  var melding = document.createElement("p"); melding.className = "klad";
  doos.appendChild(teller); doos.appendChild(vraag); doos.appendChild(rooster); doos.appendChild(melding);

  function schud(a) { for (var j = a.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[r]; a[r] = t; } return a; }
  function toon() {
    if (klaar) return;
    if (nr >= WOORDEN.length) return einde();
    teller.textContent = "Woord " + (nr + 1) + " van " + WOORDEN.length;
    melding.textContent = "";
    vraag.textContent = "Welke spelling is goed?";
    rooster.innerHTML = "";
    schud([WOORDEN[nr].goed, WOORDEN[nr].fout]).forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "font-size:1.05rem;min-height:54px;";
      b.textContent = o;
      b.addEventListener("click", function () { kies(o); });
      rooster.appendChild(b);
    });
  }
  function kies(o) {
    if (klaar || bezig) return;
    if (o === WOORDEN[nr].goed) {
      score += 10; Speelhal.bezig(score);
      melding.textContent = "Goed!";
      nr += 1;
      setTimeout(toon, 200);
    } else {
      bezig = true;
      melding.textContent = "Het is: " + WOORDEN[nr].goed;
      setTimeout(function () { bezig = false; nr += 1; toon(); }, 700);
    }
  }
  function einde() {
    klaar = true;
    vraag.textContent = "Klaar! Je scoorde " + score + " punten.";
    rooster.innerHTML = "";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, zetten: WOORDEN.length, gewonnen: score > 0, detail: (score / 10) + " van " + WOORDEN.length + " goed" });
  }
  function nieuw() { nr = 0; score = 0; klaar = false; bezig = false; begin = Date.now(); Speelhal.bezig(0); toon(); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();