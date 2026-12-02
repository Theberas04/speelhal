// Bingo: weer en seizoenen. Tik het woord dat wordt omgeroepen; vol een hele rij.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KAART = ["regen", "zon", "sneeuw", "wolk", "storm", "wind", "hagel", "mist", "vorst"];
  var geroepen, positie, gemarkeerd, klaar, zetten, begin, bezig = false;

  var doos = document.createElement("div");
  doos.style.cssText = "display:flex;flex-direction:column;gap:.7rem;align-items:center;";
  vlak.appendChild(doos);
  var roep = document.createElement("p");
  roep.style.cssText = "font-size:1.5rem;font-weight:700;margin:.3rem 0;color:#2563eb;";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(3,minmax(84px,120px));gap:.5rem;";
  var melding = document.createElement("p");
  melding.className = "klad";
  doos.appendChild(roep);
  doos.appendChild(rooster);
  doos.appendChild(melding);

  function teken() {
    rooster.innerHTML = "";
    KAART.forEach(function (w, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.style.cssText = "min-height:70px;font-size:.9rem;padding:.3rem;display:grid;place-items:center;word-break:break-word;";
      b.textContent = w;
      if (gemarkeerd[i]) { b.style.background = "#d8f3e2"; b.style.color = "#0f9d58"; }
      b.addEventListener("click", function () { kies(i, b); });
      rooster.appendChild(b);
    });
  }
  function volgendeRoep() {
    if (klaar) return;
    if (positie >= geroepen.length) { einde(true); return; }
    roep.textContent = "Roep: " + geroepen[positie];
  }
  function kies(i, knop) {
    if (klaar || bezig) return;
    if (KAART[i] === geroepen[positie] && !gemarkeerd[i]) {
      gemarkeerd[i] = true;
      zetten += 1;
      Speelhal.bezig(zetten);
      positie += 1;
      teken();
      if (heeftLijn()) { einde(true); return; }
      volgendeRoep();
    } else {
      bezig = true;
      knop.style.outline = "3px solid #c0272d";
      setTimeout(function () { knop.style.outline = ""; bezig = false; }, 300);
    }
  }
  function heeftLijn() {
    var lijnen = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    return lijnen.some(function (l) { return l.every(function (i) { return gemarkeerd[i]; }); });
  }
  function einde(gewonnen) {
    klaar = true;
    roep.textContent = gewonnen ? "Bingo!" : "Afgelopen.";
    melding.textContent = "Je had " + zetten + " vakjes vol.";
    Speelhal.klaar({ score: zetten * 10, tijdMs: Date.now() - begin, zetten: zetten, gewonnen: gewonnen,
      detail: "bingo na " + zetten + " vakjes" });
  }
  function nieuw() {
    gemarkeerd = new Array(9).fill(false);
    geroepen = KAART.slice();
    geroepen.sort(function () { return Math.random() - 0.5; });
    positie = 0; zetten = 0; klaar = false; bezig = false; begin = Date.now();
    melding.textContent = "";
    Speelhal.bezig(0);
    teken();
    volgendeRoep();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
