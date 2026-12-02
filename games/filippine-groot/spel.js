// Filippine groot: ontcijfer de verborgen zin met zo min mogelijk letters cadeau.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ZINNEN = [
    "EEN GOED BEGIN IS HET HALVE WERK",
    "WI EEN PUT GRAVEN MOET ZAND WEGGOOIEN",
    "DE AANHOUDER WINT ALTIJD",
    "WAAR EEN WIL IS IS EEN WEG",
    "BEZINT EER GIJ BEGINT",
    "AL IS DE LEUGEN SNEL BEWEZEN DE WAARHEID HEEFT HAAR TIJD NODIG"
  ];
  var zin, woorden, vakken, klaar, beginTijd;
  var sch = document.createElement("div");
  sch.style.cssText = "display:flex;flex-direction:column;gap:16px;align-items:center;max-width:760px";
  vlak.appendChild(sch);
  var meld = document.createElement("p"); meld.className = "klad";
  vlak.appendChild(meld);

  function nieuw() {
    zin = ZINNEN[Math.floor(Math.random() * ZINNEN.length)];
    woorden = zin.split(" ");
    vakken = [];
    sch.innerHTML = "";
    // cadeau: twee letters, de rest zelf
    var hintPos = {};
    for (var h = 0; h < 2; h++) {
      var wi = Math.floor(Math.random() * woorden.length);
      var li = Math.floor(Math.random() * woorden[wi].length);
      hintPos[wi + ":" + li] = true;
    }
    woorden.forEach(function (woord, wi) {
      var wrij = document.createElement("div");
      wrij.style.cssText = "display:flex;gap:4px";
      for (var li = 0; li < woord.length; li++) {
        var inp = document.createElement("input");
        inp.maxLength = 1;
        var gegeven = !!hintPos[wi + ":" + li];
        inp.style.cssText = "width:28px;height:32px;text-align:center;text-transform:uppercase;border:1px solid #c7d7ff;border-radius:5px;font-size:1rem" + (gegeven ? ";background:#eef1f9;color:#6b7280" : "");
        if (gegeven) { inp.value = woord.charAt(li); inp.readOnly = true; }
        (function (i) {
          i.addEventListener("input", function () {
            var v = (i.value || "").toUpperCase().replace(/[^A-Z]/g, "");
            i.value = v.slice(-1);
            teken2();
            check();
          });
        })(inp);
        wrij.appendChild(inp);
        vakken.push({ inp: inp, letter: woord.charAt(li), gegeven: gegeven });
      }
      sch.appendChild(wrij);
    });
    klaar = false; beginTijd = Date.now();
    meld.textContent = "Vul de letters in zodat er een gezegde ontstaat. Twee letters krijg je cadeau.";
  }
  function teken2() { /* invoer staat al op het scherm */ }
  function check() {
    if (klaar) return;
    var goed = 0, totaal = vakken.length;
    vakken.forEach(function (v) { if (v.gegeven || (v.inp.value || "").toUpperCase() === v.letter) goed++; });
    Speelhal.bezig(goed);
    if (goed === totaal) {
      klaar = true;
      meld.textContent = "Ontcijferd: " + zin + "!";
      Speelhal.klaar({ score: Math.max(10, 1000 - Math.round((Date.now() - beginTijd) / 1000)), tijdMs: Date.now() - beginTijd, gewonnen: true, detail: "zin ontcijferd" });
    }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();