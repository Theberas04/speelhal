// Getallen op volgorde zetten: klik van klein naar groot, zo snel als je kunt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 8;
  var getallen, volgorde, volgende, vast, beginTijd, klaar, tikken;

  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(4, 88px)";
  rooster.style.gap = "10px";
  rooster.style.justifyContent = "center";
  vlak.appendChild(rooster);

  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Klik de getallen van klein naar groot. De klok loopt.";
  vlak.appendChild(klad);

  function nieuw() {
    getallen = [];
    var gezien = {};
    while (getallen.length < AANTAL) {
      var g = 10 + Math.floor(Math.random() * 90);
      if (!gezien[g]) { gezien[g] = true; getallen.push(g); }
    }
    volgorde = getallen.slice().sort(function (a, b) { return a - b; });
    volgende = 0;
    vast = [];
    for (var i = 0; i < AANTAL; i++) vast.push(false);
    beginTijd = Date.now();
    klaar = false;
    tikken = 0;
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    rooster.innerHTML = "";
    getallen.forEach(function (g, i) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje";
      knop.style.cssText = "width:88px;height:88px;font:700 1.6rem system-ui;border-radius:14px;" +
        "background:" + (vast[i] ? "#cdebd6" : "#fff");
      knop.textContent = g;
      knop.addEventListener("click", function () { klik(i); });
      rooster.appendChild(knop);
    });
  }

  function klik(i) {
    if (klaar || vast[i]) return;
    if (getallen[i] === volgorde[volgende]) {
      vast[i] = true;
      volgende++;
      tikken++;
      Speelhal.bezig(volgorde[volgende - 1]);
      if (volgende === AANTAL) { klaar = true; einde(); }
      teken();
    } else {
      klad.textContent = "Nog niet de kleinste die overblijft. Probeer opnieuw.";
    }
  }

  function einde() {
    var ms = Date.now() - beginTijd;
    klad.textContent = "Klaar in " + (ms / 1000).toFixed(1) + " seconden.";
    Speelhal.klaar({ score: 0, tijdMs: ms, zetten: tikken, gewonnen: true,
      detail: (ms / 1000).toFixed(1) + " seconden" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
