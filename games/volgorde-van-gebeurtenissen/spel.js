// Volgorde van gebeurtenissen: zet de gebeurtenissen in de logische volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var SETS = [
    ["Je stopt een zaadje in de grond", "Het zaadje ontkiemt", "Er groeit een plantje", "De plant bloeit"],
    ["De fundering wordt gegraven", "De muren worden gemetseld", "Het dak gaat erop", "De ramen en deuren erin"],
    ["De kip legt een ei", "Je slaat het ei stuk", "Je bakt het ei", "Je eet het ei"],
    ["Je zaait het gras", "Het gras groeit", "Je maait het gras", "Je harkt het gras bij elkaar"]
  ];
  var RONDES = 3, ronde = 0, klaar = false, juiste = [], getoond = [], gekozen = [];
  var kop = document.createElement("p"); kop.className = "vraag";
  var lijst = document.createElement("div"); lijst.style.cssText = "display:flex;flex-direction:column;gap:10px;max-width:420px;margin:0 auto;";
  var voort = document.createElement("p"); voort.className = "klad";
  vlak.appendChild(kop); vlak.appendChild(voort); vlak.appendChild(lijst);

  function nieuw() { ronde = 0; klaar = false; Speelhal.bezig(0); nieuweRonde(); }
  function nieuweRonde() {
    if (ronde >= RONDES) return einde();
    juiste = SETS[ronde].slice();
    getoond = juiste.slice().sort(function () { return Math.random() - 0.5; });
    gekozen = [];
    kop.textContent = "Wat gebeurde er eerst? Tik ze in de goede volgorde aan.";
    teken();
  }
  function teken() {
    voort.textContent = "Jouw volgorde: " + (gekozen.length ? gekozen.join(" \u2192 ") : "nog niets gekozen");
    lijst.innerHTML = "";
    getoond.forEach(function (g) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "padding:14px;text-align:left;width:100%;";
      b.textContent = g;
      if (gekozen.indexOf(g) >= 0) b.style.opacity = "0.4";
      b.addEventListener("click", function () {
        if (klaar || gekozen.indexOf(g) >= 0) return;
        gekozen.push(g);
        if (gekozen.length === juiste.length) {
          var goed = 0;
          for (var i = 0; i < juiste.length; i++) if (gekozen[i] === juiste[i]) goed++;
          ronde++;
          Speelhal.bezig(ronde * 33);
          if (ronde >= RONDES) einde(); else { teken(); setTimeout(nieuweRonde, 500); }
        } else teken();
      });
      lijst.appendChild(b);
    });
  }
  function einde() { klaar = true; Speelhal.klaar({ score: ronde, zetten: RONDES - ronde, gewonnen: ronde === RONDES,
    detail: ronde + " van " + RONDES + " reeksen goed" }); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
