// quiz: vervoer: tien meerkeuzevragen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [{"v": "Waarmee rijd je op de weg?", "o": ["de fiets", "het schip", "de raket"], "j": 0}, {"v": "Wat vliegt door de lucht?", "o": ["de trein", "het vliegtuig", "de boot"], "j": 1}, {"v": "Wat vaart over het water?", "o": ["de bus", "de scooter", "de boot"], "j": 2}, {"v": "Waar rijd je op de rails?", "o": ["de trein", "de auto", "de fiets"], "j": 0}, {"v": "Welk voertuig heeft twee wielen?", "o": ["de vrachtwagen", "de fiets", "de tram"], "j": 1}, {"v": "Waarmee ga je de lucht in met een ballon?", "o": ["de helikopter", "de bus", "de kano"], "j": 0}, {"v": "Wat gebruik je om te sturen op de fiets?", "o": ["de motor", "het stuur", "de remmen"], "j": 1}, {"v": "Waar wacht je op de bus?", "o": ["de garage", "de halte", "de haven"], "j": 1}, {"v": "Wat doe je voordat je oversteekt?", "o": ["kijken", "bellen", "rennen"], "j": 0}, {"v": "Wat heb je op je hoofd op de fiets?", "o": ["een helm", "een muts", "een hoed"], "j": 0}];
  var nr = 0, score = 0, klaar = false, begin = 0, bezig = false;
  var doos = document.createElement("div");
  doos.style.cssText = "display:flex;flex-direction:column;gap:.8rem;align-items:center;";
  vlak.appendChild(doos);
  var teller = document.createElement("p"); teller.className = "klad";
  var vraag = document.createElement("p"); vraag.style.cssText = "font-size:1.15rem;font-weight:600;text-align:center;max-width:22rem;";
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(1,minmax(180px,260px));gap:.5rem;";
  var melding = document.createElement("p"); melding.className = "klad";
  doos.appendChild(teller); doos.appendChild(vraag); doos.appendChild(rooster); doos.appendChild(melding);

  function toon() {
    if (klaar) return;
    if (nr >= VRAGEN.length) return einde();
    teller.textContent = "Vraag " + (nr + 1) + " van " + VRAGEN.length;
    melding.textContent = "";
    vraag.textContent = VRAGEN[nr].v;
    rooster.innerHTML = "";
    VRAGEN[nr].o.forEach(function (o, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "min-height:50px;font-size:1rem;";
      b.textContent = o;
      b.addEventListener("click", function () { kies(i); });
      rooster.appendChild(b);
    });
  }
  function kies(i) {
    if (klaar || bezig) return;
    if (i === VRAGEN[nr].j) { score += 10; Speelhal.bezig(score); melding.textContent = "Goed!"; nr += 1; setTimeout(toon, 250); }
    else { bezig = true; melding.textContent = "Het goede antwoord is: " + VRAGEN[nr].o[VRAGEN[nr].j]; setTimeout(function () { bezig = false; nr += 1; toon(); }, 800); }
  }
  function einde() {
    klaar = true;
    vraag.textContent = "Klaar! Je scoorde " + score + " punten.";
    rooster.innerHTML = "";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, zetten: VRAGEN.length, gewonnen: score > 0, detail: (score / 10) + " van " + VRAGEN.length + " goed" });
  }
  function nieuw() { nr = 0; score = 0; klaar = false; bezig = false; begin = Date.now(); Speelhal.bezig(0); toon(); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
