// Woorden sorteren: de lente -- kies bij elk woord de juiste groep.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [{"w": "tulp", "c": "bloemen"}, {"w": "narcis", "c": "bloemen"}, {"w": "krokus", "c": "bloemen"}, {"w": "hyacint", "c": "bloemen"}, {"w": "madelief", "c": "bloemen"}, {"w": "viool", "c": "bloemen"}, {"w": "bij", "c": "dieren"}, {"w": "vlinder", "c": "dieren"}, {"w": "kuiken", "c": "dieren"}, {"w": "lam", "c": "dieren"}, {"w": "vogel", "c": "dieren"}, {"w": "konijn", "c": "dieren"}, {"w": "regen", "c": "weer"}, {"w": "zon", "c": "weer"}, {"w": "wolk", "c": "weer"}, {"w": "onweer", "c": "weer"}, {"w": "dauw", "c": "weer"}, {"w": "warmte", "c": "weer"}];
  var CATS = ["bloemen", "dieren", "weer"];
  var nr = 0, klaar = false, begin = 0, bezig = false;
  var doos = document.createElement("div");
  doos.style.cssText = "display:flex;flex-direction:column;gap:.7rem;align-items:center;";
  vlak.appendChild(doos);
  var teller = document.createElement("p"); teller.className = "klad";
  var woordtekst = document.createElement("p");
  woordtekst.style.cssText = "font-size:1.8rem;font-weight:700;margin:.3rem 0;";
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(2,minmax(120px,190px));gap:.6rem;";
  doos.appendChild(teller); doos.appendChild(woordtekst); doos.appendChild(rooster);

  function tekenCats() {
    rooster.innerHTML = "";
    CATS.forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "min-height:52px;font-size:1rem;padding:.5rem;";
      b.textContent = c;
      b.addEventListener("click", function (e) { kies(c, e.target); });
      rooster.appendChild(b);
    });
  }
  function toonVolgende() {
    if (klaar) return;
    if (nr >= WOORDEN.length) { einde(); return; }
    teller.textContent = "Woord " + (nr + 1) + " van " + WOORDEN.length;
    woordtekst.textContent = WOORDEN[nr].w;
    tekenCats();
  }
  function kies(c, knop) {
    if (klaar || bezig) return;
    if (c === WOORDEN[nr].c) { nr += 1; Speelhal.bezig(nr); toonVolgende(); }
    else {
      bezig = true;
      knop.style.background = "#fbe3e3"; knop.style.outline = "3px solid #c0272d";
      setTimeout(function () { bezig = false; tekenCats(); }, 350);
    }
  }
  function einde() {
    klaar = true;
    woordtekst.textContent = "Klaar!";
    rooster.innerHTML = "";
    Speelhal.klaar({ score: WOORDEN.length, tijdMs: Date.now() - begin, zetten: WOORDEN.length, gewonnen: true, detail: "alle woorden gesorteerd" });
  }
  function nieuw() { nr = 0; klaar = false; bezig = false; begin = Date.now(); Speelhal.bezig(0); toonVolgende(); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();