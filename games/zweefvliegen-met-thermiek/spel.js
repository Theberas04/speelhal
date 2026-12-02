(function () {
  "use strict";
  // Zweefvliegen: zoek de opwaartse lucht en blijf zo lang mogelijk in de lucht.
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Stuur links/rechts met de pijltjes. Blijf in de warme kolommen.";
  vlak.appendChild(klad);

  var x, y, thermiek, score, klaar, raf, tik, spawn;

  function nieuw() {
    x = B / 2; y = 120; thermiek = []; score = 0; klaar = false; tik = 0; spawn = 40;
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
    if (toetsen["arrowleft"] || toetsen["a"]) x -= 5;
    if (toetsen["arrowright"] || toetsen["d"]) x += 5;
    if (x < 30) x = 30; if (x > B - 30) x = B - 30;
    y += 2.2;
    var inThermiek = false;
    for (var i = 0; i < thermiek.length; i++) {
      var t = thermiek[i];
      if (Math.abs(x - t.x) < t.w) { y -= 3.4; inThermiek = true; break; }
    }
    if (y < 20) { y = 20; }
    spawn--;
    if (spawn <= 0) { spawn = 60 + Math.floor(Math.random() * 60); thermiek.push({ x: 60 + Math.random() * (B - 120), w: 34 }); }
    thermiek = thermiek.filter(function (t) { t.y = (t.y || 0); return true; });
    for (var h = thermiek.length - 1; h >= 0; h--) { thermiek[h].leeft = (thermiek[h].leeft || 0) + 1; if (thermiek[h].leeft > 260) thermiek.splice(h, 1); }
    if (inThermiek) { score += 2; Speelhal.bezig(score); }
    if (y > H - 20) { klaar = true; Speelhal.klaar({ score: score, zetten: tik, gewonnen: score >= 400, detail: "neergestort met " + score + " punten" }); return; }

    ctx.fillStyle = "#0ea5e9"; ctx.fillRect(0, 0, B, H);
    for (var j = 0; j < thermiek.length; j++) {
      var tc = thermiek[j];
      var gra = ctx.createLinearGradient(tc.x - tc.w, 0, tc.x + tc.w, 0);
      gra.addColorStop(0, "rgba(255,180,80,.05)"); gra.addColorStop(0.5, "rgba(255,140,40,.6)"); gra.addColorStop(1, "rgba(255,180,80,.05)");
      ctx.fillStyle = gra; ctx.fillRect(tc.x - tc.w, 0, tc.w * 2, H);
    }
    ctx.fillStyle = "#84cc16"; ctx.fillRect(0, H - 20, B, 20);
    ctx.fillStyle = "#f8fafc";
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 20, y + 12); ctx.lineTo(x + 20, y + 12); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#1b1f2a"; ctx.stroke();
    ctx.fillStyle = "#fff"; ctx.font = "bold 18px system-ui, sans-serif";
    ctx.fillText("Punten " + score, 16, 30);
    raf = requestAnimationFrame(lus);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();