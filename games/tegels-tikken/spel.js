// Tegels tikken: tik zoveel mogelijk oplichtende tegels in korte tijd.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(4, 82px)";
  rooster.style.gap = "10px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik de groene tegel voordat hij dooft.";
  vlak.appendChild(klad);

  var vakken = [], actief = -1, score = 0, hits = 0, timer, klaar;

  function maak(rooster, vakken) {
    for (var i = 0; i < 16; i++) {
      var vak = document.createElement("button");
      vak.type = "button";
      vak.className = "knopje";
      vak.style.cssText = "width:82px;height:82px;border-radius:12px;background:#e2e8f0;";
      (function (index) {
        vak.addEventListener("click", function () {
          if (klaar || index !== actief) return;
          score += 10; hits++;
          Speelhal.bezig(score);
          doof();
          if (hits >= 18) return einde();
          plan();
        });
      })(i);
      rooster.appendChild(vak);
      vakken.push(vak);
    }
  }

  function nieuw() {
    clearTimeout(timer);
    score = 0; hits = 0; actief = -1; klaar = false;
    vakken.forEach(function (v) { v.style.background = "#e2e8f0"; });
    Speelhal.bezig(0);
    plan();
  }

  function plan() {
    if (klaar) return;
    timer = setTimeout(function () {
      actief = Math.floor(Math.random() * 16);
      vakken[actief].style.background = "#22c55e";
      var zicht = Math.max(380, 950 - hits * 30);
      timer = setTimeout(function () {
        doof();
        if (!klaar) plan();
      }, zicht);
    }, 200);
  }

  function doof() {
    if (actief >= 0) vakken[actief].style.background = "#e2e8f0";
    actief = -1;
  }

  function einde() {
    klaar = true;
    clearTimeout(timer);
    doof();
    Speelhal.klaar({ score: score, zetten: hits, gewonnen: true, detail: hits + " tegels getikt" });
  }

  maak(rooster, vakken);
  window.spelOpnieuw = nieuw;
  nieuw();
})();
