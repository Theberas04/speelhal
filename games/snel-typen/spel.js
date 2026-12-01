// Snel typen: typ de woorden zo snel en netjes mogelijk over.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["appel", "fiets", "tafel", "water", "groen", "lamp", "brood", "stoel", "muziek", "regen"];
  var bord = document.createElement("div");
  bord.className = "grid";
  bord.style.gap = "10px";
  bord.style.justifyItems = "center";
  vlak.appendChild(bord);

  var doel = document.createElement("p");
  doel.style.cssText = "font-size:2rem;font-weight:800;letter-spacing:2px;margin:0;";
  bord.appendChild(doel);
  var invoer = document.createElement("input");
  invoer.type = "text";
  invoer.autocomplete = "off";
  invoer.style.cssText = "font-size:1.4rem;padding:.5rem .8rem;border-radius:10px;border:1px solid #cbd5e1;text-align:center;";
  bord.appendChild(invoer);
  var tip = document.createElement("p");
  tip.className = "klad";
  tip.textContent = "Typ het woord en het gaat vanzelf verder. Tien woorden.";
  bord.appendChild(tip);

  var index, score, begin, klaar;

  function nieuw() {
    index = 0; score = 0; klaar = false; begin = Date.now();
    invoer.value = "";
    Speelhal.bezig(0);
    toonVolgende();
  }

  function toonVolgende() {
    if (index >= WOORDEN.length) return einde();
    doel.textContent = WOORDEN[index];
    invoer.value = "";
    if (invoer.focus) invoer.focus();
  }

  function controleer() {
    if (klaar) return;
    if (invoer.value.trim().toLowerCase() === WOORDEN[index]) {
      score += 10;
      Speelhal.bezig(score);
      index++;
      toonVolgende();
    }
  }

  function einde() {
    klaar = true;
    var tijd = Date.now() - begin;
    Speelhal.klaar({ score: score, tijdMs: tijd, zetten: index, gewonnen: true,
      detail: index + " woorden in " + Math.round(tijd / 1000) + " s" });
  }

  invoer.addEventListener("input", controleer);
  invoer.addEventListener("keydown", function (e) {
    if (e.key === "Enter") controleer();
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
