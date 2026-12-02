// Letters rapen: maak zoveel mogelijk woorden uit feest en taart.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["taart", "ballon", "kaars", "tafel", "feest", "slinger", "cadeau", "snoep", "limonade", "vulling", "jarig", "traktatie"];
  var gevonden = [], gebouwd = "";
  var pak = document.createElement("p");
  pak.className = "klad";
  vlak.appendChild(pak);
  var bouw = document.createElement("p");
  bouw.style.cssText = "font-size:1.6rem;font-weight:700;letter-spacing:4px;min-height:2rem;";
  vlak.appendChild(bouw);
  var bank = document.createElement("div");
  bank.className = "grid";
  bank.style.gridTemplateColumns = "repeat(7, 44px)";
  bank.style.gap = "6px";
  vlak.appendChild(bank);
  var knoppen = document.createElement("p");
  vlak.appendChild(knoppen);
  var wis = document.createElement("button");
  wis.type = "button"; wis.className = "knopje"; wis.textContent = "Wissen";
  wis.addEventListener("click", function () { gebouwd = ""; toon(); });
  knoppen.appendChild(wis);
  var klaarKnop = document.createElement("button");
  klaarKnop.type = "button"; klaarKnop.className = "knopje"; klaarKnop.textContent = "Klaar!";
  klaarKnop.style.marginLeft = "8px";
  klaarKnop.addEventListener("click", proef);
  knoppen.appendChild(klaarKnop);
  var LETTERS = "abcdefghijklmnoprstuvwz".split("");

  function nieuw() {
    gevonden = []; gebouwd = "";
    Speelhal.bezig(0);
    bank.innerHTML = "";
    LETTERS.forEach(function (l) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:44px;height:44px;font-size:1.1rem;";
      b.textContent = l.toUpperCase();
      b.addEventListener("click", function () { voeg(l); });
      bank.appendChild(b);
    });
    toon();
  }

  function voeg(l) { if (gebouwd.length < 12) { gebouwd += l; toon(); } }

  function toon() {
    pak.textContent = "Gevonden: " + gevonden.length + " van " + WOORDEN.length +
      (gevonden.length ? " (" + gevonden.join(", ") + ")" : "");
    bouw.textContent = gebouwd.toUpperCase() || "_";
  }

  function proef() {
    var w = gebouwd.toLowerCase();
    if (WOORDEN.indexOf(w) >= 0 && gevonden.indexOf(w) < 0) {
      gevonden.push(w);
      Speelhal.bezig(gevonden.length * 10);
    }
    gebouwd = "";
    toon();
    if (gevonden.length === WOORDEN.length) {
      Speelhal.klaar({ score: WOORDEN.length * 10, gewonnen: true, detail: "alle woorden gevonden" });
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
