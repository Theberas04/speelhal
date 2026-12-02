// Woordslang: maak de langste slangenketting van woorden.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["appel", "lamp", "poes", "stoel", "lepel", "leren", "nagel", "lopen", "nacht", "tijd", "doek", "kamer", "raam", "maan", "noot", "toren", "neus", "slang", "geel", "lift"];
  var ketting, klaar, begin;
  var kader = document.createElement("div");
  kader.style.cssText = "max-width:480px;width:100%;display:flex;flex-direction:column;gap:.7rem;align-items:center;";
  vlak.appendChild(kader);
  var uitleg = document.createElement("p");
  uitleg.style.cssText = "margin:0;text-align:center;";
  kader.appendChild(uitleg);
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.autocapitalize = "off"; invoer.autocomplete = "off";
  invoer.style.cssText = "font:inherit;font-size:1.1rem;padding:.5rem .7rem;border:1px solid #e6e8f0;border-radius:9px;width:70%;text-align:center;";
  kader.appendChild(invoer);
  var rij = document.createElement("div");
  rij.style.cssText = "display:flex;gap:.5rem;";
  kader.appendChild(rij);
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Koppel";
  knop.style.cssText = "aspect-ratio:auto;padding:.5rem .9rem;";
  rij.appendChild(knop);
  var stop = document.createElement("button");
  stop.type = "button"; stop.className = "knopje klein"; stop.textContent = "Stop en scoor";
  stop.style.cssText = "aspect-ratio:auto;padding:.5rem .9rem;";
  rij.appendChild(stop);
  var tussen = document.createElement("p");
  tussen.className = "klad"; tussen.style.margin = "0"; tussen.style.minHeight = "1.2em"; tussen.style.textAlign = "center";
  kader.appendChild(tussen);

  function laatste() { return ketting[ketting.length - 1]; }
  function nieuw() {
    ketting = ["appel"]; klaar = false; begin = Date.now();
    tussen.textContent = "Begin bij 'appel'. Elk woord begint met de laatste letter van het vorige.";
    toon(); invoer.value = ""; invoer.disabled = false;
    Speelhal.bezig(0); invoer.focus();
  }
  function toon() { uitleg.textContent = "Laatste woord: " + laatste() + " -- volgende begint met '" + laatste().slice(-1).toUpperCase() + "'."; }
  function koppel() {
    if (klaar) return;
    var w = invoer.value.trim().toLowerCase(); invoer.value = "";
    if (!w) return;
    var beginletter = laatste().slice(-1);
    if (w[0] !== beginletter) { tussen.textContent = "Dat begint niet met de letter '" + beginletter.toUpperCase() + "'."; return; }
    if (ketting.indexOf(w) >= 0) { tussen.textContent = "Dat woord gebruikte je al."; return; }
    if (WOORDEN.indexOf(w) < 0) { tussen.textContent = "Dat woord staat niet in de lijst."; return; }
    ketting.push(w);
    tussen.textContent = "Mooi, de slang groeit!";
    Speelhal.bezig(ketting.length);
    toon();
  }
  function einde() {
    klaar = true; invoer.disabled = true;
    tussen.textContent = "Je ketting is " + ketting.length + " woorden lang.";
    Speelhal.klaar({ score: ketting.length, tijdMs: Date.now() - begin, zetten: ketting.length - 1, gewonnen: ketting.length >= 4, detail: ketting.length + " woorden in de slang" });
  }
  knop.addEventListener("click", koppel);
  stop.addEventListener("click", function () { if (!klaar) einde(); });
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") koppel(); });
  window.spelOpnieuw = nieuw; nieuw();
})();