// Balanceren op een bal: blijf in evenwicht
// Balanceren op een bal -- Blijf zo lang mogelijk staan.
// Soort: arcade. De score telt als: tijd.
// Besturing: pijltjes.
// Balanceren op een bal hoort bij de Speelhal en werkt alleen binnen #vlak.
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

  var hoek, drift, score, startTijd, levend, raf, LIMIET = 0.55;
  function nieuw() {
    hoek = 0; drift = 0; score = 0; startTijd = performance.now(); levend = true; Speelhal.bezig(0);
    klad.textContent = "Houd de balk recht met de pijltjes links en rechts.";
    if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(lus);
  }
  function stap() {
    drift = drift * 0.9 + (Math.random() - 0.5) * 0.012;
    hoek += drift;
    if (Math.abs(hoek) > LIMIET) return einde();
    score = Math.floor((performance.now() - startTijd) / 1000);
    if (score > 0) Speelhal.bezig(score);
  }
  function einde() {
    levend = false;
    Speelhal.klaar({ score: score, tijdMs: Math.round(performance.now() - startTijd), gewonnen: false, detail: score + " seconden" });
  }
  function lus() { if (!levend) return; stap(); teken(); raf = requestAnimationFrame(lus); }
  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, 600, 380);
    var cx = 300, cy = 330, L = 120;
    stift.fillStyle = "#2563eb"; stift.beginPath(); stift.arc(cx, cy, 46, 0, 6.284); stift.fill();
    var x2 = cx + Math.sin(hoek) * L, y2 = cy - Math.cos(hoek) * L;
    stift.strokeStyle = "#7c3aed"; stift.lineWidth = 8; stift.beginPath(); stift.moveTo(cx, cy - 40); stift.lineTo(x2, y2 - 40); stift.stroke();
    stift.fillStyle = "#e0632b"; stift.beginPath(); stift.arc(x2, y2 - 40, 16, 0, 6.284); stift.fill();
    stift.strokeStyle = "#bbb"; stift.lineWidth = 1; stift.beginPath(); stift.moveTo(300, 0); stift.lineTo(300, 380); stift.stroke();
    stift.fillStyle = "#1b1f2a"; stift.font = "700 18px system-ui"; stift.fillText(score + " s", 14, 30);
  }
  document.addEventListener("keydown", function (e) {
    if (!levend) return;
    if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") hoek -= 0.07;
    if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") hoek += 0.07;
  });
  window.spelOpnieuw = nieuw; nieuw();
})();
