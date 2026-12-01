// Logische raadsels met een verrassend antwoord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RONDES = 6;
  var ronde = 0, score = 0, afgelopen = false;

  var vraagVak = document.createElement("p");
  vraagVak.style.cssText = "max-width:640px;text-align:center;font-size:1.05rem;line-height:1.45;margin:0;";
  vlak.appendChild(vraagVak);

  var regel = document.createElement("p");
  regel.className = "klad";
  vlak.appendChild(regel);

  var optiesVak = document.createElement("div");
  optiesVak.className = "grid";
  optiesVak.style.gridTemplateColumns = "repeat(2, 230px)";
  optiesVak.style.gap = "8px";
  optiesVak.style.justifyContent = "center";
  vlak.appendChild(optiesVak);

  function schud(l) {
    for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = l[i]; l[i] = l[j]; l[j] = t; }
    return l;
  }

  function maak() {     var BANK = [
      { vraag: "Een boer heeft 15 schapen. Alle behalve 8 gaan dood. Hoeveel schapen heeft hij nog?", opties: ["8", "7", "15", "0"], antwoord: "8" },
      { vraag: "Hoeveel maanden van het jaar hebben 28 dagen?", opties: ["1", "2", "alle 12", "geen"], antwoord: "alle 12" },
      { vraag: "Je doet mee aan een race en haalt de tweede in. Welke plek heb je dan?", opties: ["eerste", "tweede", "derde", "laatste"], antwoord: "tweede" },
      { vraag: "Wat is zwaarder: een kilo veren of een kilo lood?", opties: ["veren", "lood", "even zwaar", "weet niet"], antwoord: "even zwaar" },
      { vraag: "Je krijgt 3 pillen en neemt elke 2 uur een. Hoe lang doe je met de pillen?", opties: ["2 uur", "4 uur", "6 uur", "3 uur"], antwoord: "4 uur" },
      { vraag: "Hoeveel keer kun je 1 van 25 aftrekken?", opties: ["25", "1", "24", "oneindig"], antwoord: "1" },
      { vraag: "Een mand heeft 6 appels. Je pakt er 4 uit. Hoeveel appels heb je nu?", opties: ["2", "4", "6", "10"], antwoord: "4" },
      { vraag: "Wat wordt natter naarmate het meer droogt?", opties: ["een spons", "een handdoek", "een schaduw", "een steen"], antwoord: "een handdoek" }
    ];
    return BANK[Math.floor(Math.random() * BANK.length)]; }

  function nieuw() { ronde = 0; score = 0; afgelopen = false; Speelhal.bezig(0); volgende(); }

  function volgende() {
    if (ronde >= RONDES) {
      afgelopen = true;
      Speelhal.klaar({ score: score, tijdMs: null, gewonnen: true, detail: score + " van " + (RONDES * 10) + " punten" });
      vraagVak.textContent = "Klaar: " + score + " punten.";
      regel.textContent = "";
      optiesVak.innerHTML = "";
      return;
    }
    var v = maak();
    vraagVak.textContent = v.vraag;
    regel.textContent = "Vraag " + (ronde + 1) + " van " + RONDES + ".";
    optiesVak.innerHTML = "";
    v.opties.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje klein";
      b.textContent = String(o);
      b.addEventListener("click", function () { kies(o, v.antwoord); });
      optiesVak.appendChild(b);
    });
  }

  function kies(o, goed) {
    if (afgelopen) return;
    if (String(o) === String(goed)) { score += 10; Speelhal.bezig(score); }
    ronde += 1;
    volgende();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
