// Woordentrap: feestdagen: klik de woorden van kort naar lang.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");

  var WOORDEN = ["ster", "kaars", "cadeau", "vuurwerk", "verjaardag", "chocoladeletter"];
  var orde = WOORDEN.slice().sort(function (a, b) { return a.length - b.length; });
  var stap = 0, punten = 0, klaar = false;
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  uitleg.textContent = "Klik de woorden in volgorde: elk woord moet langer zijn dan het vorige.";
  var doos = document.createElement("div");
  doos.className = "row";
  doos.style.marginTop = "16px";
  var melding = document.createElement("p");
  melding.className = "klein";
  vlak.appendChild(uitleg); vlak.appendChild(doos); vlak.appendChild(melding);

  function nieuw() {
    stap = 0; punten = 0; klaar = false; melding.textContent = "";
    Speelhal.bezig(0);
    var opties = WOORDEN.slice();
    for (var i = opties.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = opties[i]; opties[i] = opties[j]; opties[j] = t; }
    doos.innerHTML = "";
    opties.forEach(function (w) {
      var b = document.createElement("button");
      b.className = "knopje"; b.textContent = w; b.style.fontSize = "1.1rem";
      b.addEventListener("click", function () { kies(w, b); });
      doos.appendChild(b);
    });
    melding.textContent = "Volgende moet " + orde[0].length + " letters hebben.";
  }
  function kies(w, b) {
    if (klaar || b.disabled) return;
    if (w === orde[stap]) {
      b.disabled = true; b.style.background = "#bbf7d0"; stap++; punten += 10; Speelhal.bezig(punten);
      if (stap >= orde.length) { klaar = true; Speelhal.klaar({ score: punten, zetten: orde.length, gewonnen: true, detail: "trap af" }); return; }
      melding.style.color = "#0f9d58"; melding.textContent = "Goed! Volgende: " + orde[stap].length + " letters.";
    } else { melding.style.color = "#c0272d"; melding.textContent = "Niet in de juiste volgorde."; }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
