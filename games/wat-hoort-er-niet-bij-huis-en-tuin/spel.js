// Wat hoort er niet bij? huis en tuin: Wijs het woord aan dat niet in het rijtje van huis en tuin past.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VAGEN = [{"vraag": "Welk woord hoort er niet bij het rijtje huis en tuin?", "opties": ["stoel", "tafel", "bed"], "goed": "kat"}, {"vraag": "Welk woord hoort er niet bij het rijtje huis en tuin?", "opties": ["bloem", "boom", "gras"], "goed": "fiets"}, {"vraag": "Welk woord hoort er niet bij het rijtje huis en tuin?", "opties": ["raam", "deur", "dak"], "goed": "appel"}, {"vraag": "Welk woord hoort er niet bij het rijtje huis en tuin?", "opties": ["bezem", "emmer", "hark"], "goed": "banaan"}, {"vraag": "Welk woord hoort er niet bij het rijtje huis en tuin?", "opties": ["lamp", "kaars", "kussen"], "goed": "trein"}, {"vraag": "Welk woord hoort er niet bij het rijtje huis en tuin?", "opties": ["hek", "poort", "schutting"], "goed": "melk"}, {"vraag": "Welk woord hoort er niet bij het rijtje huis en tuin?", "opties": ["plant", "pot", "aarde"], "goed": "brood"}, {"vraag": "Welk woord hoort er niet bij het rijtje huis en tuin?", "opties": ["spiegel", "kast", "boekenkast"], "goed": "vogel"}, {"vraag": "Welk woord hoort er niet bij het rijtje huis en tuin?", "opties": ["tuinslang", "gieter", "schep"], "goed": "appel"}, {"vraag": "Welk woord hoort er niet bij het rijtje huis en tuin?", "opties": ["gordijn", "tapijt", "vloer"], "goed": "beer"}];
  var volgorde, nr = 0, goed = 0, fout = 0, klaar = false;
  var voort = document.createElement("p"); voort.className = "klad"; vlak.appendChild(voort);
  var kop = document.createElement("p"); kop.className = "vraag"; kop.style.fontSize = "1.25rem";
  var box = document.createElement("div"); box.className = "grid";
  box.style.gridTemplateColumns = "repeat(2, minmax(120px, 220px))"; box.style.gap = "10px"; box.style.justifyContent = "center";
  vlak.appendChild(kop); vlak.appendChild(box);

  function schud(a) { return a.slice().sort(function () { return Math.random() - 0.5; }); }
  function nieuw() { volgorde = schud(VAGEN); nr = 0; goed = 0; fout = 0; klaar = false; Speelhal.bezig(0); toon(); }
  function toon() {
    if (nr >= volgorde.length) return einde();
    var q = volgorde[nr];
    kop.textContent = q.vraag;
    voort.textContent = "Vraag " + (nr + 1) + " van " + volgorde.length + " \u2014 goed: " + goed;
    box.innerHTML = "";
    schud(q.opties).forEach(function (o) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.padding = "16px"; b.style.fontSize = "1.05rem"; b.textContent = o;
      b.addEventListener("click", function () {
        if (klaar) return;
        if (o === q.goed) goed++; else fout++;
        nr++; Speelhal.bezig(goed * 10); toon();
      });
      box.appendChild(b);
    });
  }
  function einde() {
    if (klaar) return; klaar = true;
    voort.textContent = "Klaar: " + goed + " van " + volgorde.length + " goed.";
    Speelhal.klaar({ score: goed * 10, zetten: volgorde.length, gewonnen: goed >= Math.ceil(volgorde.length * 0.8), detail: goed + " van " + volgorde.length + " goed" });
  }
  window.spelOpnieuw = nieuw; nieuw();
})();
