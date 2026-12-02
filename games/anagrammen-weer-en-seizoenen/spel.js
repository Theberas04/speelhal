// Anagrammen: weer en seizoenen: Hussel de letters van woorden uit het thema weer en seizoenen weer goed.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [{"woord": "regenboog", "hint": "verschijnt na de regen in de zon"}, {"woord": "paraplu", "hint": "houd je droog"}, {"woord": "sneeuwpop", "hint": "gemaakt van sneeuw, met een wortel als neus"}, {"woord": "schaats", "hint": "daarmee glijd je over het ijs"}, {"woord": "vlinder", "hint": "vliegt in de lente van bloem naar bloem"}, {"woord": "bliksem", "hint": "flitst aan de lucht voor de donder"}, {"woord": "donder", "hint": "knalt na de bliksem"}, {"woord": "hagelbui", "hint": "bui met bevroren brokjes"}];
  var volgorde = [], nr = 0, gekozen = [], fout = 0, klaar = false, start = Date.now();
  var kop = document.createElement("p"); kop.className = "vraag";
  var hint = document.createElement("p"); hint.className = "klad";
  var antwoordEl = document.createElement("p"); antwoordEl.className = "vraag";
  antwoordEl.style.cssText = "font-size:1.5rem;letter-spacing:3px;min-height:2rem;";
  var letterbox = document.createElement("div"); letterbox.className = "grid";
  letterbox.style.gridTemplateColumns = "repeat(8, 44px)"; letterbox.style.gap = "6px"; letterbox.style.justifyContent = "center";
  vlak.appendChild(kop); vlak.appendChild(hint); vlak.appendChild(antwoordEl); vlak.appendChild(letterbox);

  function schud(a) { return a.slice().sort(function () { return Math.random() - 0.5; }); }
  function nieuw() { volgorde = schud(WOORDEN); nr = 0; fout = 0; klaar = false; start = Date.now(); Speelhal.bezig(0); ronde(); }
  function ronde() {
    if (nr >= volgorde.length) return einde();
    gekozen = [];
    var item = volgorde[nr];
    kop.textContent = "Hussel de letters goed (" + (nr + 1) + " van " + volgorde.length + ").";
    hint.textContent = "Tip: " + item.hint;
    tekenLetters(item.woord); tekenAntwoord();
  }
  function tekenLetters(woord) {
    letterbox.innerHTML = "";
    schud(woord.split("")).forEach(function (l) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:44px;height:44px;font-weight:700;font-size:1.1rem;padding:0;text-transform:uppercase;";
      b.textContent = l;
      b.addEventListener("click", function () {
        if (klaar || gekozen.length >= volgorde[nr].woord.length) return;
        gekozen.push(l); tekenAntwoord();
        if (gekozen.length === volgorde[nr].woord.length) {
          if (gekozen.join("") === volgorde[nr].woord) { nr++; Speelhal.bezig(nr); setTimeout(function () { if (!klaar) ronde(); }, 350); }
          else { fout++; hint.textContent = "Dat is het niet. Probeer opnieuw. (Tip: " + volgorde[nr].hint + ")"; gekozen = []; tekenAntwoord(); }
        }
      });
      letterbox.appendChild(b);
    });
  }
  function tekenAntwoord() { antwoordEl.textContent = gekozen.join("").toUpperCase(); }
  function einde() { klaar = true; Speelhal.klaar({ tijdMs: Date.now() - start, zetten: fout, gewonnen: true, detail: fout + " fouten" }); }
  window.spelOpnieuw = nieuw; nieuw();
})();
