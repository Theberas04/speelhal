(function () {
  "use strict";
  // Parachutespringen: daal en land precies op het doel.
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Stuur links/rechts met de pijltjes of de muis. Land op het doel.";
  vlak.appendChild(klad);

  var x, y, doeX, score, sprongen, klaar, raf, tik, laatste;
  var GROND = H - 40;

  function nieuw() {
    x = B / 2; y = 40; doeX = 80 + Math.random() * (B - 160); score = 0; sprongen = 3; klaar = false; tik = 0; laatste = "";
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  var toetsen = {};
  document.addEventListener("keydown", function (e) { toetsen[e.key.toLowerCase()] = true; });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });
  function wijs(e) {
    var r = c.getBoundingClientRect();
    var cx = e.touches ? e.touches[0].clientX : e.clientX;
    x += ((cx - r.left) * (B / r.width) - x) * 0.2;
  }
  c.addEventListener("mousemove", wijs);
  c.addEventListener("touchmove", function (e) { wijs(e); e.preventDefault(); }, { passive: false });

  function lus() {
    if (klaar) return;
    tik++;
    if (toetsen["arrowleft"] || toetsen["a"]) x -= 4;
    if (toetsen["arrowright"] || toetsen["d"]) x += 4;
    if (x < 24) x = 24; if (x > B - 24) x = B - 24;
    y += 1.6;
    if (y >= GROND - 20) {
      var afstand = Math.abs(x - doeX);
      var punten = afstand < 20 ? 200 : afstand < 60 ? 120 : afstand < 120 ? 60 : 20;
      score += punten; laatste = "landing " + Math.round(afstand) + " m van het doel";
      Speelhal.bezig(score);
      sprongen--;
      if (sprongen <= 0) { klaar = true; Speelhal.klaar({ score: score, zetten: 3, gewonnen: score >= 300, detail: "totale score " + score }); return; }
      x = B / 2; y = 40; doeX = 80 + Math.random() * (B - 160);
    }
    ctx.fillStyle = "#bae6fd"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#84cc16"; ctx.fillRect(0, GROND, B, H - GROND);
    ctx.fillStyle = "#dc2626"; ctx.fillRect(doeX - 30, GROND - 6, 60, 6);
    ctx.beginPath(); ctx.arc(doeX, GROND - 3, 22, Math.PI, 0); ctx.stroke();
    // parachute
    ctx.fillStyle = "#f97316";
    ctx.beginPath(); ctx.arc(x, y, 24, Math.PI, 0); ctx.fill();
    ctx.strokeStyle = "#334155"; ctx.beginPath(); ctx.moveTo(x - 22, y); ctx.lineTo(x, y + 26); ctx.moveTo(x + 22, y); ctx.lineTo(x, y + 26); ctx.stroke();
    ctx.fillStyle = "#2563eb"; ctx.beginPath(); ctx.arc(x, y + 30, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#1b1f2a"; ctx.font = "bold 18px system-ui, sans-serif";
    ctx.fillText("Score " + score + "   Sprongen over " + sprongen, 16, 30);
    if (laatste) ctx.fillText(laatste, 16, 54);
    raf = requestAnimationFrame(lus);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();