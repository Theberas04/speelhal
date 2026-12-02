// Quiz met meerkeuzevragen: kies steeds het juiste antwoord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VAGEN = [{"vraag": "Welk woord is goed gespeld?", "opties": ["gordijn", "gordein", "gordyn"], "goed": "gordijn"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["schutting", "schuting", "schuttting"], "goed": "schutting"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["tuinhek", "tuinheck", "tuinhekke"], "goed": "tuinhek"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["bloempot", "blompot", "bloempott"], "goed": "bloempot"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["bezem", "beesem", "beesum"], "goed": "bezem"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["bladeren", "blaaderen", "bladerren"], "goed": "bladeren"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["deurmat", "deurratt", "duermat"], "goed": "deurmat"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["schommel", "schomel", "schommell"], "goed": "schommel"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["gereedschap", "gereetschap", "gereedschapp"], "goed": "gereedschap"}, {"vraag": "Welk woord is goed gespeld?", "opties": ["vensterbank", "vensterbankt", "vensterbankk"], "goed": "vensterbank"}];
  var volgorde = VAGEN.slice().sort(function () { return Math.random() - 0.5; });
  var nr = 0, goed = 0, klaar = false;
  var voort = document.createElement("p"); voort.className = "klad";
  var kop = document.createElement("p"); kop.className = "vraag"; kop.style.fontSize = "1.25rem";
  var box = document.createElement("div"); box.className = "grid";
  box.style.gridTemplateColumns = "repeat(2, minmax(120px, 220px))"; box.style.gap = "10px"; box.style.justifyContent = "center";
  vlak.appendChild(voort); vlak.appendChild(kop); vlak.appendChild(box);

  function nieuw() { volgorde = VAGEN.slice().sort(function () { return Math.random() - 0.5; }); nr = 0; goed = 0; klaar = false; Speelhal.bezig(0); toon(); }
  function toon() {
    if (nr >= volgorde.length) return einde();
    var q = volgorde[nr];
    kop.textContent = q.vraag;
    voort.textContent = "Vraag " + (nr + 1) + " van " + volgorde.length + " \u2014 goed: " + goed;
    var opties = q.opties.slice().sort(function () { return Math.random() - 0.5; });
    box.innerHTML = "";
    opties.forEach(function (o) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.padding = "16px"; b.style.fontSize = "1.05rem"; b.textContent = o;
      b.addEventListener("click", function () {
        if (klaar) return;
        if (o === q.goed) goed++;
        nr++; Speelhal.bezig(goed);
        toon();
      });
      box.appendChild(b);
    });
  }
  function einde() { klaar = true; Speelhal.klaar({ score: goed * 10, zetten: volgorde.length,
    gewonnen: goed >= Math.ceil(volgorde.length * 0.8), detail: goed + " van " + volgorde.length + " goed" }); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
