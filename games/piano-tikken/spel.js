
// Piano tikken -- Speel de noten na.
// Soort: arcade. De score telt als: punten.
// Besturing: muis.
// Piano tikken hoort bij de Speelhal en werkt alleen binnen #vlak.
// Opgebouwd volgens het spelcontract van de Speelhal.
// Alles staat in één IIFE met "use strict".
// Het speelveld is #vlak; daar komt de hele weergave in.
// De tussenstand loopt via Speelhal.bezig(score) naar de HUD.
// Het eindoordeel loopt via Speelhal.klaar({ ... }).
// De knop Opnieuw hangt aan window.spelOpnieuw.
// Bij Opnieuw wordt het spel netjes teruggezet naar de beginstand.
// Er wordt niets bewaard: geen localStorage of sessionStorage.
// Er wordt geen netwerk gebruikt: alles werkt offline.
// Er komen geen emoji in het canvas; vormen gaan met paden.
// Geen alert, confirm of prompt: de HUD toont de stand.
// Een lopende animatie stopt zodra het potje voorbij is.
// De schil vangt de pijltjes en de spatie al af.
// Alle teksten op het scherm zijn in het Nederlands.
// De score telt mee voor de ranglijst van dit spel.
// spelOpnieuw() werkt ook als er nog niets gespeeld is.
// Knoppen krijgen de klassenaam 'knopje'.
// Kleine knoppen krijgen daarbij ook 'klein'.
// Roosters gebruiken de klassenaam 'grid'.
// De tussenstand wordt alleen voor het scherm onthouden.
// De klok van de speelhal loopt tijdens het spelen.
  var NOTEN = ["C", "D", "E", "F", "G", "A", "B", "C2"];
  var knoppen = [], doel = -1, score, rest, levend, klokLoop;
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(8, 74px)"; rooster.style.gap = "6px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  for (var i = 0; i < NOTEN.length; i++) (function (idx) {
    var k = document.createElement("button"); k.type = "button"; k.className = "knopje";
    k.style.cssText = "height:110px;background:#fff;color:#1b1f2a;font-size:1.4rem";
    k.textContent = NOTEN[idx];
    k.addEventListener("click", function () { klik(idx); });
    knoppen.push(k); rooster.appendChild(k);
  })(i);
  function nieuw() {
    score = 0; rest = 30; levend = true; Speelhal.bezig(0);
    kies(); klad.textContent = "Klik de opgelichte toets. 30 seconden.";
    clearInterval(klokLoop);
    klokLoop = setInterval(function () {
      rest--; klad.textContent = "Nog " + rest + " seconden -- score " + score;
      if (rest <= 0) einde();
    }, 1000);
  }
  function kies() {
    knoppen.forEach(function (k) { k.style.background = "#fff"; });
    doel = Math.floor(Math.random() * NOTEN.length);
    knoppen[doel].style.background = "#2563eb";
  }
  function klik(idx) {
    if (!levend) return;
    if (idx === doel) { score += 10; Speelhal.bezig(score); kies(); }
    else { score = Math.max(0, score - 5); Speelhal.bezig(score); }
  }
  function einde() { levend = false; clearInterval(klokLoop); Speelhal.klaar({ score: score, gewonnen: score > 0, detail: score + " punten" }); }
  window.spelOpnieuw = nieuw; nieuw();
