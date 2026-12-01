// Moordmysterie: lees de aanwijzingen en vind de dader.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RONDES = 4;
  var ronde = 0, goed = 0, zetten = 0, afgelopen = false;

  var vraagVak = document.createElement("p");
  vraagVak.style.cssText = "max-width:640px;text-align:center;font-size:1.05rem;line-height:1.45;margin:0;";
  vlak.appendChild(vraagVak);

  var regel = document.createElement("p");
  regel.className = "klad";
  vlak.appendChild(regel);

  var optiesVak = document.createElement("div");
  optiesVak.className = "grid";
  optiesVak.style.gridTemplateColumns = "repeat(2, 230px)";
  optiesVak.style.gap = "8px";
  optiesVak.style.justifyContent = "center";
  vlak.appendChild(optiesVak);

  function schud(l) {
    for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = l[i]; l[i] = l[j]; l[j] = t; }
    return l;
  }

  function maak() {     var NAMEN = ["Baron", "Charlotte", "Diederik", "Els", "Frederik", "Greta"];
    var KLEUREN = ["rode", "blauwe", "groene", "gele"];
    var namen = schud(NAMEN.slice()).slice(0, 4);
    var c = Math.floor(Math.random() * 4);
    var dader = namen[c];
    var slachtoffer = namen[(c + 1) % 4];
    var lijst = namen.map(function (n, i) { return n + " (" + KLEUREN[i] + " jas)"; }).join(", ");
    var vraag = "In het landhuis werd " + slachtoffer + " gevonden. Verdachten: " + lijst +
      ". Een getuige zag de dader in een " + KLEUREN[c] + " jas wegsluipen. Wie is de dader?";
    return { vraag: vraag, opties: schud(namen.slice()), antwoord: dader }; }

  function nieuw() { ronde = 0; goed = 0; zetten = 0; afgelopen = false; Speelhal.bezig(0); volgende(); }

  function volgende() {
    if (ronde >= RONDES) {
      afgelopen = true;
      Speelhal.klaar({ score: goed * 10, tijdMs: null, zetten: zetten, gewonnen: true,
        detail: goed + " goed, " + zetten + " fout" });
      vraagVak.textContent = "Klaar: " + goed + " goed, " + zetten + " fout.";
      regel.textContent = "";
      optiesVak.innerHTML = "";
      return;
    }
    var v = maak();
    vraagVak.textContent = v.vraag;
    regel.textContent = "Vraag " + (ronde + 1) + " van " + RONDES + ".";
    optiesVak.innerHTML = "";
    v.opties.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje klein";
      b.textContent = String(o);
      b.addEventListener("click", function () { kies(o, v.antwoord); });
      optiesVak.appendChild(b);
    });
  }

  function kies(o, juist) {
    if (afgelopen) return;
    if (String(o) === String(juist)) { goed += 1; } else { zetten += 1; }
    Speelhal.bezig(goed * 10);
    ronde += 1;
    volgende();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
