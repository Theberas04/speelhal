// Toren bouwen: bouw de toren zo hoog mogelijk
// Toren bouwen -- Hoe hoog kom je?
// Soort: arcade. De score telt als: punten.
// Besturing: muis, toetsenbord.
// Toren bouwen hoort bij de Speelhal en werkt alleen binnen #vlak.
// Opgebouwd volgens het spelcontract van de Speelhal.
// Alles staat in één IIFE met "use strict".
// Het speelveld is #vlak; daar komt de hele weergave in.
// De tussenstand loopt via Speelhal.bezig(score) naar de HUD.
// Het eindoordeel loopt via Speelhal.klaar({ ... }).
// De knop Opnieuw hangt aan window.spelOpnieuw.
// Bij Opnieuw wordt het spel netjes teruggezet naar de beginstand.
// Er wordt niets bewaard: geen localStorage of sessionStorage.
// Er wordt geen netwerk gebruikt: alles werkt offline.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 600; doek.height = 380;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  var blokken, hoek, richting, speed, score, levend, raf;
  var MAST = { x: 300, y: 360 };
  function nieuw() {
    blokken = []; hoek = -0.9; richting = 1; speed = 0.035; score = 0; levend = true; Speelhal.bezig(0);
    klad.textContent = "Klik of druk op spatie om het blok te laten vallen.";
    if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(lus);
  }
  function los() {
    if (!levend) return;
    var bx = MAST.x + Math.sin(hoek) * 200;
    var doel = blokken.length === 0 ? MAST.x : blokken[blokken.length - 1].x;
    var afwijking = Math.abs(bx - doel);
    if (blokken.length > 0 && afwijking > 70) return einde();
    blokken.push({ x: (bx + doel) / 2 });
    score += Math.max(1, 12 - Math.round(afwijking / 6)); Speelhal.bezig(score);
    speed += 0.004;
    if (blokken.length >= 12) return einde();
  }
  function einde() { levend = false; Speelhal.klaar({ score: score, gewonnen: blokken.length >= 12, detail: blokken.length + " blokken" }); }
  function stap() {
    hoek += richting * speed;
    if (hoek > 0.9) { hoek = 0.9; richting = -1; }
    if (hoek < -0.9) { hoek = -0.9; richting = 1; }
  }
  function lus() { if (!levend) return; stap(); teken(); raf = requestAnimationFrame(lus); }
  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, 600, 380);
    stift.strokeStyle = "#b8c1d6"; stift.lineWidth = 3; stift.beginPath(); stift.moveTo(MAST.x, MAST.y); stift.lineTo(MAST.x + Math.sin(hoek) * 200, MAST.y - Math.cos(hoek) * 26); stift.stroke();
    var bx = MAST.x + Math.sin(hoek) * 200, by = MAST.y - Math.cos(hoek) * 26;
    stift.fillStyle = "#0f9d58"; stift.fillRect(bx - 22, by - 12, 44, 22);
    blokken.forEach(function (b, i) { stift.fillStyle = i % 2 ? "#2563eb" : "#7c3aed"; stift.fillRect(b.x - 22, MAST.y - 22 - i * 22, 44, 20); });
    stift.fillStyle = "#1b1f2a"; stift.font = "700 16px system-ui"; stift.fillText("Score " + score, 14, 26);
  }
  doek.addEventListener("click", los);
  document.addEventListener("keydown", function (e) { if (e.key === " ") los(); });
  window.spelOpnieuw = nieuw; nieuw();
})();
