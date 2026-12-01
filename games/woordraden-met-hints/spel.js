// Woordraden met hints -- elke foute gok geeft een tip.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["koning", "vriend", "straat", "school", "zuster", "middag", "jongen", "zanger", "dokter", "bakker", "herfst", "donder", "tulpen", "katten", "honden", "huizen", "gitaar", "muziek", "kussen", "lampen"];
  var MAX = 6;
  var woord, hints, pogingen, klaar, onth;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center;max-width:520px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);
  var invoer = document.createElement("input");
  invoer.type = "text";
  invoer.autocapitalize = "off";
  invoer.style.cssText = "font:600 1.2rem system-ui;padding:.5rem .8rem;border:1px solid #e6e8f0;border-radius:10px;text-align:center";
  invoer.placeholder = "typ het hele woord";

  function nieuw() {
    woord = WOORDEN[Math.floor(Math.random() * WOORDEN.length)];
    onth = woord.split("").map(function () { return false; });
    hints = 0; pogingen = 0; klaar = false;
    invoer.value = ""; invoer.disabled = false;
    klad.textContent = "Raad het zesletterwoord. Elke foute gok onthult een letter.";
    teken();
    setTimeout(function () { invoer.focus(); }, 50);
  }

  function raad() {
    if (klaar) return;
    var w = invoer.value.trim().toLowerCase();
    invoer.value = "";
    if (w.length !== 6) { klad.textContent = "Typ een woord van zes letters."; return; }
    pogingen++;
    Speelhal.bezig(pogingen);
    if (w === woord) {
      klaar = true; invoer.disabled = true;
      klad.textContent = "Geraden! Het woord was " + woord + ".";
      Speelhal.klaar({ score: Math.max(10, 60 - pogingen * 5), zetten: pogingen, gewonnen: true, detail: "in " + pogingen + " gokken" });
      teken();
      return;
    }
    // onthul de eerste nog verborgen letter van links
    for (var i = 0; i < 6; i++) if (!onth[i]) { onth[i] = true; hints++; break; }
    klad.textContent = "Mis! Tip: " + masker();
    if (hints >= 6) {
      klaar = true; invoer.disabled = true;
      klad.textContent = "Alle letters zijn onthuld. Het was " + woord + ".";
      Speelhal.klaar({ score: 0, zetten: pogingen, gewonnen: false, detail: "niet geraden" });
    }
    teken();
  }

  function masker() {
    return woord.split("").map(function (l, i) { return onth[i] ? l : "_"; }).join(" ");
  }

  function teken() {
    scherm.innerHTML = "";
    var tip = document.createElement("div");
    tip.style.cssText = "font:700 1.6rem system-ui;font-family:monospace;letter-spacing:.3rem";
    tip.textContent = masker();
    scherm.appendChild(tip);
    scherm.appendChild(invoer);
    var knop = document.createElement("button");
    knop.type = "button";
    knop.className = "knopje";
    knop.textContent = "Gokken";
    knop.disabled = klaar;
    knop.addEventListener("click", raad);
    scherm.appendChild(knop);
  }

  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") raad(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
