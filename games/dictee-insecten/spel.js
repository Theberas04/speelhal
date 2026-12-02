// Dictee Dictee: insecten: het woord is even te zien; schrijf het daarna goed over.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["MIER", "BIJ", "WESP", "HONINGBIJ", "VLINDER", "KEVER", "SPRINKHAAN", "KREKEL", "LIBEL", "LIEVEHEERSBEESTJE"];
  var RONDEN = Math.min(6, WOORDEN.length);
  var kop = document.createElement("p"); kop.className = "klad";
  vlak.appendChild(kop);
  var toonEl = document.createElement("p");
  toonEl.style.cssText = "font-size:1.7rem;letter-spacing:.2em;font-weight:700;text-align:center;min-height:2.2rem";
  vlak.appendChild(toonEl);
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.autocomplete = "off"; invoer.autocapitalize = "characters"; invoer.spellcheck = false;
  invoer.style.cssText = "font-size:1.3rem;letter-spacing:.15em;text-align:center;padding:.5rem;width:min(320px,80vw);" +
    "border:2px solid #c9cdd6;border-radius:10px;text-transform:uppercase";
  vlak.appendChild(invoer);
  var klaarknop = document.createElement("button");
  klaarknop.type = "button"; klaarknop.className = "knopje klein"; klaarknop.textContent = "Klaar";
  klaarknop.style.cssText = "margin-top:.5rem";
  vlak.appendChild(klaarknop);
  var melding = document.createElement("p");
  melding.className = "klad"; melding.style.minHeight = "1.2em";
  vlak.appendChild(melding);

  var woorden, ronde, goed, klaar, start, wacht;
  function spreek(w) {
    if (!window.speechSynthesis) return;
    try {
      var u = new SpeechSynthesisUtterance(w.toLowerCase());
      u.lang = "nl-NL"; window.speechSynthesis.cancel(); window.speechSynthesis.speak(u);
    } catch (e) { /* stil doorgaan */ }
  }
  function toonWoord() {
    var w = woorden[ronde];
    kop.textContent = "Woord " + (ronde + 1) + " van " + RONDEN + " -- kijk en luister goed!";
    toonEl.textContent = w;
    spreek(w);
    invoer.value = ""; invoer.disabled = true;
    wacht = true;
    setTimeout(function () {
      if (klaar) return;
      toonEl.textContent = new Array(w.length + 1).join("_ ");
      invoer.disabled = false; wacht = false;
      if (invoer.focus) { try { invoer.focus(); } catch (e) {} }
      kop.textContent = "Schrijf het woord over en druk op Klaar.";
    }, 1600);
  }
  function keur() {
    if (klaar || wacht) return;
    var w = woorden[ronde];
    var ant = invoer.value.toUpperCase().replace(/[^A-Z]/g, "");
    if (ant === w) { goed++; melding.textContent = "Goed!"; melding.style.color = "#0f9d58"; Speelhal.bezig(goed); }
    else { melding.textContent = "Helaas, het was " + w + "."; melding.style.color = "#c0272d"; }
    ronde++;
    if (ronde >= RONDEN) return stop();
    toonWoord();
  }
  function stop() {
    klaar = true;
    Speelhal.klaar({ score: goed, tijdMs: Date.now() - start, zetten: RONDEN, gewonnen: goed >= RONDEN / 2, detail: goed + " van " + RONDEN + " goed geschreven" });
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