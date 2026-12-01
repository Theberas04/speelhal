// Bal hooghouden: raak de bal om hem hoog te houden
// Bal hooghouden -- Hoe vaak raak je de bal?
// Soort: arcade. De score telt als: punten.
// Besturing: muis, toetsenbord.
// Bal hooghouden hoort bij de Speelhal en werkt alleen binnen #vlak.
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
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 600; doek.height = 380;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  var bal, score, levend, raf;
  function nieuw() {
    bal = { x: 300, y: 340, vy: -8.5, vx: 2 }; score = 0; levend = true; Speelhal.bezig(0);
    klad.textContent = "Klik op de bal als hij bijna de grond raakt om hem hoog te houden.";
    if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(lus);
  }
  function mep() {
    if (!levend) return;
    if (bal.y > 300) { score++; Speelhal.bezig(score); bal.vy = -8.5 - Math.min(score * 0.05, 2); bal.vx = (Math.random() - 0.5) * 5; }
  }
  function stap() {
    bal.vy += 0.32; bal.y += bal.vy; bal.x += bal.vx;
    if (bal.x < 20 || bal.x > 580) bal.vx = -bal.vx;
    if (bal.y >= 360) return einde();
  }
  function einde() { levend = false; Speelhal.klaar({ score: score, gewonnen: score >= 10, detail: score + " keer geraakt" }); }
  function lus() { if (!levend) return; stap(); teken(); raf = requestAnimationFrame(lus); }
  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, 600, 380);
    stift.fillStyle = "#d7e3ff"; stift.fillRect(0, 360, 600, 20);
    stift.fillStyle = "#e0632b"; stift.beginPath(); stift.arc(bal.x, bal.y, 16, 0, 6.284); stift.fill();
    stift.fillStyle = "#1b1f2a"; stift.font = "700 16px system-ui"; stift.fillText("Score " + score, 14, 26);
  }
  doek.addEventListener("click", mep);
  doek.addEventListener("mousedown", mep);
  document.addEventListener("keydown", function (e) { if (e.key === " ") mep(); });
  window.spelOpnieuw = nieuw; nieuw();
})();
