// Quiz: provincies en steden. Tien meerkeuzevragen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VAGEN = [{"vraag": "Wat is de hoofdstad van Nederland?", "opties": ["Amsterdam", "Rotterdam", "Utrecht"], "goed": "Amsterdam"}, {"vraag": "Welke provincie ligt in het noorden?", "opties": ["Groningen", "Limburg", "Zeeland"], "goed": "Groningen"}, {"vraag": "Welke stad heeft de Domtoren?", "opties": ["Utrecht", "Breda", "Delft"], "goed": "Utrecht"}, {"vraag": "In welke provincie ligt Maastricht?", "opties": ["Limburg", "Friesland", "Drenthe"], "goed": "Limburg"}, {"vraag": "Welke stad staat bekend om blauw aardewerk?", "opties": ["Delft", "Hoorn", "Assen"], "goed": "Delft"}, {"vraag": "Welke provincie heeft veel water en deltawerken?", "opties": ["Zeeland", "Overijssel", "Gelderland"], "goed": "Zeeland"}, {"vraag": "Welke stad is een oude universiteitsstad?", "opties": ["Leiden", "Tilburg", "Eindhoven"], "goed": "Leiden"}, {"vraag": "Welke hoofdstad hoort bij Friesland?", "opties": ["Leeuwarden", "Zwolle", "Arnhem"], "goed": "Leeuwarden"}, {"vraag": "Welke stad is de grootste havenstad?", "opties": ["Rotterdam", "Edam", "Gouda"], "goed": "Rotterdam"}, {"vraag": "Welke provincie ligt helemaal in het zuiden?", "opties": ["Limburg", "Flevoland", "Drenthe"], "goed": "Limburg"}];
  var volgorde = VAGEN.slice();
  var nr = 0, goed = 0, klaar = false;
  var voort = document.createElement("p"); voort.className = "klad";
  var kop = document.createElement("p"); kop.className = "vraag"; kop.style.fontSize = "1.2rem";
  var box = document.createElement("div"); box.className = "grid";
  box.style.gridTemplateColumns = "repeat(auto-fit, minmax(150px, 240px))"; box.style.gap = "10px"; box.style.justifyContent = "center";
  vlak.appendChild(voort); vlak.appendChild(kop); vlak.appendChild(box);

  function schud(a) { return a.slice().sort(function () { return Math.random() - 0.5; }); }
  function nieuw() { volgorde = schud(VAGEN); nr = 0; goed = 0; klaar = false; Speelhal.bezig(0); toon(); }
  function toon() {
    if (nr >= volgorde.length) return einde();
    var q = volgorde[nr];
    kop.textContent = q.vraag;
    voort.textContent = "Vraag " + (nr + 1) + " van " + volgorde.length + " \u2014 goed: " + goed;
    box.innerHTML = "";
    schud(q.opties).forEach(function (o) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.padding = "14px"; b.style.fontSize = "1rem"; b.textContent = o;
      b.addEventListener("click", function () { if (klaar) return; if (o === q.goed) goed++; nr++; Speelhal.bezig(goed); toon(); });
      box.appendChild(b);
    });
  }
  function einde() { klaar = true; Speelhal.klaar({ score: goed * 10, zetten: volgorde.length, gewonnen: goed >= Math.ceil(volgorde.length * 0.7), detail: goed + " van " + volgorde.length + " goed" }); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
