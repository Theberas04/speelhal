// Verbind de woorden: koppel elk woord aan de juiste omschrijving.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PAREN = [["DRAAK", "Spuwt vuur uit zijn bek."], ["PRINSES", "Woont in het kasteel."], ["HEKS", "Tovert met een bezem."], ["RIDDER", "Vecht in een harnas."], ["KROON", "Sieraad op het hoofd van de koning."], ["POMPOEN", "Verandert in een koets."]];
  var links, rechts, gekozenLinks, gekoppeld, klaar, begintijd;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;gap:22px;justify-content:center;flex-wrap:wrap;max-width:760px";
  vlak.appendChild(scherm);
  var kl = document.createElement("div"); kl.className = "grid"; kl.style.gap = "8px"; kl.style.alignContent = "start";
  var kr = document.createElement("div"); kr.className = "grid"; kr.style.gap = "8px"; kr.style.alignContent = "start";
  scherm.appendChild(kl); scherm.appendChild(kr);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  function nieuw() {
    links = PAREN.map(function (p) { return p[0]; });
    rechts = PAREN.map(function (p) { return p[1]; });
    for (var i = rechts.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = rechts[i]; rechts[i] = rechts[j]; rechts[j] = t; }
    gekozenLinks = null; gekoppeld = {}; klaar = false; begintijd = Date.now();
    Speelhal.bezig(0); teken();
  }

  function kiesLinks(w) { if (!klaar) { gekozenLinks = w; teken(); } }
  function kiesRechts(o) {
    if (klaar || !gekozenLinks) return;
    var paar = PAREN.filter(function (p) { return p[0] === gekozenLinks; })[0];
    if (paar && paar[1] === o) { gekoppeld[gekozenLinks] = o; Speelhal.bezig(Object.keys(gekoppeld).length * 15); }
    gekozenLinks = null; teken();
    if (Object.keys(gekoppeld).length === PAREN.length) einde();
  }

  function einde() {
    klaar = true;
    var ms = Date.now() - begintijd;
    Speelhal.klaar({ score: Math.max(0, 400 - Math.round(ms / 1000)), tijdMs: ms,
      gewonnen: true, detail: "alle woorden verbonden" });
  }

  function teken() {
    kl.innerHTML = ""; kr.innerHTML = "";
    links.forEach(function (w) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein"; b.textContent = w;
      if (gekoppeld[w]) { b.disabled = true; b.style.background = "#d1fae5"; }
      if (gekozenLinks === w) b.style.borderColor = "#2563eb";
      b.addEventListener("click", function () { kiesLinks(w); });
      kl.appendChild(b);
    });
    rechts.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein"; b.textContent = o;
      b.style.cssText += "max-width:260px;text-align:left;white-space:normal;";
      var gebruikt = PAREN.filter(function (p) { return p[1] === o && gekoppeld[p[0]]; })[0];
      if (gebruikt) { b.disabled = true; b.style.background = "#d1fae5"; }
      b.addEventListener("click", function () { kiesRechts(o); });
      kr.appendChild(b);
    });
    klad.textContent = "Kies links een woord en rechts de omschrijving — " +
      Object.keys(gekoppeld).length + " van " + PAREN.length;
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();