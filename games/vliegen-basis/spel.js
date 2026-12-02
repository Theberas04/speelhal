// Vliegen: vlieg door de ringen
// Vliegen -- Door de ringen vliegen.
// Soort: arcade. De score telt als: tijd.
// Besturing: pijltjes.
// Vliegen hoort bij de Speelhal en werkt alleen binnen #vlak.
// Opgebouwd volgens het spelcontract van de Speelhal.
// Alles staat in één IIFE met "use strict".
// Het speelveld is #vlak; daar komt de hele weergave in.
// De tussenstand loopt via Speelhal.bezig(score) naar de HUD.
// Het eindoordeel loopt via Speelhal.klaar({ ... }).
// De knop Opnieuw hangt aan window.spelOpnieuw.
// Bij Opnieuw wordt het spel netjes teruggezet naar de beginstand.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 600; doek.height = 380;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  var vlieg, ringen, startTijd, gepasseerd, levend, raf;
  function nieuw() {
    vlieg = { y: 190 }; ringen = []; startTijd = performance.now(); gepasseerd = 0; levend = true; Speelhal.bezig(0);
    klad.textContent = "Stuur met boven en onder door de ringen.";
    for (var i = 0; i < 8; i++) ringen.push({ x: 640 + i * 220, y: 80 + Math.random() * 220, geraakt: false });
    if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(lus);
  }
  function stap() {
    ringen.forEach(function (r) { r.x -= 3.4; });
    ringen.forEach(function (r) {
      if (!r.geraakt && Math.abs(r.x - 90) < 12 && Math.abs(r.y - vlieg.y) < 34) { r.geraakt = true; gepasseerd++; Speelhal.bezig(gepasseerd * 10); }
    });
    if (gepasseerd >= 8) return einde();
  }
  function einde() {
    levend = false;
    var ms = Math.round(performance.now() - startTijd);
    Speelhal.klaar({ score: Math.floor(ms / 1000), tijdMs: ms, gewonnen: true, detail: gepasseerd + " ringen in " + (ms / 1000).toFixed(1) + " s" });
  }
  function lus() { if (!levend) return; stap(); teken(); raf = requestAnimationFrame(lus); }
  function teken() {
    stift.fillStyle = "#bfe0ff"; stift.fillRect(0, 0, 600, 380);
    stift.fillStyle = "#fff"; for (var i = 0; i < 4; i++) { stift.beginPath(); stift.arc(80 + i * 150, 60 + (i % 2) * 30, 22, 0, 6.284); stift.fill(); }
    ringen.forEach(function (r) {
      if (r.x < -40 || r.x > 640) return;
      stift.strokeStyle = r.geraakt ? "#0f9d58" : "#e0632b"; stift.lineWidth = 6;
      stift.beginPath(); stift.arc(r.x, r.y, 34, 0, 6.284); stift.stroke();
    });
    stift.fillStyle = "#2563eb";
    stift.beginPath(); stift.moveTo(110, vlieg.y); stift.lineTo(74, vlieg.y - 14); stift.lineTo(74, vlieg.y + 14); stift.closePath(); stift.fill();
    stift.fillStyle = "#1b1f2a"; stift.font = "700 16px system-ui"; stift.fillText("Ringen " + gepasseerd + " / 8", 14, 26);
  }
  document.addEventListener("keydown", function (e) {
    if (!levend) return;
    if (e.key === "ArrowUp" || e.key.toLowerCase() === "w") vlieg.y = Math.max(30, vlieg.y - 22);
    if (e.key === "ArrowDown" || e.key.toLowerCase() === "s") vlieg.y = Math.min(350, vlieg.y + 22);
  });
  window.spelOpnieuw = nieuw; nieuw();
})();
