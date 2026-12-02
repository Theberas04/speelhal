// Heuvelklimmer: rijd de heuvels op zonder om te vallen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 520, H = 360;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Rechts is gas, links is remmen. Rij de heuvels op zonder om te slaan.";
  vlak.appendChild(klad);

  var x, snelheid, brandstof, score, klaar, raf = 0, laatste = 0, gas, rem, vorigeHoek, kantel;

  function hoogte(vx) {
    return H - 110 - Math.sin(vx / 90) * 50 - Math.sin(vx / 33 + 1) * 18;
  }

  function nieuw() {
    x = 60; snelheid = 0; brandstof = 100; score = 0; klaar = false; laatste = 0;
    gas = false; rem = false; vorigeHoek = 0; kantel = 0;
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }

  function loop(ts) {
    if (klaar) return;
    if (!laatste) laatste = ts;
    var dt = Math.min(40, ts - laatste) / 16.67; laatste = ts;
    stap(dt);
    if (klaar) return;
    teken();
    raf = requestAnimationFrame(loop);
  }

  function stap(dt) {
    if (gas && brandstof > 0) { snelheid += 0.14 * dt; brandstof -= 0.25 * dt; }
    if (rem) snelheid -= 0.2 * dt;
    if (!gas && !rem) snelheid -= 0.02 * dt;
    snelheid = Math.max(-2, Math.min(6, snelheid));
    x += snelheid * dt;
    if (x > 460) x = 460;
    var hoek = Math.atan2(hoogte(x + 6) - hoogte(x - 6), 12);
    kantel += Math.abs(hoek - vorigeHoek) * Math.abs(snelheid) * 0.9;
    kantel *= 0.995;
    vorigeHoek = hoek;
    if (kantel > 6) { klaar = true; cancelAnimationFrame(raf); return Speelhal.klaar({ score: Math.floor(score), gewonnen: false, detail: "omgeslagen" }); }
    if (brandstof <= 0) { klaar = true; cancelAnimationFrame(raf); return Speelhal.klaar({ score: Math.floor(score), gewonnen: false, detail: "brandstof op" }); }
    score = Math.max(score, x / 5);
    Speelhal.bezig(Math.floor(score));
  }

  function teken() {
    stift.fillStyle = "#bfe3ff"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#7cc47f";
    stift.beginPath(); stift.moveTo(0, H);
    for (var vx = 0; vx <= B; vx += 8) stift.lineTo(vx + (x - 60), hoogte(vx) + 0);
    stift.lineTo(B, H); stift.closePath(); stift.fill();
    var cx = 60, cy = hoogte(60);
    var hoek = Math.atan2(hoogte(66) - hoogte(54), 12);
    stift.save(); stift.translate(cx, cy - 14); stift.rotate(hoek);
    stift.fillStyle = "#e2374a"; stift.fillRect(-22, -12, 44, 18);
    stift.fillStyle = "#1f2937"; stift.beginPath(); stift.arc(-12, 8, 8, 0, Math.PI * 2); stift.fill();
    stift.beginPath(); stift.arc(12, 8, 8, 0, Math.PI * 2); stift.fill();
    stift.restore();
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 16px system-ui, sans-serif";
    stift.fillText("Afstand " + Math.floor(score) + "   Brandstof " + Math.max(0, Math.round(brandstof)), 14, 28);
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowright" || k === "d") gas = true;
    if (k === "arrowleft" || k === "a") rem = true;
  });
  document.addEventListener("keyup", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowright" || k === "d") gas = false;
    if (k === "arrowleft" || k === "a") rem = false;
  });
  doek.addEventListener("pointerdown", function (e) {
    var r = doek.getBoundingClientRect();
    if ((e.clientX - r.left) * B / r.width < B / 3) rem = true; else gas = true;
  });
  doek.addEventListener("pointerup", function () { gas = false; rem = false; });
  doek.addEventListener("pointercancel", function () { gas = false; rem = false; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
