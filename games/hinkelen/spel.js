// Hinkelen: spring in het juiste vak
// Hinkelen -- Blijf in het vak.
// Soort: arcade. De score telt als: punten.
// Besturing: toetsenbord, muis.
// Hinkelen hoort bij de Speelhal en werkt alleen binnen #vlak.
// Opgebouwd volgens het spelcontract van de Speelhal.
// Alles staat in één IIFE met "use strict".
// Het speelveld is #vlak; daar komt de hele weergave in.
// De tussenstand loopt via Speelhal.bezig(score) naar de HUD.
// Het eindoordeel loopt via Speelhal.klaar({ ... }).
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 600; doek.height = 380;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  var VAKKEN = 8, doelIdx, cursor, richting, snelheid, score, missers, levend, raf;
  function nieuw() {
    doelIdx = 0; cursor = 0; richting = 1; snelheid = 3; score = 0; missers = 0; levend = true; Speelhal.bezig(0);
    klad.textContent = "Spring met spatie als de wijzer op het juiste vak staat.";
    if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(lus);
  }
  function spring() {
    if (!levend) return;
    if (cursor >= doelIdx && cursor < doelIdx + 1) {
      score += 10; doelIdx++; Speelhal.bezig(score); snelheid += 0.25;
      if (doelIdx >= VAKKEN) return einde(true);
    } else {
      missers++;
      if (missers >= 3) return einde(false);
    }
  }
  function einde(gewonnen) { levend = false; Speelhal.klaar({ score: score, gewonnen: gewonnen, detail: doelIdx + " van " + VAKKEN + " vakken" }); }
  function stap() {
    cursor += richting * snelheid / 40;
    if (cursor > VAKKEN - 1) { cursor = VAKKEN - 1; richting = -1; }
    if (cursor < 0) { cursor = 0; richting = 1; }
  }
  function lus() { if (!levend) return; stap(); teken(); raf = requestAnimationFrame(lus); }
  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, 600, 380);
    var w = 600 / VAKKEN;
    for (var i = 0; i < VAKKEN; i++) {
      stift.fillStyle = i === doelIdx ? "#c9f0d6" : "#e8efff";
      stift.fillRect(i * w + 4, 150, w - 8, 120);
      stift.strokeStyle = "#9db4e6"; stift.lineWidth = 2; stift.strokeRect(i * w + 4, 150, w - 8, 120);
      stift.fillStyle = "#1b1f2a"; stift.font = "700 22px system-ui"; stift.fillText(String(i + 1), i * w + w / 2 - 8, 220);
    }
    var cx = cursor * w + w / 2;
    stift.fillStyle = "#e03b3b"; stift.beginPath();
    stift.moveTo(cx, 120); stift.lineTo(cx - 12, 100); stift.lineTo(cx + 12, 100); stift.closePath(); stift.fill();
    stift.fillStyle = "#1b1f2a"; stift.font = "700 16px system-ui"; stift.fillText("Score " + score + "   missers " + missers, 14, 26);
  }
  document.addEventListener("keydown", function (e) { if (e.key === " ") spring(); });
  doek.addEventListener("click", spring);
  window.spelOpnieuw = nieuw; nieuw();
})();
