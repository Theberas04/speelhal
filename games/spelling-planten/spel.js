// Spelling: planten. Kies de goede spelling van het woord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [["klimop", ["kliemop", "klimup", "klimopp"]], ["lavendel", ["lavendeel", "lavendal", "lavendell"]], ["narcis", ["narcus", "narsis", "narcies"]], ["boterbloem", ["boterblom", "boderbloem", "botterbloem"]], ["madelief", ["madeleef", "madeliif", "madelei f"]], ["zonnebloem", ["zonneblom", "zonnebloeem", "zonnenbloem"]], ["distel", ["dissel", "diestel", "disst el"]]];
  var nr = 0, goed = 0, klaar = false, bezig = false, begin = Date.now();
  var vraag = document.createElement("p"); vraag.style.cssText = "font-size:1.2rem;font-weight:700;text-align:center;";
  var bord = document.createElement("div"); bord.className = "grid"; bord.style.cssText = "grid-template-columns:repeat(2,1fr);gap:12px;max-width:460px;width:100%;margin:0 auto;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(vraag); vlak.appendChild(bord); vlak.appendChild(melding);

  function volgende() {
    var i = nr % WOORDEN.length;
    var juist = WOORDEN[i][0];
    vraag.textContent = "Welke spelling is goed?";
    var opties = [juist].concat(WOORDEN[i][1]);
    opties.sort(function () { return Math.random() - 0.5; });
    bord.innerHTML = "";
    opties.forEach(function (w) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "aspect-ratio:auto;padding:16px;font-size:1.1rem;font-weight:700;";
      b.textContent = w;
      b.addEventListener("click", function () { antwoord(w, juist); });
      bord.appendChild(b);
    });
  }
  function antwoord(g, juist) {
    if (klaar || bezig) return;
    bezig = true;
    if (g === juist) { goed++; melding.textContent = "Goed!"; } else { melding.textContent = "Helaas, het is " + juist + "."; }
    nr++; Speelhal.bezig(goed);
    setTimeout(function () { bezig = false; if (nr >= WOORDEN.length) { einde(); return; } volgende(); }, 600);
  }
  function einde() { klaar = true; Speelhal.klaar({ score: goed, tijdMs: Date.now() - begin, zetten: nr, gewonnen: goed >= 5, detail: goed + " van " + WOORDEN.length + " goed" }); }
  function nieuw() { nr = 0; goed = 0; klaar = false; bezig = false; begin = Date.now(); Speelhal.bezig(0); melding.textContent = ""; volgende(); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
