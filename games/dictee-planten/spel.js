// Dictee: planten. Lees de omschrijving en typ het woord goed over.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [["tulp", "voorjaarsbloem met een bol"], ["roos", "bloem met doorns"], ["narcis", "gele voorjaarsbloem"], ["lelie", "grote mooie bloem"], ["distel", "stekelige plant in de wei"], ["klimop", "plant die langs muren klimt"], ["lavendel", "paarse plant met een sterke geur"]];
  var nr = 0, goed = 0, klaar = false, begin = Date.now();
  var oms = document.createElement("p"); oms.style.cssText = "font-size:1.1rem;text-align:center;";
  var hint = document.createElement("p"); hint.style.cssText = "font-size:1.4rem;font-weight:700;letter-spacing:.5rem;text-align:center;color:#2563eb;";
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.autocapitalize = "none"; invoer.autocomplete = "off";
  invoer.style.cssText = "font-size:1.2rem;padding:12px;max-width:320px;width:100%;border:1px solid #cfd6e6;border-radius:10px;text-align:center;";
  var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje";
  knop.textContent = "Klaar"; knop.style.cssText = "aspect-ratio:auto;padding:14px 24px;font-size:1.05rem;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(oms); vlak.appendChild(hint); vlak.appendChild(invoer); vlak.appendChild(knop); vlak.appendChild(melding);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function volgende() {
    var w = WOORDEN[nr][0];
    oms.textContent = "Omschrijving: " + WOORDEN[nr][1];
    hint.textContent = schud(w.split("")).join(" ");
    invoer.value = "";
    invoer.focus();
  }
  function antwoord() {
    if (klaar) return;
    var juist = WOORDEN[nr][0];
    var gegeven = invoer.value.trim().toLowerCase();
    if (gegeven === juist) { goed++; melding.textContent = "Goed!"; } else { melding.textContent = "Helaas, het is " + juist + "."; }
    nr++; Speelhal.bezig(goed);
    if (nr >= WOORDEN.length) { einde(); return; }
    setTimeout(volgende, 700);
  }
  function einde() { klaar = true; Speelhal.klaar({ score: goed, tijdMs: Date.now() - begin, zetten: nr, gewonnen: goed >= 4, detail: goed + " van " + WOORDEN.length + " goed" }); }
  function nieuw() { nr = 0; goed = 0; klaar = false; begin = Date.now(); Speelhal.bezig(0); melding.textContent = ""; volgende(); }
  knop.addEventListener("click", antwoord);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") antwoord(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
