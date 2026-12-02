// Dictee: het woord is even te zien; schrijf het daarna goed over.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["ZWEMBEN", "ROEIEN", "ZEILEN", "SURFEN", "DUIKEN", "VISSEN", "KANO", "SNORKEL", "ZWEMBAD", "ROEIBOOT", "ZEILBOOT", "WATERPOLO", "BRANDING", "MATROOS", "HAVEN", "SLOEP"];
  var RONDEN = 6;

  var kop = document.createElement("p");
  kop.className = "klad";
  vlak.appendChild(kop);
  var toon = document.createElement("p");
  toon.style.cssText = "font-size:1.7rem;letter-spacing:.2em;font-weight:700;text-align:center;min-height:2.2rem";
  vlak.appendChild(toon);
  var invoer = document.createElement("input");
  invoer.type = "text";
  invoer.autocomplete = "off";
  invoer.style.cssText = "font-size:1.3rem;letter-spacing:.15em;text-align:center;padding:.5rem;width:min(320px,80vw);" +
    "border:2px solid #c9cdd6;border-radius:10px;text-transform:uppercase";
  vlak.appendChild(invoer);
  var klaarknop = document.createElement("button");
  klaarknop.type = "button"; klaarknop.className = "knopje klein";
  klaarknop.textContent = "Klaar";
  klaarknop.style.cssText = "margin-top:.5rem";
  vlak.appendChild(klaarknop);
  var melding = document.createElement("p");
  melding.className = "klad";
  melding.style.minHeight = "1.2em";
  vlak.appendChild(melding);

  var woorden, ronde, goed, klaar, start, wacht;

  function toonWoord() {
    var w = woorden[ronde];
    kop.textContent = "Woord " + (ronde + 1) + " van " + RONDEN + " -- kijk goed!";
    toon.textContent = w;
    invoer.value = ""; invoer.disabled = true;
    wacht = true;
    setTimeout(function () {
      if (klaar) return;
      toon.textContent = "_ ".repeat(w.length).trim();
      invoer.disabled = false; wacht = false; invoer.focus();
      kop.textContent = "Schrijf het woord over en druk op Klaar.";
    }, 1600);
  }

  function keur() {
    if (klaar || wacht) return;
    var w = woorden[ronde];
    var ant = invoer.value.toUpperCase().replace(/[^A-Z]/g, "");
    if (ant === w) {
      goed++; melding.textContent = "Goed!"; melding.style.color = "#0f9d58";
      Speelhal.bezig(goed);
      ronde++;
      if (ronde >= RONDEN) return stop();
      toonWoord();
    } else {
      melding.textContent = "Helaas, het was " + w + ".";
      melding.style.color = "#c0272d";
      ronde++;
      if (ronde >= RONDEN) return stop();
      toonWoord();
    }
  }

  function stop() {
    klaar = true;
    clearTimeout(wacht);
    var ms = Date.now() - start;
    Speelhal.klaar({ score: goed, tijdMs: ms, zetten: RONDEN, gewonnen: goed >= RONDEN / 2,
      detail: goed + " van " + RONDEN + " goed geschreven" });
  }

  function nieuw() {
    var g = WOORDEN.slice();
    for (var i = g.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = g[i]; g[i] = g[j]; g[j] = t; }
    woorden = g.slice(0, RONDEN);
    ronde = 0; goed = 0; klaar = false; start = Date.now();
    melding.textContent = "";
    Speelhal.bezig(0);
    toonWoord();
  }

  klaarknop.addEventListener("click", keur);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") keur(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
