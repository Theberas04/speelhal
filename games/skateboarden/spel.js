(function () {
  "use strict";
  // Skateboarden: maak trucs en val niet.
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Spatie springt, links/rechts draait een truc in de lucht, omlaag bukt.";
  vlak.appendChild(klad);

  var x, y, vy, opGrond, rotatie, rotSnelheid, score, combinatie, klaar, raf, tik, obstakels, spawn;

  function nieuw() {
    x = 120; y = H - 90; vy = 0; opGrond = true; rotatie = 0; rotSnelheid = 0;
    score = 0; combinatie = 0; klaar = false; tik = 0; obstakels = []; spawn = 50;
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  var toetsen = {};
  document.addEventListener("keydown", function (e) { toetsen[e.key.toLowerCase()] = true; });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });
  function spring() { if (opGrond) { vy = -10; opGrond = false; rotSnelheid = 0; combinatie = 0; } }
  c.addEventListener("click", spring);
  c.addEventListener("touchstart", function (e) { spring(); e.preventDefault(); }, { passive: false });

  function lus() {
    if (klaar) return;
    tik++;
    if (toetsen[" "] || toetsen["arrowup"] || toetsen["w"]) spring();
    if (!opGrond) {
      if (toetsen["arrowleft"] || toetsen["a"]) rotSnelheid = -0.12;
      if (toetsen["arrowright"] || toetsen["d"]) rotSnelheid = 0.12;
      rotatie += rotSnelheid;
      combinatie = Math.round(Math.abs(rotatie) / (Math.PI * 2) * 10);
    }
    vy += 0.6; y += vy;
    if (y >= H - 90) {
      y = H - 90; vy = 0;
      if (!opGrond) {
        // landing: te scheef = vallen
        var rest = Math.abs((rotatie % (Math.PI * 2)));
        if (rest > 0.6 && rest < Math.PI * 2 - 0.6) {
          klaar = true; Speelhal.klaar({ score: score, zetten: tik, gewonnen: false, detail: "gevallen bij de landing" }); return;
        }
        score += combinatie * 20 + 20; Speelhal.bezig(score);
        rotatie = 0; rotSnelheid = 0;
      }
      opGrond = true;
    }
    spawn--;
    if (spawn <= 0) { spawn = 70 + Math.floor(Math.random() * 60); obstakels.push({ x: B + 20 }); }
    for (var i = obstakels.length - 1; i >= 0; i--) {
      obstakels[i].x -= 6;
      if (obstakels[i].x < -40) { obstakels.splice(i, 1); continue; }
      if (Math.abs(obstakels[i].x - x) < 24 && opGrond) { spring(); break; }
    }
    ctx.fillStyle = "#bae6fd"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#64748b"; ctx.fillRect(0, H - 90, B, 90);
    ctx.fillStyle = "#1e293b"; ctx.fillRect(0, H - 90, B, 6);
    for (var j = 0; j < obstakels.length; j++) { ctx.fillStyle = "#dc2626"; ctx.fillRect(obstakels[j].x - 12, H - 106, 24, 16); }
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotatie);
    ctx.fillStyle = "#2563eb"; ctx.fillRect(-22, -6, 44, 12);
    ctx.fillStyle = "#f6c453"; ctx.beginPath(); ctx.arc(-16, 8, 5, 0, Math.PI * 2); ctx.arc(16, 8, 5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.fillStyle = "#1b1f2a"; ctx.font = "bold 18px system-ui, sans-serif";
    ctx.fillText("Score " + score + "   Combinatie " + combinatie + "x", 16, 30);
    raf = requestAnimationFrame(lus);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();