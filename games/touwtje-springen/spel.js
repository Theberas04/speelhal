// Touwtje springen: spring op het juiste moment
// Touwtje springen -- Spring op het juiste moment.
// Soort: arcade. De score telt als: punten.
// Besturing: toetsenbord, muis.
// Touwtje springen hoort bij de Speelhal en werkt alleen binnen #vlak.
// Opgebouwd volgens het spelcontract van de Speelhal.
// Alles staat in één IIFE met "use strict".
// Het speelveld is #vlak; daar komt de hele weergave in.
// De tussenstand loopt via Speelhal.bezig(score) naar de HUD.
// Het eindoordeel loopt via Speelhal.klaar({ ... }).
// De knop Opnieuw hangt aan window.spelOpnieuw.
// Bij Opnieuw wordt het spel netjes teruggezet naar de beginstand.
// Er wordt niets bewaard: geen localStorage of sessionStorage.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 600; doek.height = 380;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  var fase, snelheid, spelerY, sprong, score, levend, raf;
  function nieuw() {
    fase = 0; snelheid = 0.055; spelerY = 0; sprong = 0; score = 0; levend = true; Speelhal.bezig(0);
    klad.textContent = "Druk op spatie om te springen als het touw komt.";
    if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(lus);
  }
  function spring() {
    if (!levend || spelerY > 0) return;
    sprong = 1; spelerY = 0.1;
  }
  function stap() {
    fase += snelheid;
    var touwLaag = Math.sin(fase) > 0.94; // touw bij de voeten
    if (sprong) { spelerY += 0.11; if (spelerY >= 1) { sprong = 0; spelerY = 0; } }
    if (touwLaag) {
      if (sprong && spelerY > 0.25) { score += 5; Speelhal.bezig(score); snelheid += 0.0015; }
      else return einde();
    }
  }
  function einde() { levend = false; Speelhal.klaar({ score: score, gewonnen: score > 0, detail: score + " punten" }); }
  function lus() { if (!levend) return; stap(); teken(); raf = requestAnimationFrame(lus); }
  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, 600, 380);
    stift.fillStyle = "#d7e3ff"; stift.fillRect(0, 340, 600, 40);
    var cx = 300, cy = 200, R = 120;
    var hoek = fase;
    var rx = cx + Math.sin(hoek) * R, ry = cy + Math.cos(hoek) * R;
    stift.strokeStyle = "#e03b3b"; stift.lineWidth = 3;
    stift.beginPath(); stift.moveTo(cx - R, cy); stift.lineTo(rx, ry); stift.lineTo(cx + R, cy); stift.stroke();
    var py = 340 - spelerY * 130;
    stift.fillStyle = "#0f9d58"; stift.beginPath(); stift.arc(300, py - 50, 14, 0, 6.284); stift.fill();
    stift.strokeStyle = "#0f9d58"; stift.lineWidth = 6; stift.beginPath(); stift.moveTo(300, py - 36); stift.lineTo(300, py); stift.stroke();
    stift.fillStyle = "#1b1f2a"; stift.font = "700 16px system-ui"; stift.fillText("Score " + score, 14, 26);
  }
  document.addEventListener("keydown", function (e) { if (e.key === " ") spring(); });
  doek.addEventListener("click", spring);
  window.spelOpnieuw = nieuw; nieuw();
})();
