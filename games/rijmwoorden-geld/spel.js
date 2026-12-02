// Rijmwoorden: geld: kies het woord dat rijmt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");

  var RONDES = [{"woord": "geld", "juist": "held", "rest": ["bank", "munt"]}, {"woord": "munt", "juist": "kunt", "rest": ["prijs", "euro"]}, {"woord": "bank", "juist": "dank", "rest": ["kassa", "bon"]}, {"woord": "prijs", "juist": "ijs", "rest": ["bon", "kassa"]}, {"woord": "loon", "juist": "boon", "rest": ["munt", "geld"]}];
  var idx = 0, punten = 0, klaar = false, r = null;
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  uitleg.textContent = "Welk woord rijmt op het woord bovenaan?";
  var doelvak = document.createElement("p");
  doelvak.style.cssText = "font-size:1.6rem;font-weight:700;margin:14px 0;";
  var opties = document.createElement("div");
  opties.className = "row";
  var melding = document.createElement("p");
  melding.className = "klein";
  vlak.appendChild(uitleg); vlak.appendChild(doelvak); vlak.appendChild(opties); vlak.appendChild(melding);

  function nieuw() { idx = 0; punten = 0; klaar = false; melding.textContent = ""; Speelhal.bezig(0); laad(); }
  function laad() {
    r = RONDES[idx]; doelvak.textContent = r.woord.toUpperCase();
    var opties2 = r.rest.slice(); opties2.push(r.juist);
    for (var i = opties2.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = opties2[i]; opties2[i] = opties2[j]; opties2[j] = t; }
    opties.innerHTML = "";
    opties2.forEach(function (w) {
      var b = document.createElement("button");
      b.className = "knopje"; b.textContent = w;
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
    } else { melding.style.color = "#c0272d"; melding.textContent = "Dat rijmt niet."; }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
