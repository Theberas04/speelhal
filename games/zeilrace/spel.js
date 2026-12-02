(function () {
  "use strict";
  // Zeilrace: gebruik de wind en vaar langs de boeien.
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Pijltjes of muis sturen de boot; vaar langs de boeien.";
  vlak.appendChild(klad);

  var x, y, boeien, volgende, raf, klaar, tik, muisX = null, muisY = null;

  function nieuw() {
    x = B / 2; y = H - 60; volgende = 0;
    boeien = [{ x: 120, y: 320 }, { x: 500, y: 250 }, { x: 150, y: 160 }, { x: 500, y: 70 }];
    raf = 0; klaar = false; tik = 0; muisX = null; muisY = null;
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
    var cy = e.touches ? e.touches[0].clientY : e.clientY;
    muisX = (cx - r.left) * (B / r.width); muisY = (cy - r.top) * (H / r.height);
  }
  c.addEventListener("mousemove", wijs);
  c.addEventListener("touchmove", function (e) { wijs(e); e.preventDefault(); }, { passive: false });

  function lus() {
    if (klaar) return;
    tik++;
    var doel = boeien[Math.min(volgende, boeien.length - 1)];
    var dx = 0, dy = 0;
    if (muisX !== null) { dx = (muisX - x); dy = (muisY - y); }
    if (toetsen["arrowleft"] || toetsen["a"]) dx -= 1;
    if (toetsen["arrowright"] || toetsen["d"]) dx += 1;
    if (toetsen["arrowup"] || toetsen["w"]) dy -= 1;
    if (toetsen["arrowdown"] || toetsen["s"]) dy += 1;
    var len = Math.hypot(dx, dy) || 1;
    // wind duwt van links
    var windKracht = 0.35;
    x += dx / len * 3.2 + windKracht;
    y += dy / len * 3.2;
    if (x < 20) x = 20; if (x > B - 20) x = B - 20;
    if (y < 20) y = 20; if (y > H - 20) y = H - 20;
    if (Math.hypot(x - doel.x, y - doel.y) < 34 && volgende < boeien.length) { volgende++; Speelhal.bezig(volgende * 200); }

    ctx.fillStyle = "#bfdbfe"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "rgba(255,255,255,.3)";
    for (var s = 0; s < 8; s++) { ctx.fillRect((s * 90 + (tik * 2) % 90) % B, 40 + s * 45, 40, 4); }
    for (var i = 0; i < boeien.length; i++) {
      ctx.fillStyle = i < volgende ? "#94a3b8" : "#dc2626";
      ctx.beginPath(); ctx.arc(boeien[i].x, boeien[i].y, 12, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = "#f8fafc";
    ctx.beginPath(); ctx.moveTo(x, y - 18); ctx.lineTo(x - 14, y + 14); ctx.lineTo(x + 14, y + 14); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#334155"; ctx.stroke();
    ctx.fillStyle = "#1b1f2a"; ctx.font = "bold 18px system-ui, sans-serif";
    ctx.fillText("Boeien " + volgende + " / " + boeien.length + "   Wind →", 16, 30);
    if (volgende >= boeien.length) { klaar = true; Speelhal.klaar({ score: tik * 16, tijdMs: tik * 16, zetten: tik, gewonnen: true, detail: "alle boeien gerond" }); return; }
    raf = requestAnimationFrame(lus);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();