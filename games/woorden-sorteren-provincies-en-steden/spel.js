// Woorden sorteren: provincies en steden. Kies bij elk woord de juiste groep.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [{"w": "friesland", "c": "provincies"}, {"w": "drenthe", "c": "provincies"}, {"w": "overijssel", "c": "provincies"}, {"w": "gelderland", "c": "provincies"}, {"w": "flevoland", "c": "provincies"}, {"w": "zeeland", "c": "provincies"}, {"w": "brabant", "c": "provincies"}, {"w": "limburg", "c": "provincies"}, {"w": "amsterdam", "c": "steden"}, {"w": "rotterdam", "c": "steden"}, {"w": "utrecht", "c": "steden"}, {"w": "leiden", "c": "steden"}, {"w": "delft", "c": "steden"}, {"w": "haarlem", "c": "steden"}, {"w": "alkmaar", "c": "steden"}, {"w": "assen", "c": "steden"}, {"w": "zwolle", "c": "steden"}, {"w": "middelburg", "c": "steden"}];
  var CATS = ["provincies", "steden"];
  var nr = 0, klaar = false, begin = 0, bezig = false;
  var doos = document.createElement("div");
  doos.style.cssText = "display:flex;flex-direction:column;gap:.7rem;align-items:center;";
  vlak.appendChild(doos);
  var teller = document.createElement("p"); teller.className = "klad";
  var woord = document.createElement("p"); woord.style.cssText = "font-size:1.8rem;font-weight:700;margin:.3rem 0;";
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(2,minmax(120px,200px));gap:.6rem;";
  doos.appendChild(teller); doos.appendChild(woord); doos.appendChild(rooster);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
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
    woord.textContent = WOORDEN[nr].w;
    tekenCats();
  }
  function kies(c, knop) {
    if (klaar || bezig) return;
    if (c === WOORDEN[nr].c) { nr += 1; Speelhal.bezig(nr); toonVolgende(); }
    else { bezig = true; knop.style.background = "#fbe3e3"; knop.style.outline = "3px solid #c0272d"; setTimeout(function () { bezig = false; tekenCats(); }, 350); }
  }
  function einde() {
    klaar = true; woord.textContent = "Klaar!"; rooster.innerHTML = "";
    Speelhal.klaar({ score: WOORDEN.length, tijdMs: Date.now() - begin, zetten: WOORDEN.length, gewonnen: true, detail: "alle woorden gesorteerd" });
  }
  function nieuw() { nr = 0; klaar = false; bezig = false; begin = Date.now(); Speelhal.bezig(0); toonVolgende(); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
