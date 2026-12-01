// Blokken vangen: vang de blokken
// Blokken vangen -- Vang de blokken op tijd.
// Soort: arcade. De score telt als: punten.
// Besturing: muis, pijltjes.
// Blokken vangen hoort bij de Speelhal en werkt alleen binnen #vlak.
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
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 600; doek.height = 380;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  var schaal, blokken, levens, score, spawn, levend, raf;
  function nieuw() {
    schaal = 300; blokken = []; levens = 3; score = 0; spawn = 0; levend = true; Speelhal.bezig(0);
    klad.textContent = "Schuif de schaal met de muis of de pijltjes. Mis er niet meer dan drie.";
    if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(lus);
  }
  function stap() {
    spawn++;
    if (spawn % 48 === 0) blokken.push({ x: 30 + Math.random() * 540, y: -20 });
    blokken.forEach(function (b) { b.y += 3.4; });
    blokken = blokken.filter(function (b) {
      if (b.y > 335 && b.y < 365 && Math.abs(b.x - schaal) < 46) { score += 10; Speelhal.bezig(score); return false; }
      if (b.y > 380) { levens--; if (levens <= 0) einde(); return false; }
      return true;
    });
  }
  function einde() { levend = false; Speelhal.klaar({ score: score, gewonnen: false, detail: score + " punten" }); }
  function lus() { if (!levend) return; stap(); teken(); raf = requestAnimationFrame(lus); }
  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, 600, 380);
    stift.fillStyle = "#2563eb"; stift.fillRect(schaal - 46, 350, 92, 16);
    blokken.forEach(function (b) { stift.fillStyle = "#7c3aed"; stift.fillRect(b.x - 16, b.y - 16, 32, 32); });
    stift.fillStyle = "#1b1f2a"; stift.font = "700 16px system-ui"; stift.fillText("Score " + score + "   levens " + levens, 14, 26);
  }
  doek.addEventListener("mousemove", function (e) { var r = doek.getBoundingClientRect(); schaal = Math.max(46, Math.min(554, (e.clientX - r.left) * 600 / r.width)); });
  document.addEventListener("keydown", function (e) {
    if (!levend) return;
    if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") schaal = Math.max(46, schaal - 30);
    if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") schaal = Math.min(554, schaal + 30);
  });
  window.spelOpnieuw = nieuw; nieuw();
})();
