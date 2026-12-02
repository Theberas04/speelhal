// BMX cross: spring met de fiets over de gaten tussen de heuvels.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 720, H = 400, GROND = 320, FINISH = 6400;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Spatie of klik om te springen. Haal de finish.";
  vlak.appendChild(klad);

  var x, y, vy, opGrond, afstand, klaar, gaten;
  var SNELHEID = 3.4;

  function hoogte(wx) {
    return GROND - Math.sin(wx * 0.012) * 42 - Math.sin(wx * 0.03) * 16;
  }
  function inGat(wx) {
    for (var i = 0; i < gaten.length; i++) if (Math.abs(wx - gaten[i]) < 32) return true;
    return false;
  }

  function nieuw() {
    x = 120; y = hoogte(x); vy = 0; opGrond = true; afstand = 0; klaar = false;
    gaten = [];
    for (var g = 560; g < FINISH - 200; g += 440 + Math.random() * 320) gaten.push(g);
    Speelhal.bezig(0);
    lus();
  }

  function spring() {
    if (klaar || !opGrond) return;
    vy = -9.4; opGrond = false;
  }

  function teken() {
    stift.fillStyle = "#cfe8ff"; stift.fillRect(0, 0, B, H);
    // heuvels en gaten
    stift.fillStyle = "#5c7a34";
    for (var px = 0; px < B; px++) {
      var wx = x - 120 + px;
      if (inGat(wx)) continue;
      var hy = hoogte(wx);
      stift.fillRect(px, hy, 1.5, H - hy);
    }
    // fietser
    stift.strokeStyle = "#111827"; stift.lineWidth = 3;
    stift.beginPath(); stift.arc(x - 16, y - 10, 10, 0, Math.PI * 2); stift.stroke();
    stift.beginPath(); stift.arc(x + 16, y - 10, 10, 0, Math.PI * 2); stift.stroke();
    stift.beginPath(); stift.moveTo(x - 16, y - 10); stift.lineTo(x, y - 24); stift.lineTo(x + 16, y - 10); stift.stroke();
    stift.fillStyle = "#2563eb"; stift.fillRect(x - 3, y - 40, 6, 16);
    // finish
    var fx = FINISH - (x - 120) + 120;
    if (fx < B) { stift.fillStyle = "#111827"; stift.fillRect(fx, GROND - 120, 4, 120); stift.fillStyle = "#dc2626"; stift.fillRect(fx - 30, GROND - 120, 34, 20); }
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Afstand " + Math.round(afstand / 10) + " m", 16, 30);
  }

  function lus() {
    if (klaar) return;
    x += SNELHEID;
    var grond = hoogte(x);
    if (opGrond) {
      if (inGat(x)) { opGrond = false; vy = 0; }
      else y = grond;
    } else {
      vy += 0.52; y += vy;
      if (y >= grond && vy >= 0 && !inGat(x)) { y = grond; vy = 0; opGrond = true; }
    }
    if (y > H + 60) {
      klaar = true;
      Speelhal.klaar({ score: Math.round(afstand / 10), gewonnen: false, detail: "in een gat gevallen na " + Math.round(afstand / 10) + " m" });
      return;
    }
    if (x - 120 >= FINISH - 120) {
      klaar = true;
      Speelhal.klaar({ score: 100, gewonnen: true, detail: "finish gehaald" });
      return;
    }
    afstand = Math.max(afstand, x - 120);
    Speelhal.bezig(Math.round(afstand / 10));
    teken();
    requestAnimationFrame(lus);
  }

  doek.addEventListener("click", spring);
  document.addEventListener("keydown", function (e) { if (e.key === " ") spring(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
