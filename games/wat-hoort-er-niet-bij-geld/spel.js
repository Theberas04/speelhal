// Wat hoort er niet bij? geld: klik het woord dat er niet bij hoort.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");

  var RONDES = [{"raar": "fiets", "rest": ["munt", "biljet", "euro"]}, {"raar": "taart", "rest": ["sparen", "betalen", "pinnen"]}, {"raar": "boor", "rest": ["bank", "kassa", "geldautomaat"]}, {"raar": "ster", "rest": ["winst", "verlies", "korting"]}, {"raar": "kerstboom", "rest": ["factuur", "bon", "rekening"]}, {"raar": "pompoen", "rest": ["armoede", "rijkdom", "fortuin"]}, {"raar": "laser", "rest": ["salaris", "loon", "toeslag"]}, {"raar": "accu", "rest": ["spaargeld", "kapitaal", "tegoed"]}];
  var punten = 0, idx = 0, r = null, klaar = false;
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  uitleg.textContent = "Klik het woord dat niet in het rijtje past.";
  var doos = document.createElement("div");
  doos.className = "row";
  doos.style.marginTop = "16px";
  var melding = document.createElement("p");
  melding.className = "klein";
  vlak.appendChild(uitleg); vlak.appendChild(doos); vlak.appendChild(melding);

  function nieuw() { punten = 0; idx = 0; klaar = false; melding.textContent = ""; Speelhal.bezig(0); laad(); }
  function laad() {
    r = RONDES[idx];
    var opties = r.rest.slice(); opties.push(r.raar);
    for (var i = opties.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = opties[i]; opties[i] = opties[j]; opties[j] = t; }
    doos.innerHTML = "";
    opties.forEach(function (w) {
      var b = document.createElement("button");
      b.className = "knopje"; b.textContent = w; b.style.fontSize = "1.1rem";
      b.addEventListener("click", function () { kies(w); });
      doos.appendChild(b);
    });
  }
  function kies(w) {
    if (klaar) return;
    if (w === r.raar) {
      punten += 10; Speelhal.bezig(punten); melding.style.color = "#0f9d58"; melding.textContent = "Juist!";
      idx++;
      if (idx >= RONDES.length) { klaar = true; Speelhal.klaar({ score: punten, zetten: RONDES.length, gewonnen: true, detail: punten + " punten" }); }
      else laad();
    } else { melding.style.color = "#c0272d"; melding.textContent = "Nee, dat hoort er juist wel bij."; }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
