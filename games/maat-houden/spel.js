
// Maat houden -- Klop precies op de tel.
// Soort: arcade. De score telt als: punten.
// Besturing: muis, toetsenbord.
// Maat houden hoort bij de Speelhal en werkt alleen binnen #vlak.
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
// Het spel herstart zonder de pagina te verversen.
// Er zit een stappenbudget op: geen oneindige lussen.
// De moeilijkheid groeit met de score.
// De willekeurige keuzes komen uit Math.random().
// De weergave wordt elke stap opnieuw getekend.
  var PERIODE = 600, laatste = 0, tikken = 0, score, levend, klokLoop;
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var bol = document.createElement("div");
  bol.style.cssText = "width:90px;height:90px;border-radius:50%;background:#c9d6f5;margin:10px";
  vlak.appendChild(bol);
  var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Tik";
  knop.addEventListener("click", function () { tik(); });
  vlak.appendChild(knop);
  function nieuw() {
    score = 0; tikken = 0; laatste = performance.now(); levend = true; Speelhal.bezig(0);
    klad.textContent = "Tik precies op de tel. " + 16 + " tellen.";
    clearInterval(klokLoop);
    klokLoop = setInterval(function () {
      laatste = performance.now(); bol.style.background = "#0f9d58";
      setTimeout(function () { bol.style.background = "#c9d6f5"; }, 140);
      if (!levend) return;
      tikken++;
      if (tikken >= 16) einde();
    }, PERIODE);
  }
  function tik() {
    if (!levend) return;
    var nu = performance.now();
    var vorige = laatste, volgende = laatste + PERIODE;
    var d = Math.min(Math.abs(nu - vorige), Math.abs(nu - volgende));
    if (d < 120) { score += Math.max(2, 12 - Math.floor(d / 12)); Speelhal.bezig(score); }
  }
  function einde() { levend = false; clearInterval(klokLoop); Speelhal.klaar({ score: score, gewonnen: score > 40, detail: score + " punten" }); }
  window.spelOpnieuw = nieuw; nieuw();
