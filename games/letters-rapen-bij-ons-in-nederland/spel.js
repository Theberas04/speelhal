// Letters rapen: bij ons in Nederland. Verzamel letters en maak woorden.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var LETTERS = ["M", "O", "L", "E", "N", "K", "L", "O", "M", "P", "F", "I", "E", "T", "S", "T", "U", "L", "P", "K", "A", "A", "S", "G", "R", "A", "C", "H", "T", "D", "I", "J", "K"];
  var DOEL = ["DIJK", "DUIN", "FIETS", "FIETSPAD", "GEMAAL", "GRACHT", "HARING", "HEIDE", "KAAS", "KANAAL", "KERK", "KLAPROOS", "KLOMP", "KOE", "KROKET", "MARKT", "MEER", "MOLEN", "MOLENAAR", "PLEIN", "POLDER", "SCHAAP", "SLUIS", "STRAND", "TOREN", "TRAM", "TREIN", "TULP"];
  var gekozen = [], gevonden = [], klaar = false, begin = 0;
  var kop = document.createElement("p"); kop.className = "klad"; vlak.appendChild(kop);
  var bouw = document.createElement("p");
  bouw.style.cssText = "font:700 1.7rem system-ui;letter-spacing:.2rem;text-transform:uppercase;min-height:2.2rem;text-align:center";
  vlak.appendChild(bouw);
  var tegelvak = document.createElement("div");
  tegelvak.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:520px";
  vlak.appendChild(tegelvak);
  var knoppen = document.createElement("div"); knoppen.style.cssText = "display:flex;gap:8px;margin-top:8px";
  vlak.appendChild(knoppen);
  var maakKnop = document.createElement("button"); maakKnop.type = "button"; maakKnop.className = "knopje klein";
  maakKnop.textContent = "Maak woord"; knoppen.appendChild(maakKnop);
  var wisKnop = document.createElement("button"); wisKnop.type = "button"; wisKnop.className = "knopje klein";
  wisKnop.textContent = "Wissen"; knoppen.appendChild(wisKnop);
  var melding = document.createElement("p"); melding.className = "klad"; melding.style.minHeight = "1.2em";
  vlak.appendChild(melding);
  var lijstEl = document.createElement("p"); lijstEl.style.cssText = "text-align:center;color:#6b7280;max-width:560px;margin-top:8px";
  vlak.appendChild(lijstEl);

  function nieuw() {
    gekozen = []; gevonden = []; klaar = false; begin = Date.now(); melding.textContent = "";
    Speelhal.bezig(0); teken();
  }
  function teken() {
    kop.textContent = "Maak woorden van de letters. Nog te vinden: " + (DOEL.length - gevonden.length) + " van " + DOEL.length + ".";
    bouw.textContent = gekozen.map(function (i) { return LETTERS[i]; }).join("") || "...";
    tegelvak.innerHTML = "";
    LETTERS.forEach(function (l, i) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein";
      var gebruikt = gekozen.indexOf(i) >= 0;
      b.style.cssText = "width:42px;height:42px;padding:0;font-size:1.1rem;font-weight:700;text-transform:uppercase;" + (gebruikt ? "opacity:.35;" : "");
      b.textContent = l;
      b.disabled = gebruikt;
      b.addEventListener("click", function () { if (!klaar && gekozen.indexOf(i) < 0) { gekozen.push(i); teken(); } });
      tegelvak.appendChild(b);
    });
    lijstEl.textContent = gevonden.length ? "Gevonden: " + gevonden.join(", ") : "Gevonden: nog niets";
  }
  function maak() {
    if (klaar) return;
    var w = gekozen.map(function (i) { return LETTERS[i]; }).join("").toLowerCase();
    if (Doel(w)) {
      if (gevonden.indexOf(w) < 0) {
        gevonden.push(w);
        Speelhal.bezig(gevonden.length * 10);
        melding.textContent = "Mooi, \u201c" + w + "\u201d!";
        melding.style.color = "#0f9d58";
        gekozen = []; teken();
        if (gevonden.length >= DOEL.length) einde();
        return;
      }
      melding.textContent = "Die had je al."; melding.style.color = "#6b7280";
    } else {
      melding.textContent = "Geen woord uit dit thema."; melding.style.color = "#c0272d";
    }
    gekozen = []; teken();
  }
  function Doel(w) { return DOEL.indexOf(w) >= 0; }
  function einde() {
    klaar = true;
    Speelhal.klaar({ score: DOEL.length * 10, tijdMs: Date.now() - begin, zetten: DOEL.length, gewonnen: true, detail: DOEL.length + " woorden gemaakt" });
  }
  maakKnop.addEventListener("click", maak);
  wisKnop.addEventListener("click", function () { if (klaar) return; gekozen.pop(); teken(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
