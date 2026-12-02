// Spelling: bij ons in Nederland. Kies de juiste spelling.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VAGEN = [{"vraag": "Welk woord is goed gespeld?", "opties": ["gracht", "gragt", "grachtt"], "goed": "gracht"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["klomp", "klompp", "klom"], "goed": "klomp"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["fietspad", "fietsppad", "fietspatt"], "goed": "fietspad"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["woonboot", "woonboott", "woonbot"], "goed": "woonboot"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["kanaal", "kannaal", "kanal"], "goed": "kanaal"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["stroopwafel", "stroopwaffel", "stropwafel"], "goed": "stroopwafel"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["poffertjes", "poffertjens", "pofpertjes"], "goed": "poffertjes"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["tulp", "tullp", "tulllp"], "goed": "tulp"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["klaproos", "klapperoos", "klaprooss"], "goed": "klaproos"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["boerderij", "boerderijj", "boerdery"], "goed": "boerderij"}];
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
