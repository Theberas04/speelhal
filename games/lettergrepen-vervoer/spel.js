(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [[["au", "to"], "auto"], [["vlieg", "tuig"], "vliegtuig"], [["vracht", "wa", "gen"], "vrachtwagen"], [["he", "li", "kop", "ter"], "helikopter"], [["scoo", "ter"], "scooter"], [["trac", "tor"], "tractor"], [["zeil", "boot"], "zeilboot"], [["ra", "ket"], "raket"], [["mo", "tor"], "motor"], [["me", "tro"], "metro"], [["brom", "mer"], "brommer"], [["tram", "baan"], "trambaan"]];
  var ronde = 0, goed = 0, klaar = false, begintijd = 0, gebouwd = "", tegels = [];

  var klad = document.createElement("p");
  klad.className = "klad";
  var bouw = document.createElement("h2");
  bouw.style.cssText = "letter-spacing:.2rem;font-size:1.7rem;margin:.3rem 0;text-align:center;min-height:2rem;";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(auto-fit, minmax(90px, 1fr))";
  rooster.style.gap = "10px";
  rooster.style.maxWidth = "520px";
  vlak.appendChild(klad);
  vlak.appendChild(bouw);
  vlak.appendChild(rooster);

  function volgende() {
    if (ronde >= WOORDEN.length) return einde();
    Klad();
  }

  function Klad() {
    var paar = WOORDEN[ronde];
    tegels = paar[0].map(function (s) { return s; });
    tegels.sort(function () { return Math.random() - 0.5; });
    gebouwd = "";
    klad.textContent = "Woord " + (ronde + 1) + " van " + WOORDEN.length + ". Tik de lettergrepen in de goede volgorde.";
    teken();
  }

  function teken() {
    bouw.textContent = gebouwd || "_";
    rooster.innerHTML = "";
    tegels.forEach(function (s, i) {
      var knop = document.createElement("button");
      knop.type = "button"; knop.className = "knopje klein";
      knop.style.cssText = "min-height:52px;font-size:1.1rem;font-weight:600;";
      knop.textContent = s;
      knop.addEventListener("click", function () { tik(i, knop); });
      rooster.appendChild(knop);
    });
  }

  function tik(i, knop) {
    if (klaar || knop.disabled) return;
    knop.disabled = true;
    knop.style.background = "#eef1f9";
    gebouwd += tegels[i];
    bouw.textContent = gebouwd;
    var paar = WOORDEN[ronde];
    if (gebouwd.length >= paar[1].length) {
      if (gebouwd === paar[1]) {
        goed++;
        Speelhal.bezig(goed * 10);
        ronde++;
        setTimeout(function () { if (!klaar) Klad(); }, 300);
      } else {
        setTimeout(function () {
          if (klaar) return;
          gebouwd = "";
          teken();
        }, 500);
      }
    }
  }

  function nieuw() {
    ronde = 0; goed = 0; klaar = false; begintijd = Date.now();
    Speelhal.bezig(0);
    Klad();
  }

  function einde() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({
      score: goed * 10, tijdMs: Date.now() - begintijd, zetten: WOORDEN.length,
      gewonnen: goed >= Math.ceil(WOORDEN.length * 0.6), detail: goed + " van " + WOORDEN.length + " woorden goed"
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
