// Anagrammen: tik de letters in de goede volgorde tot het juiste woord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["brood", "kaas", "appel", "melk", "soep", "tomaat", "wortel", "banaan"];
  var volg, huidig, gekozen, klaar, begin, gen = 0;
  var vraagVak = document.createElement("p");
  vraagVak.style.cssText = "text-align:center;font-size:1.1rem;margin:4px 0;";
  var bouwVak = document.createElement("p");
  bouwVak.style.cssText = "text-align:center;font-size:1.8rem;font-weight:700;letter-spacing:.3rem;min-height:2.2rem;margin:6px 0;";
  var letterVak = document.createElement("div");
  letterVak.className = "grid";
  letterVak.style.gridTemplateColumns = "repeat(6, minmax(0, 1fr))";
  letterVak.style.gap = "8px";
  letterVak.style.maxWidth = "330px";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(vraagVak);
  vlak.appendChild(bouwVak);
  vlak.appendChild(letterVak);
  vlak.appendChild(klad);

  function schud(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function nieuw() {
    gen++;
    volg = schud(WOORDEN.slice(0));
    huidig = 0; gekozen = []; klaar = false; begin = Date.now();
    klad.textContent = "Maak het woord af. Je hebt " + volg.length + " woorden.";
    Speelhal.bezig(0);
    laad();
  }

  function laad() {
    gekozen = [];
    vraagVak.textContent = "Woord " + (huidig + 1) + " van " + volg.length;
    teken();
  }

  function letterKlik(ch, idx) {
    if (klaar) return;
    var woord = volg[huidig];
    if (ch === woord[gekozen.length]) {
      gekozen.push({ ch: ch, idx: idx });
      teken();
      if (gekozen.length === woord.length) {
        huidig++;
        if (huidig >= volg.length) { eindig(); return; }
        laad();
      }
    } else {
      var mijnGen = gen;
      klad.textContent = "Die letter past hier niet.";
      setTimeout(function () { if (mijnGen === gen && !klaar) { gekozen = []; teken(); } }, 500);
    }
  }

  function eindig() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: volg.length, tijdMs: Date.now() - begin, gewonnen: true,
      detail: volg.length + " anagrammen opgelost" });
  }

  function teken() {
    var woord = volg[huidig];
    bouwVak.textContent = gekozen.map(function (g) { return g.ch; }).join(" ") || "?";
    letterVak.innerHTML = "";
    var gebruikt = {};
    gekozen.forEach(function (g) { gebruikt[g.idx] = true; });
    for (var i = 0; i < woord.length; i++) {
      (function (idx) {
        if (gebruikt[idx]) return;
        var ch = woord[idx];
        var b = document.createElement("button");
        b.type = "button"; b.className = "knopje klein";
        b.style.cssText = "aspect-ratio:auto;padding:.7rem 0;font-size:1.2rem;font-weight:700;text-transform:uppercase;";
        b.textContent = ch;
        b.addEventListener("click", function () { letterKlik(ch, idx); });
        letterVak.appendChild(b);
      })(i);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
