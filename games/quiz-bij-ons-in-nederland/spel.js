// Quiz: bij ons in Nederland. Tien meerkeuzevragen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VAGEN = [{"vraag": "Waarvan is een molen een bekend voorbeeld?", "opties": ["maal graan met wieken", "de vaat doen", "auto rijden"], "goed": "maal graan met wieken"}, {"vraag": "Wat is een klomp?", "opties": ["een houten schoen", "een muts", "een fiets"], "goed": "een houten schoen"}, {"vraag": "Wat doet een dijk?", "opties": ["het water tegenhouden", "graan malen", "kaas maken"], "goed": "het water tegenhouden"}, {"vraag": "Wat is een polder?", "opties": ["drooggelegd land", "een hoge berg", "een rivier"], "goed": "drooggelegd land"}, {"vraag": "Waarvan wordt kaas gemaakt?", "opties": ["van melk", "van graan", "van water"], "goed": "van melk"}, {"vraag": "Wat is een gracht?", "opties": ["water met kades in de stad", "een bos", "een berg"], "goed": "water met kades in de stad"}, {"vraag": "Hoeveel wielen heeft een fiets?", "opties": ["twee", "vier", "één"], "goed": "twee"}, {"vraag": "Wat is een woonboot?", "opties": ["een huis dat drijft", "een schoen", "een bloem"], "goed": "een huis dat drijft"}, {"vraag": "Wat doet een sluis?", "opties": ["water tegenhouden en doorlaten", "brood bakken", "stof zuigen"], "goed": "water tegenhouden en doorlaten"}, {"vraag": "Wat groeit uit een tulpenbol?", "opties": ["een tulp", "een kaas", "een klomp"], "goed": "een tulp"}];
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
