// Woorden sorteren: vissen. Kies bij elk vis de juiste groep.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [{"w": "karper", "c": "zoetwatervissen"}, {"w": "snoek", "c": "zoetwatervissen"}, {"w": "forel", "c": "zoetwatervissen"}, {"w": "baars", "c": "zoetwatervissen"}, {"w": "brasem", "c": "zoetwatervissen"}, {"w": "voorn", "c": "zoetwatervissen"}, {"w": "haring", "c": "zeevissen"}, {"w": "kabeljauw", "c": "zeevissen"}, {"w": "makreel", "c": "zeevissen"}, {"w": "schol", "c": "zeevissen"}, {"w": "tonijn", "c": "zeevissen"}, {"w": "krab", "c": "schaaldieren"}, {"w": "kreeft", "c": "schaaldieren"}, {"w": "garnaal", "c": "schaaldieren"}];
  var CATS = ["zoetwatervissen", "zeevissen", "schaaldieren"];
  var nr = 0, klaar = false, begin = 0, bezig = false;

  var doos = document.createElement("div");
  doos.style.cssText = "display:flex;flex-direction:column;gap:.7rem;align-items:center;";
  vlak.appendChild(doos);
  var teller = document.createElement("p");
  teller.className = "klad";
  var woord = document.createElement("p");
  woord.style.cssText = "font-size:1.8rem;font-weight:700;margin:.3rem 0;";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(2,minmax(120px,190px));gap:.6rem;";
  doos.appendChild(teller);
  doos.appendChild(woord);
  doos.appendChild(rooster);

  function tekenCats() {
    rooster.innerHTML = "";
    CATS.forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje klein";
      b.style.cssText = "min-height:52px;font-size:1rem;padding:.5rem;";
      b.textContent = c;
      b.addEventListener("click", function (e) { kies(c, e.target); });
      rooster.appendChild(b);
    });
  }
  function toonVolgende() {
    if (klaar) return;
    if (nr >= WOORDEN.length) { einde(); return; }
    teller.textContent = "Vis " + (nr + 1) + " van " + WOORDEN.length;
    woord.textContent = WOORDEN[nr].w;
    tekenCats();
  }
  function kies(c, knop) {
    if (klaar || bezig) return;
    if (c === WOORDEN[nr].c) {
      nr += 1;
      Speelhal.bezig(nr);
      toonVolgende();
    } else {
      bezig = true;
      knop.style.background = "#fbe3e3";
      knop.style.outline = "3px solid #c0272d";
      setTimeout(function () { bezig = false; tekenCats(); }, 350);
    }
  }
  function einde() {
    klaar = true;
    woord.textContent = "Klaar!";
    rooster.innerHTML = "";
    Speelhal.klaar({ score: WOORDEN.length, tijdMs: Date.now() - begin, zetten: WOORDEN.length, gewonnen: true,
      detail: "alle vissen gesorteerd" });
  }
  function nieuw() {
    nr = 0; klaar = false; bezig = false; begin = Date.now();
    Speelhal.bezig(0);
    toonVolgende();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
