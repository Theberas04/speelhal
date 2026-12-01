// Mollen slaan snel: sla de mol en hij wordt steeds vlugger.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(3, 92px)";
  rooster.style.gap = "10px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Sla twaalf mollen; elke mol is korter te zien.";
  vlak.appendChild(klad);

  var vakken = [], actief = -1, score = 0, hits = 0, timer, klaar;

  for (var i = 0; i < 9; i++) {
    var vak = document.createElement("button");
    vak.type = "button";
    vak.className = "knopje";
    vak.style.cssText = "width:92px;height:92px;border-radius:14px;background:#e2e8f0;";
    (function (index) {
      vak.addEventListener("click", function () {
        if (klaar) return;
        if (index === actief) {
          score += 10; hits++;
          Speelhal.bezig(score);
          verberg();
          if (hits >= 12) return einde();
          plan();
        }
      });
    })(i);
    rooster.appendChild(vak);
    vakken.push(vak);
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
      actief = Math.floor(Math.random() * 9);
      vakken[actief].style.background = "#92400e";
      var zicht = Math.max(360, 1100 - hits * 60);
      timer = setTimeout(function () {
        verberg();
        if (!klaar) plan();
      }, zicht);
    }, 300);
  }

  function verberg() {
    if (actief >= 0) vakken[actief].style.background = "#e2e8f0";
    actief = -1;
  }

  function einde() {
    klaar = true;
    clearTimeout(timer);
    verberg();
    Speelhal.klaar({ score: score, zetten: hits, gewonnen: true, detail: hits + " mollen geslagen" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
