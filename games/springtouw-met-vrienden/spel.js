// Springtouw met vrienden: spring samen
// Springtouw met vrienden -- Sprong na sprong.
// Soort: arcade. De score telt als: punten.
// Besturing: toetsenbord, muis.
// Springtouw met vrienden hoort bij de Speelhal en werkt alleen binnen #vlak.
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
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 600; doek.height = 380;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  var fase, tempo, spelers, sprong, score, combinatie, levend, raf;
  function nieuw() {
    fase = 0; tempo = 0.06; spelers = [0, 0]; sprong = 0; score = 0; combinatie = 0; levend = true; Speelhal.bezig(0);
    klad.textContent = "Druk op spatie om samen te springen als het touw komt.";
    if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(lus);
  }
  function spring() { if (!levend || sprong) return; sprong = 1; }
  function stap() {
    fase += tempo;
    if (sprong) { sprong += 0.09; if (sprong >= 1.9) sprong = 0; }
    if (Math.sin(fase) > 0.93) {
      if (sprong > 0.3 && sprong < 1.6) { combinatie++; score += 5 + Math.min(combinatie, 10); Speelhal.bezig(score); tempo += 0.0008; }
      else { combinatie = 0; }
    }
  }
  function einde() { levend = false; Speelhal.klaar({ score: score, gewonnen: score > 0, detail: score + " punten" }); }
  function lus() { if (!levend) return; stap(); teken(); raf = requestAnimationFrame(lus); }
  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, 600, 380);
    stift.fillStyle = "#d7e3ff"; stift.fillRect(0, 330, 600, 50);
    var cx = 300, R = 110, hoek = fase;
    var rx = cx + Math.sin(hoek) * R, ry = 190 + Math.cos(hoek) * R;
    stift.strokeStyle = "#e0a800"; stift.lineWidth = 3;
    stift.beginPath(); stift.moveTo(cx - R, 190); stift.lineTo(rx, ry); stift.lineTo(cx + R, 190); stift.stroke();
    var py = 330 - Math.max(0, Math.sin(sprong * Math.PI)) * 110;
    [270, 330].forEach(function (px) {
      stift.fillStyle = "#0f9d58"; stift.beginPath(); stift.arc(px, py - 46, 12, 0, 6.284); stift.fill();
      stift.strokeStyle = "#0f9d58"; stift.lineWidth = 5; stift.beginPath(); stift.moveTo(px, py - 34); stift.lineTo(px, py); stift.stroke();
    });
    stift.fillStyle = "#1b1f2a"; stift.font = "700 16px system-ui"; stift.fillText("Score " + score + "   reeks " + combinatie, 14, 26);
  }
  document.addEventListener("keydown", function (e) { if (e.key === " ") spring(); });
  doek.addEventListener("click", spring);
  window.spelOpnieuw = nieuw; nieuw();
})();
