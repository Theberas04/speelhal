// Vliegtuigjes vouwen: gooi het vliegtuigje zo ver mogelijk
// Vliegtuigjes vouwen -- Gooi zo ver mogelijk.
// Soort: arcade. De score telt als: punten.
// Besturing: muis, vegen.
// Vliegtuigjes vouwen hoort bij de Speelhal en werkt alleen binnen #vlak.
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

  var vliegtuigje, hoek, kracht, richting = null, slepen = false, worpen, score, beste, levend, raf;
  var start = { x: 80, y: 330 };
  function nieuw() {
    vliegtuigje = null; slepen = false; richting = null; worpen = 3; score = 0; beste = 0; levend = true; Speelhal.bezig(0);
    klad.textContent = "Sleep en laat los om te gooien. " + worpen + " vliegtuigjes.";
    if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(lus);
  }
  function punt(e) { var r = doek.getBoundingClientRect(); return { x: (e.clientX - r.left) * 600 / r.width, y: (e.clientY - r.top) * 380 / r.height }; }
  doek.style.cursor = "crosshair";
  doek.addEventListener("mousedown", function (e) { if (worpen > 0 && !vliegtuigje) { slepen = true; richting = punt(e); } });
  doek.addEventListener("mousemove", function (e) { if (slepen) richting = punt(e); });
  doek.addEventListener("mouseup", function () {
    if (!slepen) return; slepen = false; if (!richting) return;
    var dx = richting.x - start.x, dy = richting.y - start.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
    var k = Math.min(d, 300) * 0.05;
    vliegtuigje = { x: start.x, y: start.y, vx: dx / d * k * 6, vy: dy / d * k * 6 - 1 };
    worpen--;
  });
  function stap() {
    if (!vliegtuigje) return;
    vliegtuigje.vy += 0.14; vliegtuigje.x += vliegtuigje.vx; vliegtuigje.y += vliegtuigje.vy;
    if (vliegtuigje.y >= 360 || vliegtuigje.x > 600) {
      var afstand = Math.min(600, Math.max(0, vliegtuigje.x)) - start.x;
      if (afstand > beste) { beste = Math.round(afstand); score = beste; Speelhal.bezig(score); }
      vliegtuigje = null;
      if (worpen <= 0) return einde();
      klad.textContent = "Afstand " + Math.round(afstand) + " m. Nog " + worpen + " worpen.";
    }
  }
  function einde() { levend = false; Speelhal.klaar({ score: beste, gewonnen: beste > 300, detail: "verste worp " + beste + " m" }); }
  function lus() { if (!levend) return; stap(); teken(); raf = requestAnimationFrame(lus); }
  function teken() {
    stift.fillStyle = "#dff0ff"; stift.fillRect(0, 0, 600, 380);
    stift.fillStyle = "#bfe0ff"; stift.fillRect(0, 350, 600, 30);
    for (var i = 1; i < 6; i++) { stift.strokeStyle = "#a9c1db"; stift.beginPath(); stift.moveTo(i * 100, 340); stift.lineTo(i * 100, 352); stift.stroke(); stift.fillStyle = "#6b7280"; stift.font = "11px system-ui"; stift.fillText(i * 100 + "m", i * 100 - 8, 372); }
    stift.fillStyle = "#2563eb"; stift.beginPath(); stift.arc(start.x, start.y, 10, 0, 6.284); stift.fill();
    if (slepen && richting) { stift.strokeStyle = "#0f9d58"; stift.lineWidth = 3; stift.beginPath(); stift.moveTo(start.x, start.y); stift.lineTo(richting.x, richting.y); stift.stroke(); }
    if (vliegtuigje) { stift.fillStyle = "#e0632b"; stift.beginPath(); stift.moveTo(vliegtuigje.x + 14, vliegtuigje.y); stift.lineTo(vliegtuigje.x - 12, vliegtuigje.y - 8); stift.lineTo(vliegtuigje.x - 12, vliegtuigje.y + 8); stift.closePath(); stift.fill(); }
    stift.fillStyle = "#1b1f2a"; stift.font = "700 16px system-ui"; stift.fillText("Verste " + beste + " m   worpen " + worpen, 14, 26);
  }
  window.spelOpnieuw = nieuw; nieuw();
})();
