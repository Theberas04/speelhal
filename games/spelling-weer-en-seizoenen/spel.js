// Spelling: weer en seizoenen: Kies de juiste spelling van woorden uit het thema weer en seizoenen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VAGEN = [{"vraag": "Welk woord is goed gespeld?", "opties": ["regen", "reggen", "regeen"], "goed": "regen"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["sneeuw", "sneew", "sneuw"], "goed": "sneeuw"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["paraplu", "parreplu", "parapluu"], "goed": "paraplu"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["wind", "wint", "wient"], "goed": "wind"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["storm", "stormm", "sturm"], "goed": "storm"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["hagel", "haggel", "haagel"], "goed": "hagel"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["lente", "lentte", "leinte"], "goed": "lente"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["herfst", "herfstt", "herfts"], "goed": "herfst"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["winter", "winnter", "wintter"], "goed": "winter"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["vlinder", "vlender", "vlinderr"], "goed": "vlinder"}];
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
