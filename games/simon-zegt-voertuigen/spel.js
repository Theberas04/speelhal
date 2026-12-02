// Simon zegt: voertuigen -- onthoud de reeks voertuigen en herhaal hem.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUREN = [
    { naam: "auto", kleur: "#4a90e2", licht: "#a9cdff" },
    { naam: "fiets", kleur: "#34c37a", licht: "#8ff0bd" },
    { naam: "boot", kleur: "#f7c948", licht: "#ffe89a" },
    { naam: "trein", kleur: "#ef5350", licht: "#ffb3b0" }
  ];
  var reeks, ronde, stand, mijnBeurt, bezig;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(2, 108px)";
  rooster.style.gap = "10px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p"); klad.className = "klad";
  klad.textContent = "Kijk goed: na elke ronde wordt de reeks een langer.";
  vlak.appendChild(klad);
  var knoppen = [];

  KLEUREN.forEach(function (kleur, i) {
    var knop = document.createElement("button");
    knop.type = "button"; knop.className = "knopje";
    knop.style.cssText = "width:108px;height:108px;border-radius:16px;border:0;color:#1b1f2a;font-weight:700;background:" + kleur.kleur;
    knop.textContent = kleur.naam;
    knop.addEventListener("click", function () { tik(i); });
    rooster.appendChild(knop);
    knoppen.push(knop);
  });

  function licht(i, hoeLang) {
    knoppen[i].style.background = KLEUREN[i].licht;
    setTimeout(function () { knoppen[i].style.background = KLEUREN[i].kleur; }, hoeLang || 320);
  }

  function nieuw() {
    reeks = []; ronde = 0; stand = 0; mijnBeurt = false; bezig = false;
    Speelhal.bezig(0);
    volgendeRonde();
  }

  function volgendeRonde() {
    ronde++;
    reeks.push(Math.floor(Math.random() * 4));
    stand = 0; mijnBeurt = false; bezig = true;
    klad.textContent = "Ronde " + ronde + ": kijk...";
    reeks.forEach(function (kleurIndex, i) {
      setTimeout(function () {
        licht(kleurIndex);
        if (i === reeks.length - 1) setTimeout(function () {
          mijnBeurt = true; bezig = false;
          klad.textContent = "Ronde " + ronde + ": jouw beurt.";
        }, 460);
      }, 640 * i + 400);
    });
  }

  function tik(i) {
    if (!mijnBeurt || bezig) return;
    licht(i, 180);
    if (reeks[stand] !== i) {
      mijnBeurt = false;
      klad.textContent = "Mis. Je haalde ronde " + Math.max(0, ronde - 1) + ".";
      return Speelhal.klaar({ score: (ronde - 1) * 25, gewonnen: false, detail: "ronde " + (ronde - 1) });
    }
    stand++;
    if (stand === reeks.length) {
      mijnBeurt = false;
      Speelhal.bezig(ronde * 25);
      klad.textContent = "Goed! Volgende ronde...";
      setTimeout(volgendeRonde, 900);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
