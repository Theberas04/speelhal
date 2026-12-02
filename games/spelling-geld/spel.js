// Spelling: geld: kies de juiste spelling.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");

  var RONDES = [{"juist": "portemonnee", "rest": ["portemonee", "portemonaie"]}, {"juist": "geldautomaat", "rest": ["geldautomat", "geld-outomaat"]}, {"juist": "wisselgeld", "rest": ["wiselgeld", "wisselgelt"]}, {"juist": "belasting", "rest": ["bellasting", "belastting"]}, {"juist": "hypotheek", "rest": ["hipotheek", "hypoteek"]}, {"juist": "rekening", "rest": ["rekeening", "reekening"]}];
  var idx = 0, punten = 0, klaar = false, r = null;
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  uitleg.textContent = "Klik het woord dat goed gespeld is.";
  var opties = document.createElement("div");
  opties.className = "row";
  opties.style.marginTop = "18px";
  var melding = document.createElement("p");
  melding.className = "klein";
  vlak.appendChild(uitleg); vlak.appendChild(opties); vlak.appendChild(melding);

  function nieuw() { idx = 0; punten = 0; klaar = false; melding.textContent = ""; Speelhal.bezig(0); laad(); }
  function laad() {
    r = RONDES[idx];
    var opties2 = r.rest.slice(); opties2.push(r.juist);
    for (var i = opties2.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = opties2[i]; opties2[i] = opties2[j]; opties2[j] = t; }
    opties.innerHTML = "";
    opties2.forEach(function (w) {
      var b = document.createElement("button");
      b.className = "knopje"; b.textContent = w; b.style.fontSize = "1.1rem";
      b.addEventListener("click", function () { kies(w); });
      opties.appendChild(b);
    });
  }
  function kies(w) {
    if (klaar) return;
    if (w === r.juist) {
      punten += 10; Speelhal.bezig(punten); melding.style.color = "#0f9d58"; melding.textContent = "Juist!";
      idx++;
      if (idx >= RONDES.length) { klaar = true; Speelhal.klaar({ score: punten, zetten: RONDES.length, gewonnen: true, detail: punten + " punten" }); }
      else laad();
    } else { melding.style.color = "#c0272d"; melding.textContent = "Fout gespeld."; }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
