(function () {
  "use strict";
  // Skien met poortjes: neem alle poortjes mee de berg af.
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Stuur links/rechts met de pijltjes of de muis. Neem elk poortje mee.";
  vlak.appendChild(klad);

  var x, y, poortjes, mis, gemist, klaar, raf, tik, muisX = null, spawn;
  var EIND = 3200;

  function nieuw() {
    x = B / 2; y = 0; poortjes = []; mis = 0; gemist = 0; klaar = false; tik = 0; muisX = null; spawn = 60;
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
    muisX = (cx - r.left) * (B / r.width);
  }
  c.addEventListener("mousemove", wijs);
  c.addEventListener("touchmove", function (e) { wijs(e); e.preventDefault(); }, { passive: false });

  function lus() {
    if (klaar) return;
    tik++;
    if (muisX !== null) x += (muisX - x) * 0.18;
    if (toetsen["arrowleft"] || toetsen["a"]) x -= 6;
    if (toetsen["arrowright"] || toetsen["d"]) x += 6;
    if (x < 30) x = 30; if (x > B - 30) x = B - 30;
    y += 5;
    spawn--;
    if (spawn <= 0) { spawn = 80 + Math.floor(Math.random() * 50); poortjes.push({ y: y + H, gap: 70 + Math.random() * (B - 140) }); }
    for (var i = poortjes.length - 1; i >= 0; i--) {
      var p = poortjes[i];
      var schermY = p.y - y + H;
      if (!p.gepasseerd && schermY > H - 90 && schermY < H - 40) {
        p.gepasseerd = true;
        if (Math.abs(x - p.gap) < 44) { Speelhal.bezig((poortjes.length) * 50); }
        else { gemist++; }
        poortjes.splice(i, 1);
      } else if (schermY < -40) { poortjes.splice(i, 1); }
    }

    ctx.fillStyle = "#f8fafc"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#e2e8f0";
    for (var s = 0; s < H; s += 40) { ctx.fillRect(0, (s + (y % 40)) , B, 2); }
    for (var j = 0; j < poortjes.length; j++) {
      var pj = poortjes[j]; var sy = pj.y - y + H;
      ctx.fillStyle = "#2563eb"; ctx.fillRect(pj.gap - 46, sy, 14, 12); ctx.fillRect(pj.gap + 32, sy, 14, 12);
      ctx.strokeStyle = "#dc2626"; ctx.beginPath(); ctx.moveTo(pj.gap - 46, sy + 6); ctx.lineTo(pj.gap + 46, sy + 6); ctx.stroke();
    }
    ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(x, H - 70, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#1e293b"; ctx.fillRect(x - 8, H - 66, 16, 22);
    ctx.fillStyle = "#1b1f2a"; ctx.font = "bold 18px system-ui, sans-serif";
    ctx.fillText("Gemist: " + gemist + "   Voortgang " + Math.min(100, Math.round(y / EIND * 100)) + "%", 16, 30);
    if (y >= EIND) { klaar = true; Speelhal.klaar({ score: tik * 16 + gemist * 2000, tijdMs: tik * 16 + gemist * 2000, zetten: tik, gewonnen: gemist <= 2, detail: gemist + " poortjes gemist" }); return; }
    raf = requestAnimationFrame(lus);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();