// Woorden sorteren: huisdieren -- kies bij elk woord de juiste groep.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [{"w": "konijn", "c": "knaagdieren"}, {"w": "hamster", "c": "knaagdieren"}, {"w": "cavia", "c": "knaagdieren"}, {"w": "muis", "c": "knaagdieren"}, {"w": "rat", "c": "knaagdieren"}, {"w": "gerbil", "c": "knaagdieren"}, {"w": "parkiet", "c": "vogels"}, {"w": "kanarie", "c": "vogels"}, {"w": "papegaai", "c": "vogels"}, {"w": "duif", "c": "vogels"}, {"w": "tortel", "c": "vogels"}, {"w": "merel", "c": "vogels"}, {"w": "goudvis", "c": "waterdieren"}, {"w": "guppy", "c": "waterdieren"}, {"w": "neonvis", "c": "waterdieren"}, {"w": "schildpad", "c": "waterdieren"}, {"w": "siervis", "c": "waterdieren"}, {"w": "slang", "c": "waterdieren"}];
  var CATS = ["knaagdieren", "vogels", "waterdieren"];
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