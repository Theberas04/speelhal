// Rijmwoorden: muziek. Tik twee woorden die op elkaar rijmen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PAREN = [["noot", "boot"], ["maat", "straat"], ["lied", "riet"], ["fluit", "fruit"], ["toon", "troon"], ["gitaar", "snaar"]];
  var GROEP = {};
  PAREN.forEach(function (p, i) { GROEP[p[0]] = i; GROEP[p[1]] = i; });
  var woorden = [], gekozen = [], gevonden = 0, pogingen = 0, klaar = false, bezig = false, tijdklok = 0;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(3,minmax(90px,1fr));gap:.6rem;";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(rooster); vlak.appendChild(klad);

  function nieuw() {
    clearTimeout(tijdklok);
    woorden = Object.keys(GROEP).sort(function () { return Math.random() - 0.5; });
    gekozen = []; gevonden = 0; pogingen = 0; klaar = false; bezig = false;
    klad.textContent = "Tik twee woorden die op elkaar rijmen.";
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    rooster.innerHTML = "";
    woorden.forEach(function (w) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "min-height:56px;font-size:1rem;font-weight:600";
      if (GROEP[w] === -1) { b.style.background = "#d8f3e2"; b.style.color = "#0f9d58"; }
      else if (gekozen.indexOf(w) >= 0) { b.style.background = "#dbe7ff"; }
      b.textContent = w;
      b.addEventListener("click", function () { kies(w); });
      rooster.appendChild(b);
    });
  }

  function kies(w) {
    if (klaar || bezig || GROEP[w] === -1 || gekozen.indexOf(w) >= 0) return;
    gekozen.push(w);
    if (gekozen.length < 2) {
      Speelhal.bezig(gekozen.length);
      teken();
      return;
    }
    pogingen += 1;
    var a = gekozen[0], b = gekozen[1];
    if (GROEP[a] === GROEP[b]) {
      GROEP[a] = -1; GROEP[b] = -1; gevonden += 1;
      gekozen = [];
      Speelhal.bezig(gevonden);
      teken();
      if (gevonden >= PAREN.length) {
        klaar = true;
        klad.textContent = "Alle rijmwoorden gevonden in " + pogingen + " pogingen!";
        Speelhal.klaar({ score: Math.max(0, gevonden * 20 - (pogingen - gevonden) * 5), zetten: pogingen, gewonnen: true, detail: gevonden + " paren in " + pogingen + " pogingen" });
      }
    } else {
      bezig = true;
      klad.textContent = "Die rijmen niet op elkaar.";
      teken();
      tijdklok = setTimeout(function () { gekozen = []; bezig = false; teken(); }, 700);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
