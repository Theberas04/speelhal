// Tikspel met achtervolgers: ontwijk de jagers
// Tikspel met achtervolgers -- Blijf uit handen van de achtervolgers.
// Soort: arcade. De score telt als: punten.
// Besturing: pijltjes.
// Tikspel met achtervolgers hoort bij de Speelhal en werkt alleen binnen #vlak.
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

  var speler, jagers, sterren, score, startTijd, levend, raf, spawn;
  function nieuw() {
    speler = { x: 90, y: 190 }; jagers = []; sterren = []; score = 0; spawn = 0;
    startTijd = performance.now(); levend = true; Speelhal.bezig(0);
    klad.textContent = "Beweeg met de pijltjes, pak sterren en blijf uit handen van de jagers.";
    for (var i = 0; i < 3; i++) jagers.push({ x: 500, y: 60 + i * 130 });
    if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(lus);
  }
  function stap() {
    spawn++;
    if (spawn % 70 === 0) sterren.push({ x: 40 + Math.random() * 520, y: 40 + Math.random() * 300 });
    sterren = sterren.filter(function (s) {
      if (Math.abs(s.x - speler.x) < 24 && Math.abs(s.y - speler.y) < 24) { score += 10; Speelhal.bezig(score); return false; }
      return true;
    });
    jagers.forEach(function (j) {
      var dx = speler.x - j.x, dy = speler.y - j.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
      j.x += dx / d * 1.7; j.y += dy / d * 1.7;
      if (d < 26) einde();
    });
    speler.x = Math.max(20, Math.min(580, speler.x)); speler.y = Math.max(24, Math.min(356, speler.y));
  }
  function einde() { if (!levend) return; levend = false; Speelhal.klaar({ score: score, tijdMs: Math.round(performance.now() - startTijd), gewonnen: score >= 50, detail: score + " punten" }); }
  function lus() { if (!levend) return; stap(); teken(); raf = requestAnimationFrame(lus); }
  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, 600, 380);
    sterren.forEach(function (s) { stift.fillStyle = "#e0a800"; stift.beginPath(); for (var i = 0; i < 5; i++) { var a = -Math.PI / 2 + i * 2.513; stift.lineTo(s.x + Math.cos(a) * 10, s.y + Math.sin(a) * 10); var b = a + 1.256; stift.lineTo(s.x + Math.cos(b) * 4, s.y + Math.sin(b) * 4); } stift.closePath(); stift.fill(); });
    jagers.forEach(function (j) { stift.fillStyle = "#e03b3b"; stift.beginPath(); stift.arc(j.x, j.y, 15, 0, 6.284); stift.fill(); });
    stift.fillStyle = "#2563eb"; stift.beginPath(); stift.arc(speler.x, speler.y, 12, 0, 6.284); stift.fill();
    stift.fillStyle = "#1b1f2a"; stift.font = "700 16px system-ui"; stift.fillText("Score " + score, 14, 26);
  }
  document.addEventListener("keydown", function (e) {
    if (!levend) return;
    var k = e.key.toLowerCase();
    if (e.key === "ArrowLeft" || k === "a") speler.x -= 22;
    if (e.key === "ArrowRight" || k === "d") speler.x += 22;
    if (e.key === "ArrowUp" || k === "w") speler.y -= 22;
    if (e.key === "ArrowDown" || k === "s") speler.y += 22;
  });
  window.spelOpnieuw = nieuw; nieuw();
})();
