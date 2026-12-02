// Dobbelstenen-torens: bouw de hoogste toren zonder omvallen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var BEURTEN = 6;
  var beurt, totaal, waarden, klaar;
  var kop = document.createElement("p");
  kop.className = "klad";
  vlak.appendChild(kop);
  var dobbels = document.createElement("p");
  vlak.appendChild(dobbels);
  var gooiKnop = document.createElement("button");
  gooiKnop.type = "button"; gooiKnop.className = "knopje"; gooiKnop.textContent = "Gooien";
  gooiKnop.addEventListener("click", gooi);
  vlak.appendChild(gooiKnop);

  function nieuw() { beurt = 1; totaal = 0; waarden = []; klaar = false; Speelhal.bezig(0); teken(); }

  function teken() {
    kop.textContent = "Beurt " + beurt + " van " + BEURTEN + " -- hoogte " + totaal + ". Twee gelijke dobbelstenen laten de toren vallen.";
    dobbels.innerHTML = "";
    waarden.forEach(function (w) {
      var s = document.createElement("span");
      s.style.cssText = "display:inline-grid;place-items:center;width:48px;height:48px;margin:3px;border-radius:10px;background:#eef1f9;font-size:1.4rem;font-weight:700;";
      s.textContent = w;
      dobbels.appendChild(s);
    });
  }

  function gooi() {
    if (klaar) return;
    waarden = [1 + Math.floor(Math.random() * 6), 1 + Math.floor(Math.random() * 6)];
    var hoogte = waarden[0] === waarden[1] ? 0 : Math.max(waarden[0], waarden[1]);
    totaal += hoogte;
    Speelhal.bezig(totaal);
    teken();
    beurt++;
    if (beurt > BEURTEN) { klaar = true; Speelhal.klaar({ score: totaal, gewonnen: totaal >= 20, detail: "torenhoogte " + totaal }); }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
