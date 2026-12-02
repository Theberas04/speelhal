// Anagrammen: landen. Hussel de letters weer goed.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["nederland", "duitsland", "frankrijk", "spanje", "italie", "zweden", "japan", "egypte"];
  var index, goed, klaar, startTijd, pogingen, huidige, gehusseld;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:520px;width:100%";
  vlak.appendChild(scherm);
  var hintVak = document.createElement("p");
  hintVak.className = "klad";
  var lettersVak = document.createElement("div");
  lettersVak.style.cssText = "font-size:1.6rem;font-weight:700;letter-spacing:.3rem;text-transform:uppercase";
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.autocomplete = "off";
  invoer.style.cssText = "font:inherit;font-size:1.1rem;padding:.5rem .7rem;border:1px solid #e6e8f0;border-radius:9px;text-align:center;width:100%;max-width:320px";
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Controleer";
  var melding = document.createElement("p");
  melding.className = "klad"; melding.style.minHeight = "1.2em";
  scherm.appendChild(hintVak);
  scherm.appendChild(lettersVak);
  scherm.appendChild(invoer);
  scherm.appendChild(knop);
  scherm.appendChild(melding);

  function hussel(w) {
    var a = w.split("");
    for (var p = 0; p < 30; p++) {
      for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
      if (a.join("") !== w) break;
    }
    return a.join("");
  }

  function nieuw() {
    index = 0; goed = 0; klaar = false; startTijd = Date.now(); pogingen = 0;
    melding.textContent = "";
    volgende();
    Speelhal.bezig(0);
  }

  function volgende() {
    if (index >= WOORDEN.length) { einde(); return; }
    huidige = WOORDEN[index];
    gehusseld = hussel(huidige);
    hintVak.textContent = "Woord " + (index + 1) + " van " + WOORDEN.length + "   Tijd: " + window.SpeelhalTijd(Date.now() - startTijd);
    lettersVak.textContent = gehusseld;
    invoer.value = "";
    melding.textContent = "";
  }

  function controleer() {
    if (klaar) return;
    var w = (invoer.value || "").trim().toLowerCase();
    if (!w) return;
    pogingen++;
    if (w === huidige) {
      goed++;
      melding.textContent = "Goed!";
      index++;
      setTimeout(function () { if (!klaar) volgende(); }, 400);
    } else {
      melding.textContent = "Nog niet goed, probeer opnieuw.";
    }
  }

  function einde() {
    klaar = true;
    var ms = Date.now() - startTijd;
    Speelhal.klaar({ score: Math.round(ms / 1000), tijdMs: ms, zetten: pogingen, gewonnen: true,
      detail: "alle " + WOORDEN.length + " woorden in " + pogingen + " pogingen" });
    melding.textContent = "Klaar! Alle woorden gevonden.";
  }

  knop.addEventListener("click", controleer);
  document.addEventListener("keydown", function (e) { if (e.key === "Enter") controleer(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
