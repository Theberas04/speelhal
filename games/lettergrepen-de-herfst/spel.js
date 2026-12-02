// Lettergrepen: tik de lettergrepen in de juiste volgorde aan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [{"woord": "eikel", "grepen": ["ei", "kel"]}, {"woord": "kastanje", "grepen": ["kas", "tan", "je"]}, {"woord": "paraplu", "grepen": ["pa", "ra", "plu"]}, {"woord": "paddenstoel", "grepen": ["pad", "den", "stoel"]}, {"woord": "regen", "grepen": ["re", "gen"]}, {"woord": "bladeren", "grepen": ["bla", "de", "ren"]}, {"woord": "eekhoorn", "grepen": ["eek", "hoorn"]}, {"woord": "spinnenweb", "grepen": ["spin", "nen", "web"]}, {"woord": "pompoen", "grepen": ["pom", "poen"]}, {"woord": "oranje", "grepen": ["o", "ran", "je"]}];
  var volgorde = [], nr = 0, gekozen = [], fout = 0, klaar = false, start = Date.now();
  var kop = document.createElement("p"); kop.className = "vraag"; kop.style.fontSize = "1.4rem";
  var antwoordEl = document.createElement("p"); antwoordEl.className = "vraag";
  antwoordEl.style.cssText = "font-size:1.5rem;letter-spacing:2px;min-height:2rem;";
  var box = document.createElement("div"); box.className = "grid";
  box.style.gridTemplateColumns = "repeat(4, minmax(80px, 130px))"; box.style.gap = "10px"; box.style.justifyContent = "center";
  vlak.appendChild(kop); vlak.appendChild(antwoordEl); vlak.appendChild(box);
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var tm = a[i]; a[i] = a[j]; a[j] = tm; } return a; }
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
  window.spelOpnieuw = nieuw;
  nieuw();
})();