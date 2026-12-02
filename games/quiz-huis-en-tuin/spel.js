// Quiz met meerkeuzevragen: kies steeds het juiste antwoord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VAGEN = [{"vraag": "Waar hangt een gordijn meestal voor?", "opties": ["Het raam", "De deurmat", "Het dak"], "goed": "Het raam"}, {"vraag": "Wat gebruik je om blaadjes bij elkaar te harken?", "opties": ["Een hark", "Een lamp", "Een kast"], "goed": "Een hark"}, {"vraag": "Waar groeit gras meestal?", "opties": ["In de tuin", "In de kast", "Op het dak"], "goed": "In de tuin"}, {"vraag": "Wat doe je met een bezem?", "opties": ["Vegen", "Planten water geven", "Verlichten"], "goed": "Vegen"}, {"vraag": "Wat staat er in een bloempot?", "opties": ["Een plant", "Een stoel", "Een lamp"], "goed": "Een plant"}, {"vraag": "Wat is een heg?", "opties": ["Een groene afscheiding", "Een meubelstuk", "Een dakbedekking"], "goed": "Een groene afscheiding"}, {"vraag": "Waar zet je een kopje thee op?", "opties": ["Een tafel", "Een dakgoot", "Een heg"], "goed": "Een tafel"}, {"vraag": "Wat kun je in een kast doen?", "opties": ["Spullen opbergen", "Slapen", "Eten koken"], "goed": "Spullen opbergen"}, {"vraag": "Wat is een dakgoot?", "opties": ["Een goot langs het dak", "Een bloem", "Een zitmeubel"], "goed": "Een goot langs het dak"}, {"vraag": "Wat doe je in een schommelstoel?", "opties": ["Zitten en schommelen", "Planten", "Verven"], "goed": "Zitten en schommelen"}];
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
