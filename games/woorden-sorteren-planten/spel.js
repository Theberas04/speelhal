// Woorden sorteren: planten. Tik een woord en dan de groep waar het bij hoort.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [["tulp", "Bloem"], ["roos", "Bloem"], ["iris", "Bloem"], ["eik", "Boom"], ["beuk", "Boom"], ["wilg", "Boom"], ["blad", "Deel van de plant"], ["wortel", "Deel van de plant"], ["steel", "Deel van de plant"]], GROEPEN = ["Bloem", "Boom", "Deel van de plant"];
  var teDoen = [], gekozen = null, klaar = false, begin = Date.now(), rest = 0;
  var uitleg = document.createElement("p"); uitleg.className = "klad";
  uitleg.textContent = "Tik eerst een woord en dan de groep.";
  var woordenVak = document.createElement("div"); woordenVak.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:center;max-width:520px;";
  var groepenVak = document.createElement("div"); groepenVak.style.cssText = "display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:12px;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(uitleg); vlak.appendChild(woordenVak); vlak.appendChild(groepenVak); vlak.appendChild(melding);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function teken() {
    woordenVak.innerHTML = "";
    teDoen.forEach(function (w) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "aspect-ratio:auto;padding:14px 18px;font-size:1.05rem;font-weight:700;" +
        (gekozen === w[0] ? "background:#dbe7ff;border-color:#2563eb;" : "");
      b.textContent = w[0];
      b.addEventListener("click", function () { gekozen = w[0]; teken(); });
      woordenVak.appendChild(b);
    });
  }
  function kiesGroep(g) {
    if (klaar) return;
    if (!gekozen) { melding.textContent = "Tik eerst een woord."; return; }
    var w = teDoen.filter(function (x) { return x[0] === gekozen; })[0];
    if (w[1] === g) {
      teDoen = teDoen.filter(function (x) { return x[0] !== gekozen; });
      gekozen = null; rest--;
      Speelhal.bezig(WOORDEN.length - rest);
      melding.textContent = "Goed!";
      teken();
      if (rest === 0) { klaar = true; Speelhal.klaar({ score: WOORDEN.length, tijdMs: Date.now() - begin, zetten: WOORDEN.length, gewonnen: true, detail: "alle woorden gesorteerd" }); }
    } else { melding.textContent = "Nee, \u201c" + w[0] + "\u201d hoort ergens anders."; }
  }
  GROEPEN.forEach(function (g) {
    var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
    b.style.cssText = "aspect-ratio:auto;padding:18px 22px;font-size:1.05rem;font-weight:700;";
    b.textContent = g;
    b.addEventListener("click", function () { kiesGroep(g); });
    groepenVak.appendChild(b);
  });
  function nieuw() { teDoen = schud(WOORDEN.slice()); gekozen = null; klaar = false; begin = Date.now(); rest = WOORDEN.length; Speelhal.bezig(0); melding.textContent = ""; teken(); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
