// Spelling: kies de juiste spelling van een woord uit balsporten.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [["voetbal", "voetball"], ["tennis", "tenis"], ["basketbal", "basketball"], ["keeper", "kieper"], ["handschoen", "handschroen"], ["penalty", "pennalty"], ["hockey", "hocky"], ["scheidsrechter", "scheidrechter"], ["doelpunt", "doelpuntt"], ["wedstrijd", "wedstrijt"]];
  var volgorde, score, goed, klaar;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:14px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    volgorde = 0; score = 0; goed = 0; klaar = false;
    Speelhal.bezig(0);
    teken();
  }
  function kies(juist) {
    if (klaar) return;
    if (juist) { goed++; score += 10; Speelhal.bezig(score); klad.textContent = "Goed!"; }
    else { klad.textContent = "Helaas, dat is het niet."; }
    volgorde++;
    if (volgorde >= WOORDEN.length) { einde(); return; }
    teken();
  }
  function einde() {
    klaar = true;
    scherm.innerHTML = "";
    klad.textContent = "Klaar: " + goed + " van " + WOORDEN.length + " goed (" + score + " punten).";
    Speelhal.klaar({ score: score, gewonnen: goed >= WOORDEN.length / 2, detail: goed + " van " + WOORDEN.length + " goed" });
  }
  function teken() {
    scherm.innerHTML = "";
    var w = WOORDEN[volgorde];
    var opties = [[w[0], true], [w[1], false]];
    if (Math.random() < 0.5) opties.reverse();
    var kop = document.createElement("div");
    kop.style.cssText = "font:700 1.1rem system-ui;color:#6b7280";
    kop.textContent = "Vraag " + (volgorde + 1) + " van " + WOORDEN.length;
    scherm.appendChild(kop);
    opties.forEach(function (o) {
      var k = document.createElement("button");
      k.type = "button";
      k.className = "knopje klein";
      k.style.cssText = "font:700 1.3rem system-ui;padding:.7rem 1.4rem;min-width:200px";
      k.textContent = o[0];
      k.addEventListener("click", function () { kies(o[1]); });
      scherm.appendChild(k);
    });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();