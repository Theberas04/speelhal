// Spelling: provincies en steden. Kies de juiste spelling.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VAGEN = [{"vraag": "Welk woord is goed gespeld?", "opties": ["amsterdam", "amsterdan", "amsterrdam"], "goed": "amsterdam"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["rotterdam", "roterdam", "rotterddam"], "goed": "rotterdam"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["utrecht", "utecht", "utrechtt"], "goed": "utrecht"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["groningen", "grunningen", "gronninggen"], "goed": "groningen"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["maastricht", "maastrigt", "masstricht"], "goed": "maastricht"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["leeuwarden", "leuwarden", "leeuwwarden"], "goed": "leeuwarden"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["nijmegen", "mijmegen", "nijmeegen"], "goed": "nijmegen"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["eindhoven", "eindooven", "eindhove"], "goed": "eindhoven"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["delft", "delvft", "delftt"], "goed": "delft"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["haarlem", "haarlum", "haarlem"], "goed": "haarlem"}];
  var volgorde = VAGEN.slice();
  var nr = 0, goed = 0, klaar = false;
  var voort = document.createElement("p"); voort.className = "klad";
  var kop = document.createElement("p"); kop.className = "vraag"; kop.style.fontSize = "1.25rem";
  var box = document.createElement("div"); box.className = "grid";
  box.style.gridTemplateColumns = "repeat(auto-fit, minmax(140px, 220px))"; box.style.gap = "10px"; box.style.justifyContent = "center";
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
      b.style.padding = "16px"; b.style.fontSize = "1.05rem"; b.textContent = o;
      b.addEventListener("click", function () { if (klaar) return; if (o === q.goed) goed++; nr++; Speelhal.bezig(goed); toon(); });
      box.appendChild(b);
    });
  }
  function einde() { klaar = true; Speelhal.klaar({ score: goed * 10, zetten: volgorde.length, gewonnen: goed >= Math.ceil(volgorde.length * 0.8), detail: goed + " van " + volgorde.length + " goed" }); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
