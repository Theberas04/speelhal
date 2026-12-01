// Rijden: ontwijk de auto's
// Rijden -- Rondjes zonder te botsen.
// Soort: arcade. De score telt als: tijd.
// Besturing: pijltjes.
// Rijden hoort bij de Speelhal en werkt alleen binnen #vlak.
// Opgebouwd volgens het spelcontract van de Speelhal.
// Alles staat in één IIFE met "use strict".
// Het speelveld is #vlak; daar komt de hele weergave in.
// De tussenstand loopt via Speelhal.bezig(score) naar de HUD.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 600; doek.height = 380;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  var baan, hindernissen, startTijd, afstand, botsingen, levend, raf, spawn;
  var BAANBREED = 200, LANES = [90, 210, 330];
  function nieuw() {
    baan = 1; hindernissen = []; startTijd = performance.now(); afstand = 0; botsingen = 0; spawn = 0; levend = true; Speelhal.bezig(0);
    klad.textContent = "Wissel met links en rechts van baan. Ontwijk de auto's.";
    if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(lus);
  }
  function stap() {
    afstand += 3;
    spawn++;
    if (spawn % 55 === 0) hindernissen.push({ lane: Math.floor(Math.random() * 3), y: -60 });
    hindernissen.forEach(function (h) { h.y += 5; });
    hindernissen = hindernissen.filter(function (h) {
      if (h.y > 380) return false;
      if (h.lane === baan && h.y > 250 && h.y < 340) { botsingen++; afstand -= 40; return false; }
      return true;
    });
    if (afstand > 9000) return einde();
  }
  function einde() {
    levend = false;
    var ms = Math.round(performance.now() - startTijd);
    Speelhal.klaar({ score: Math.floor(ms / 1000), tijdMs: ms, gewonnen: true, detail: "3 ronden, " + botsingen + " botsingen" });
  }
  function lus() { if (!levend) return; stap(); teken(); raf = requestAnimationFrame(lus); }
  function teken() {
    stift.fillStyle = "#7a8a99"; stift.fillRect(0, 0, 600, 380);
    stift.fillStyle = "#3b4552"; stift.fillRect(0, 0, 600, 60);
    stift.fillStyle = "#3b4552"; stift.fillRect(0, 320, 600, 60);
    for (var i = 1; i < 3; i++) { stift.strokeStyle = "#e8e8e8"; stift.lineWidth = 4; stift.setLineDash([20, 18]); stift.beginPath(); stift.moveTo(i * 200, 60); stift.lineTo(i * 200, 320); stift.stroke(); }
    stift.setLineDash([]);
    hindernissen.forEach(function (h) { stift.fillStyle = "#e03b3b"; stift.fillRect(LANES[h.lane] - 30, h.y, 60, 80); });
    stift.fillStyle = "#2563eb"; stift.fillRect(LANES[baan] - 30, 260, 60, 80);
    stift.fillStyle = "#1b1f2a"; stift.font = "700 16px system-ui"; stift.fillText("Afstand " + afstand + " m", 14, 40);
  }
  document.addEventListener("keydown", function (e) {
    if (!levend) return;
    if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") baan = Math.max(0, baan - 1);
    if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") baan = Math.min(2, baan + 1);
  });
  window.spelOpnieuw = nieuw; nieuw();
})();
