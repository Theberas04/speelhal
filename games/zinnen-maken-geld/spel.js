// Zinnen maken: geld: zet de woorden in de goede volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");

  var ZINNEN = [["ik", "spaar", "geld", "voor", "later"], ["hij", "betaalt", "met", "een", "munt"], ["de", "kassa", "geeft", "wisselgeld"], ["wij", "krijgen", "korting", "in", "de", "winkel"], ["zij", "leent", "geld", "van", "de", "bank"]];
  var idx = 0, gebouwd = [], punten = 0, klaar = false;
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  uitleg.textContent = "Klik de woorden in de volgorde van een goede zin.";
  var uitvak = document.createElement("p");
  uitvak.style.cssText = "font-size:1.2rem;font-weight:700;margin:14px 0;min-height:34px;";
  var opties = document.createElement("div");
  opties.className = "row";
  var melding = document.createElement("p");
  melding.className = "klein";
  vlak.appendChild(uitleg); vlak.appendChild(uitvak); vlak.appendChild(opties); vlak.appendChild(melding);

  function nieuw() { idx = 0; gebouwd = []; punten = 0; klaar = false; melding.textContent = ""; Speelhal.bezig(0); laad(); }
  function laad() {
    gebouwd = []; uitvak.textContent = ""; melding.textContent = "";
    var woorden = ZINNEN[idx].slice();
    for (var i = woorden.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = woorden[i]; woorden[i] = woorden[j]; woorden[j] = t; }
    opties.innerHTML = "";
    woorden.forEach(function (w) {
      var b = document.createElement("button");
      b.className = "knopje"; b.textContent = w;
      b.addEventListener("click", function () { kies(w, b); });
      opties.appendChild(b);
    });
  }
  function kies(w, b) {
    if (klaar || b.disabled) return;
    b.disabled = true; gebouwd.push(w);
    uitvak.textContent = gebouwd.join(" ");
    if (gebouwd.length === ZINNEN[idx].length) {
      if (gebouwd.join(" ") === ZINNEN[idx].join(" ")) {
        punten += 10; Speelhal.bezig(punten); melding.style.color = "#0f9d58"; melding.textContent = "Goede zin!";
        idx++;
        if (idx >= ZINNEN.length) { klaar = true; Speelhal.klaar({ score: punten, zetten: ZINNEN.length, gewonnen: true, detail: punten + " punten" }); }
        else setTimeout(laad, 600);
      } else { melding.style.color = "#c0272d"; melding.textContent = "Dat is geen goede zin, probeer opnieuw."; laad(); }
    }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
