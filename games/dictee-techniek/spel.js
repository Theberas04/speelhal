// Dictee: techniek: schrijf het woord goed over dat je hoort.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");

  var WOORDEN = ["computer", "batterij", "robot", "kabel", "sensor", "motor"];
  var idx = 0, punten = 0, klaar = false, huidig = "";
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  uitleg.textContent = "Klik op Luister en typ daarna het woord.";
  var rij = document.createElement("div");
  rij.className = "row";
  var luister = document.createElement("button");
  luister.className = "knopje"; luister.textContent = "Luister";
  luister.addEventListener("click", spreek);
  var inp = document.createElement("input");
  inp.type = "text"; inp.setAttribute("aria-label", "jouw woord");
  inp.style.cssText = "font-size:1.1rem;padding:8px 10px;border:2px solid #cbd5e1;border-radius:8px;max-width:200px;";
  inp.addEventListener("keydown", function (e) { if (e.key === "Enter") controleer(); });
  var knop = document.createElement("button");
  knop.className = "knopje"; knop.textContent = "Klaar";
  knop.addEventListener("click", controleer);
  rij.appendChild(luister); rij.appendChild(inp); rij.appendChild(knop);
  var hint = document.createElement("p");
  hint.className = "klein";
  var melding = document.createElement("p");
  melding.className = "klein";
  vlak.appendChild(uitleg); vlak.appendChild(rij); vlak.appendChild(hint); vlak.appendChild(melding);

  function nieuw() { idx = 0; punten = 0; klaar = false; melding.textContent = ""; Speelhal.bezig(0); laad(); }
  function laad() {
    huidig = WOORDEN[idx]; inp.value = "";
    hint.textContent = "Het woord heeft " + huidig.length + " letters.";
    melding.textContent = "";
    spreek();
  }
  function spreek() {
    try {
      if (window.speechSynthesis) { var u = new SpeechSynthesisUtterance(huidig); u.lang = "nl-NL"; u.rate = 0.8; window.speechSynthesis.cancel(); window.speechSynthesis.speak(u); }
    } catch (e) { hint.textContent = "Het woord heeft " + huidig.length + " letters. (stem niet beschikbaar)"; }
  }
  function controleer() {
    if (klaar) return;
    if (inp.value.toLowerCase().trim() === huidig) {
      punten += 10; Speelhal.bezig(punten); melding.style.color = "#0f9d58"; melding.textContent = "Goed!";
      idx++;
      if (idx >= WOORDEN.length) { klaar = true; Speelhal.klaar({ score: punten, zetten: WOORDEN.length, gewonnen: true, detail: punten + " punten" }); }
      else setTimeout(laad, 500);
    } else { melding.style.color = "#c0272d"; melding.textContent = "Nog niet goed, luister nog eens."; }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
