// Verbind de woorden: kies bij elk woord de juiste omschrijving.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var LINKSE = ["sneeuw", "schaats", "muts", "want", "slee", "kerstboom", "haard", "vorst"];
  var RECHTSE = ["Wit dat uit de lucht valt", "IJzer onder je voet om op het ijs te glijden", "Warme hoofddeksel", "Warme handschoen zonder vingers", "Pak om van een heuvel af te glijden", "Boom met lichtjes in december", "Plek in huis waar een vuur brandt", "Weer met temperaturen onder nul"];
  var PAREN = LINKSE.length;
  var paren = PAREN, gedaan = {}, gekozenL = null, gekozenR = null, fouten = 0, klaar = false, start = Date.now();
  var kop = document.createElement("p"); kop.className = "vraag"; kop.textContent = "Verbind elk woord met de juiste omschrijving";
  var rij = document.createElement("div"); rij.style.cssText = "display:flex;gap:16px;justify-content:center;align-items:flex-start;flex-wrap:wrap;";
  var kl = document.createElement("div"), kr = document.createElement("div");
  kl.style.cssText = kr.style.cssText = "display:flex;flex-direction:column;gap:10px;flex:1;min-width:140px;max-width:230px;";
  rij.appendChild(kl); rij.appendChild(kr); vlak.appendChild(kop); vlak.appendChild(rij);
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var tm = a[i]; a[i] = a[j]; a[j] = tm; } return a; }
  function teken() {
    kl.innerHTML = ""; kr.innerHTML = "";
    LINKSE.forEach(function (l, i) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "padding:12px;width:100%;text-align:left;"; b.textContent = l;
      if (gedaan[i]) b.style.opacity = "0.35";
      if (gekozenL === i) b.style.background = "#ffe9a8";
      b.addEventListener("click", function () { if (!gedaan[i] && !klaar) { gekozenL = i; probeer(); } });
      kl.appendChild(b);
    });
    schud(RECHTSE.map(function (r, i) { return { r: r, i: i }; })).forEach(function (o) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "padding:12px;width:100%;text-align:left;font-size:0.95rem;"; b.textContent = o.r;
      if (gedaan[o.i]) b.style.opacity = "0.35";
      if (gekozenR === o.i) b.style.background = "#ffe9a8";
      b.addEventListener("click", function () { if (!gedaan[o.i] && !klaar) { gekozenR = o.i; probeer(); } });
      kr.appendChild(b);
    });
  }
  function probeer() {
    if (gekozenL === null || gekozenR === null) return;
    if (gekozenL === gekozenR) { gedaan[gekozenL] = true; Speelhal.bezig(Object.keys(gedaan).length); }
    else { fouten++; Speelhal.bezig(Object.keys(gedaan).length); }
    gekozenL = null; gekozenR = null; teken();
    if (Object.keys(gedaan).length === paren) { klaar = true; Speelhal.klaar({ tijdMs: Date.now() - start, zetten: fouten, gewonnen: true, detail: "alle paren gevonden" }); }
  }
  window.spelOpnieuw = function () { gedaan = {}; gekozenL = null; gekozenR = null; fouten = 0; klaar = false; start = Date.now(); Speelhal.bezig(0); teken(); };
  window.spelOpnieuw();
})();