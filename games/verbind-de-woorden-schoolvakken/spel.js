// Verbind de woorden: tik links en rechts een bijpassend woord aan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var LINKS = ["rekenen", "muziek", "geschiedenis", "biologie", "gym", "engels", "tekenen", "dictee"];
  var RECHTS = ["Vak met sommen en getallen", "Vak met zingen en instrumenten", "Vak over vroeger en het verleden", "Vak over planten, dieren en je lichaam", "Vak waarin je sport en beweegt", "Vak met de taal van Engeland", "Vak waarin je tekeningen maakt", "Vak waarin je woorden opschrijft die worden voorgelezen"];
  var paren = LINKS.length, gedaant = {}, gekozenL = null, gekozenR = null, fouten = 0, klaar = false, start = Date.now();
  var kop = document.createElement("p"); kop.className = "vraag";
  kop.textContent = "Verbind elk woord met de juiste omschrijving";
  var rij = document.createElement("div");
  rij.style.cssText = "display:flex;gap:16px;justify-content:center;align-items:flex-start;flex-wrap:wrap;";
  var kl = document.createElement("div"), kr = document.createElement("div");
  kl.style.cssText = kr.style.cssText = "display:flex;flex-direction:column;gap:10px;flex:1;min-width:140px;max-width:230px;";
  rij.appendChild(kl); rij.appendChild(kr);
  vlak.appendChild(kop); vlak.appendChild(rij);
  function schud(a) { return a.slice().sort(function () { return Math.random() - 0.5; }); }
  function teken() {
    kl.innerHTML = ""; kr.innerHTML = "";
    LINKS.forEach(function (l, i) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "padding:12px;width:100%;text-align:left;";
      b.textContent = l;
      if (gedaant[i]) b.style.opacity = "0.35";
      if (gekozenL === i) b.style.background = "#ffe9a8";
      b.addEventListener("click", function () { if (!gedaant[i] && !klaar) { gekozenL = i; probeer(); } });
      kl.appendChild(b);
    });
    schud(RECHTS.map(function (r, i) { return { r: r, i: i }; })).forEach(function (o) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "padding:12px;width:100%;text-align:left;font-size:0.95rem;";
      b.textContent = o.r;
      if (gedaant[o.i]) b.style.opacity = "0.35";
      if (gekozenR === o.i) b.style.background = "#ffe9a8";
      b.addEventListener("click", function () { if (!gedaant[o.i] && !klaar) { gekozenR = o.i; probeer(); } });
      kr.appendChild(b);
    });
  }
  function probeer() {
    if (gekozenL === null || gekozenR === null) return;
    if (gekozenL === gekozenR) { gedaant[gekozenL] = true; Speelhal.bezig(Object.keys(gedaant).length); }
    else { fouten++; Speelhal.bezig(Object.keys(gedaant).length); }
    gekozenL = null; gekozenR = null;
    teken();
    if (Object.keys(gedaant).length === paren) { klaar = true; Speelhal.klaar({ tijdMs: Date.now() - start, zetten: fouten, gewonnen: true, detail: "alle paren gevonden" }); }
  }
  window.spelOpnieuw = function () { gedaant = {}; gekozenL = null; gekozenR = null; fouten = 0; klaar = false; start = Date.now(); Speelhal.bezig(0); teken(); };
  window.spelOpnieuw();
})();
