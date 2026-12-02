// Rijmwoorden: verbind elk woord met het rijmwoord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PAREN = [["KROON", "BOON"], ["HEKS", "REKS"], ["TROL", "VOL"], ["DWERG", "BERG"], ["KOETS", "MOETS"], ["DRAAK", "VAAK"], ["PRINSES", "MES"]];
  var links, rechts, gekozenLinks, gekoppeld, klaar, begintijd;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;gap:24px;justify-content:center;flex-wrap:wrap";
  vlak.appendChild(scherm);
  var kl = document.createElement("div"); kl.className = "grid"; kl.style.gap = "8px";
  var kr = document.createElement("div"); kr.className = "grid"; kr.style.gap = "8px";
  scherm.appendChild(kl); scherm.appendChild(kr);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  function nieuw() {
    links = PAREN.map(function (p) { return p[0]; });
    rechts = PAREN.map(function (p) { return p[1]; });
    for (var i = rechts.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = rechts[i]; rechts[i] = rechts[j]; rechts[j] = t;
    }
    gekozenLinks = null; gekoppeld = {}; klaar = false; begintijd = Date.now();
    Speelhal.bezig(0); teken();
  }

  function kiesLinks(w) { if (!klaar) { gekozenLinks = w; teken(); } }
  function kiesRechts(w) {
    if (klaar || !gekozenLinks) return;
    var paar = PAREN.filter(function (p) { return p[0] === gekozenLinks; })[0];
    if (paar && paar[1] === w) {
      gekoppeld[gekozenLinks] = w;
      Speelhal.bezig(Object.keys(gekoppeld).length * 15);
    }
    gekozenLinks = null;
    teken();
    if (Object.keys(gekoppeld).length === PAREN.length) einde();
  }

  function einde() {
    klaar = true;
    var ms = Date.now() - begintijd;
    Speelhal.klaar({ score: Math.max(0, 400 - Math.round(ms / 1000)), tijdMs: ms,
      gewonnen: true, detail: "alle rijmwoorden gekoppeld" });
  }

  function knop(w, isLinks) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "knopje klein";
    b.textContent = w;
    b.style.gap = "";
    if (isLinks && gekoppeld[w]) { b.disabled = true; b.style.background = "#d1fae5"; }
    if (isLinks && gekozenLinks === w) b.style.borderColor = "#2563eb";
    b.addEventListener("click", function () { isLinks ? kiesLinks(w) : kiesRechts(w); });
    return b;
  }

  function teken() {
    kl.innerHTML = ""; kr.innerHTML = "";
    links.forEach(function (w) { kl.appendChild(knop(w, true)); });
    rechts.forEach(function (w) {
      var b = knop(w, false);
      var gekoppeldAan = PAREN.filter(function (p) { return p[1] === w && gekoppeld[p[0]]; })[0];
      if (gekoppeldAan) { b.disabled = true; b.style.background = "#d1fae5"; }
      kr.appendChild(b);
    });
    klad.textContent = "Kies links een woord en rechts een rijmwoord — " +
      Object.keys(gekoppeld).length + " van " + PAREN.length;
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();