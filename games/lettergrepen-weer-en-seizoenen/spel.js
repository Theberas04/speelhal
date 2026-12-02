// Lettergrepen: weer en seizoenen: Tik woorden uit weer en seizoenen in de juiste lettergrepen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [{"woord": "regen", "grepen": ["re", "gen"]}, {"woord": "winter", "grepen": ["win", "ter"]}, {"woord": "hagel", "grepen": ["ha", "gel"]}, {"woord": "lente", "grepen": ["len", "te"]}, {"woord": "zomer", "grepen": ["zo", "mer"]}, {"woord": "paraplu", "grepen": ["pa", "ra", "plu"]}, {"woord": "regenboog", "grepen": ["re", "gen", "boog"]}, {"woord": "vlinder", "grepen": ["vlin", "der"]}, {"woord": "bliksem", "grepen": ["blik", "sem"]}, {"woord": "donder", "grepen": ["don", "der"]}, {"woord": "schaatsen", "grepen": ["schaat", "sen"]}, {"woord": "wolken", "grepen": ["wol", "ken"]}];
  var volgorde = [], nr = 0, gekozen = [], fout = 0, klaar = false, start = Date.now();
  var kop = document.createElement("p"); kop.className = "vraag"; kop.style.fontSize = "1.4rem";
  var antwoordEl = document.createElement("p"); antwoordEl.className = "vraag";
  antwoordEl.style.cssText = "font-size:1.5rem;letter-spacing:2px;min-height:2rem;";
  var box = document.createElement("div"); box.className = "grid";
  box.style.gridTemplateColumns = "repeat(4, minmax(80px, 130px))"; box.style.gap = "10px"; box.style.justifyContent = "center";
  vlak.appendChild(kop); vlak.appendChild(antwoordEl); vlak.appendChild(box);

  function schud(a) { return a.slice().sort(function () { return Math.random() - 0.5; }); }
  function nieuw() { volgorde = schud(WOORDEN); nr = 0; fout = 0; klaar = false; start = Date.now(); Speelhal.bezig(0); ronde(); }
  function ronde() {
    if (nr >= volgorde.length) return einde();
    gekozen = [];
    var item = volgorde[nr];
    kop.textContent = "In welke lettergrepen? (" + (nr + 1) + " van " + volgorde.length + ")";
    antwoordEl.textContent = ""; box.innerHTML = "";
    schud(item.grepen).forEach(function (g) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.padding = "14px"; b.style.fontSize = "1.1rem"; b.textContent = g;
      b.addEventListener("click", function () {
        if (klaar || gekozen.length >= volgorde[nr].grepen.length) return;
        gekozen.push(g); antwoordEl.textContent = gekozen.join("-");
        if (gekozen.length === volgorde[nr].grepen.length) {
          if (gekozen.join("") === volgorde[nr].grepen.join("")) { nr++; Speelhal.bezig(nr); setTimeout(function () { if (!klaar) ronde(); }, 350); }
          else { fout++; kop.textContent = "Bijna! Probeer opnieuw."; gekozen = []; antwoordEl.textContent = ""; }
        }
      });
      box.appendChild(b);
    });
  }
  function einde() { klaar = true; Speelhal.klaar({ tijdMs: Date.now() - start, zetten: fout, gewonnen: true, detail: fout + " fouten" }); }
  window.spelOpnieuw = nieuw; nieuw();
})();
