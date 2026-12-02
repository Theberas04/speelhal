// Torens van Hanoi met vier schijven
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 4;
  var pinnen, gekozen, zetten, klaar, begonnen, startTijd;
  var rij = document.createElement("div");
  rij.style.cssText = "display:flex;gap:14px;align-items:flex-end;";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(rij);
  vlak.appendChild(klad);

  function nieuw() {
    pinnen = [[AANTAL, AANTAL - 1, AANTAL - 2, 1], [], []];
    gekozen = -1; zetten = 0; klaar = false; begonnen = false; startTijd = 0;
    Speelhal.bezig(0);
    klad.textContent = "Tik een pin om de bovenste schijf op te pakken, en dan een andere pin om hem neer te leggen.";
    teken();
  }
  function teken() {
    rij.innerHTML = "";
    for (var p = 0; p < 3; p++) {
      (function (pi) {
        var kolom = document.createElement("div");
        kolom.style.cssText = "width:120px;min-height:170px;padding:6px;display:flex;flex-direction:column-reverse;" +
          "align-items:center;justify-content:flex-start;gap:4px;background:" + (pi === gekozen ? "#fdf3c8" : "#eef1f9") +
          ";border-radius:10px;cursor:pointer;";
        pinnen[pi].forEach(function (schijf) {
          var d = document.createElement("div");
          d.style.cssText = "height:22px;width:" + (26 * schijf) + "px;background:#2764a8;border-radius:6px;" +
            "border:2px solid #1c2536;";
          kolom.appendChild(d);
        });
        kolom.addEventListener("click", function () { klik(pi); });
        rij.appendChild(kolom);
      })(p);
    }
  }
  function klik(pi) {
    if (klaar) return;
    if (!begonnen) { begonnen = true; startTijd = Date.now(); }
    if (gekozen < 0) {
      if (pinnen[pi].length) gekozen = pi;
      teken();
      return;
    }
    if (gekozen === pi) { gekozen = -1; teken(); return; }
    var van = pinnen[gekozen];
    if (!van.length) { gekozen = -1; teken(); return; }
    var schijf = van[van.length - 1];
    var naar = pinnen[pi];
    if (!naar.length || naar[naar.length - 1] > schijf) {
      naar.push(van.pop());
      zetten++;
      Speelhal.bezig(zetten);
      gekozen = -1;
      teken();
      if (pinnen[2].length === AANTAL) einde();
    } else {
      klad.textContent = "Een grotere schijf mag niet op een kleinere.";
      gekozen = -1;
      teken();
    }
  }
  function einde() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: 0, tijdMs: Date.now() - startTijd, zetten: zetten, gewonnen: true,
      detail: "opgelost in " + zetten + " zetten" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
