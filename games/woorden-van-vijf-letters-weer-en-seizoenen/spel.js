// Woorden van vijf letters: weer en seizoenen. Maak het woord van vijf letters.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["regen", "storm", "vorst", "hagel", "lente", "zomer", "herfst", "bries"];
  var nr = 0, score = 0, klaar = false, begin = 0, antwoord = "";

  var doos = document.createElement("div");
  doos.style.cssText = "display:flex;flex-direction:column;gap:.7rem;align-items:center;";
  vlak.appendChild(doos);
  var teller = document.createElement("p");
  teller.className = "klad";
  var letters = document.createElement("p");
  letters.style.cssText = "font-size:1.7rem;font-weight:700;letter-spacing:.4rem;margin:.2rem 0;color:#2563eb;";
  var hint = document.createElement("p");
  hint.className = "klad";
  var invoer = document.createElement("input");
  invoer.type = "text";
  invoer.maxLength = 5;
  invoer.autocomplete = "off";
  invoer.style.cssText = "font:inherit;font-size:1.2rem;padding:.5rem .8rem;border:1px solid #e6e8f0;border-radius:10px;min-width:10rem;text-align:center;text-transform:lowercase;";
  var knop = document.createElement("button");
  knop.type = "button";
  knop.className = "knopje klein";
  knop.style.cssText = "min-height:50px;padding:.5rem 1.2rem;font-size:1rem;";
  knop.textContent = "Klaar";
  var melding = document.createElement("p");
  melding.className = "klad";
  doos.appendChild(teller);
  doos.appendChild(letters);
  doos.appendChild(hint);
  doos.appendChild(invoer);
  doos.appendChild(knop);
  doos.appendChild(melding);

  function toonVolgende() {
    if (klaar) return;
    if (nr >= WOORDEN.length) { einde(); return; }
    antwoord = WOORDEN[nr];
    teller.textContent = "Woord " + (nr + 1) + " van " + WOORDEN.length;
    hint.textContent = "Vijf letters; het begint met '" + antwoord.charAt(0) + "'.";
    var bak = antwoord.split("");
    bak.sort(function () { return Math.random() - 0.5; });
    if (bak.join("") === antwoord) bak.reverse();
    letters.textContent = bak.join(" ");
    invoer.value = "";
    invoer.focus();
  }
  function controleer() {
    if (klaar) return;
    var tekst = (invoer.value || "").trim().toLowerCase();
    if (!tekst) return;
    if (tekst === antwoord) { score += 10; melding.textContent = "Goed!"; }
    else { melding.textContent = "Het was: " + antwoord; }
    Speelhal.bezig(score);
    nr += 1;
    if (nr >= WOORDEN.length) einde();
    else toonVolgende();
  }
  function einde() {
    klaar = true;
    letters.textContent = "";
    invoer.disabled = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, zetten: nr, gewonnen: score > 0,
      detail: nr + " woorden" });
  }
  function nieuw() {
    nr = 0; score = 0; klaar = false; begin = Date.now();
    invoer.disabled = false;
    melding.textContent = "";
    Speelhal.bezig(0);
    toonVolgende();
  }
  knop.addEventListener("click", controleer);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") controleer(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
