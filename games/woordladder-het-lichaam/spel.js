// Woordladder: het lichaam
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["KIN", "KIP", "KOP", "LIP", "LAP", "TAP", "TOP", "KAP", "RAP", "MAP"];
  var START = "KIN";
  var DOEL = "LAP";
  var huidig, stappen, klaar;
  var woordvak = document.createElement("p");
  woordvak.style.cssText = "font-size:1.5rem;letter-spacing:6px;font-weight:700;margin:6px 0;";
  var knoppen = document.createElement("div");
  knoppen.className = "grid";
  knoppen.style.gridTemplateColumns = "repeat(4, minmax(80px, 1fr))";
  knoppen.style.gap = "8px";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(woordvak);
  vlak.appendChild(knoppen);
  vlak.appendChild(klad);

  function verschil(a, b) {
    var n = 0;
    for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) n++;
    return n;
  }
  function nieuw() {
    huidig = START; stappen = 0; klaar = false;
    Speelhal.bezig(0);
    klad.textContent = "Verander steeds één letter. Van " + START + " naar " + DOEL + ".";
    toon();
  }
  function toon() {
    woordvak.textContent = huidig + "   (" + stappen + " stappen)";
    knoppen.innerHTML = "";
    WOORDEN.forEach(function (w) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.style.padding = "14px 6px";
      b.textContent = w === huidig ? w + " \u2022" : w;
      if (w !== huidig) b.addEventListener("click", function () { kies(w, b); });
      knoppen.appendChild(b);
    });
  }
  function kies(w, b) {
    if (klaar) return;
    if (w.length === huidig.length && verschil(w, huidig) === 1) {
      huidig = w; stappen++;
      Speelhal.bezig(stappen);
      if (w === DOEL) { einde(); return; }
      klad.textContent = "Goed! Ga zo door.";
      toon();
    } else {
      klad.textContent = "Dat verschilt niet in precies één letter.";
      b.style.background = "#c0272d"; b.style.color = "#fff";
      setTimeout(function () { if (!klaar) toon(); }, 400);
    }
  }
  function einde() {
    if (klaar) return;
    klaar = true;
    toon();
    Speelhal.klaar({ score: stappen, zetten: stappen, gewonnen: true,
      detail: "van " + START + " naar " + DOEL + " in " + stappen + " stappen" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
