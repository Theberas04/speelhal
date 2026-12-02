// Woorden van vijf letters Woorden van vijf letters: de boerderij: typ het door elkaar gehusselde woord goed.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["WEIDE", "AKKER", "MOLEN", "PLOEG", "OOGST", "TARWE", "GRAAN", "KOREN", "EMMER", "LAARS", "STIER", "KAVEL"];
  var nr = 0, goed = 0, klaar = false, begin = Date.now();
  var kop = document.createElement("p"); kop.className = "klad";
  kop.textContent = "Maak het woord van vijf letters.";
  var hint = document.createElement("p");
  hint.style.cssText = "font-size:1.5rem;font-weight:700;letter-spacing:.5rem;text-align:center;color:#2563eb;text-transform:uppercase";
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.autocapitalize = "none"; invoer.autocomplete = "off"; invoer.spellcheck = false;
  invoer.style.cssText = "font-size:1.2rem;padding:12px;max-width:320px;width:100%;border:1px solid #cfd6e6;border-radius:10px;text-align:center;";
  var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje";
  knop.textContent = "Klaar"; knop.style.cssText = "padding:14px 24px;font-size:1.05rem;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(kop); vlak.appendChild(hint); vlak.appendChild(invoer); vlak.appendChild(knop); vlak.appendChild(melding);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function volgende() {
    hint.textContent = schud(WOORDEN[nr].split("")).join(" ");
    invoer.value = "";
    if (invoer.focus) { try { invoer.focus(); } catch (e) {} }
  }
  function antwoord() {
    if (klaar) return;
    if (invoer.value.trim().toLowerCase() === WOORDEN[nr].toLowerCase()) { goed++; melding.textContent = "Goed!"; }
    else { melding.textContent = "Helaas, het is " + WOORDEN[nr] + "."; }
    nr++; Speelhal.bezig(goed);
    if (nr >= WOORDEN.length) { einde(); return; }
    setTimeout(volgende, 700);
  }
  function einde() { klaar = true; Speelhal.klaar({ score: goed, tijdMs: Date.now() - begin, zetten: nr, gewonnen: goed >= Math.ceil(WOORDEN.length / 2), detail: goed + " van " + WOORDEN.length + " goed" }); }
  function nieuw() { nr = 0; goed = 0; klaar = false; begin = Date.now(); Speelhal.bezig(0); melding.textContent = ""; volgende(); }
  knop.addEventListener("click", antwoord);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") antwoord(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();