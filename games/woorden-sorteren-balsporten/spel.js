// Woorden sorteren: sleep elk woord uit balsporten naar de juiste groep.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var GROEPEN = ["bal met hand of voet", "met een racket", "zonder bal"];
  var WOORDEN = [["voetbal", 0], ["tennis", 1], ["zwemmen", 2], ["basketbal", 0], ["badminton", 1], ["turnen", 2], ["handbal", 0], ["squash", 1], ["tafeltennis", 1], ["volleybal", 0]];
  var volgorde, begin, klaar, fout;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:14px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    volgorde = 0; fout = 0; klaar = false; begin = performance.now();
    Speelhal.bezig(0);
    teken();
    clearInterval(window.__srtKlok);
    window.__srtKlok = setInterval(function () {
      if (!klaar) klad.textContent = "Woord " + (volgorde + 1) + " van " + WOORDEN.length + " -- " + ((performance.now() - begin) / 1000).toFixed(1) + " s";
    }, 200);
  }
  function kies(g) {
    if (klaar) return;
    if (g === WOORDEN[volgorde][1]) klad.textContent = "Goed!";
    else { fout++; klad.textContent = "Nee, dat hoort bij " + GROEPEN[WOORDEN[volgorde][1]] + "."; }
    volgorde++;
    if (volgorde >= WOORDEN.length) { einde(); return; }
    teken();
  }
  function einde() {
    klaar = true;
    clearInterval(window.__srtKlok);
    var ms = Math.round(performance.now() - begin);
    scherm.innerHTML = "";
    klad.textContent = "Klaar in " + (ms / 1000).toFixed(1) + " s (" + fout + " fout).";
    Speelhal.klaar({ score: Math.round(ms / 1000), tijdMs: ms, zetten: fout, gewonnen: true, detail: WOORDEN.length + " woorden" });
  }
  function teken() {
    scherm.innerHTML = "";
    var w = document.createElement("div");
    w.style.cssText = "font:800 2rem system-ui";
    w.textContent = WOORDEN[volgorde][0];
    scherm.appendChild(w);
    var rij = document.createElement("div");
    rij.style.cssText = "display:flex;gap:10px;flex-wrap:wrap;justify-content:center";
    GROEPEN.forEach(function (naam, g) {
      var k = document.createElement("button");
      k.type = "button";
      k.className = "knopje klein";
      k.style.fontSize = "1.05rem";
      k.textContent = naam;
      k.addEventListener("click", function () { kies(g); });
      rij.appendChild(k);
    });
    scherm.appendChild(rij);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();