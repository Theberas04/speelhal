// Dobbelen om de beurt: gooi tegen de computer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RONDES = 5;
  var ronde, score, jij, comp, klaar;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:.8rem;align-items:center;max-width:480px;text-align:center";
  var uitslag = document.createElement("div");
  uitslag.style.cssText = "font:600 1.1rem system-ui;min-height:2.4em";
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Gooien";
  var klad = document.createElement("p");
  klad.className = "klad";
  scherm.appendChild(uitslag); scherm.appendChild(knop); scherm.appendChild(klad);
  vlak.appendChild(scherm);

  function nieuw() {
    ronde = 0; score = 0; klaar = false;
    uitslag.textContent = "Ronde 1 van " + RONDES + ". Gooi tegen de computer.";
    Speelhal.bezig(0);
  }
  function gooi() {
    if (klaar) return;
    jij = 1 + Math.floor(Math.random() * 6) + 1 + Math.floor(Math.random() * 6);
    comp = 1 + Math.floor(Math.random() * 6) + 1 + Math.floor(Math.random() * 6);
    ronde += 1;
    if (jij > comp) { score += jij; uitslag.textContent = "Jij " + jij + ", computer " + comp + " -- punt voor jou!"; }
    else if (jij < comp) uitslag.textContent = "Jij " + jij + ", computer " + comp + " -- computer wint.";
    else uitslag.textContent = "Jij " + jij + ", computer " + comp + " -- gelijk.";
    Speelhal.bezig(score);
    klad.textContent = "Score: " + score + " -- ronde " + ronde + " van " + RONDES;
    if (ronde >= RONDES) einde();
  }
  function einde() {
    klaar = true;
    uitslag.textContent = "Klaar: " + score + " punten.";
    Speelhal.klaar({ score: score, zetten: RONDES, gewonnen: score > 0, detail: score + " punten in " + RONDES + " rondes" });
  }
  knop.addEventListener("click", gooi);
  window.spelOpnieuw = nieuw;
  nieuw();
})();
