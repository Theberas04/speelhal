(function () {
  "use strict";
  // Bal hooghouden: raak de bal zo vaak mogelijk met je voet.
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Beweeg met de pijltjes of de muis; de bal stuitert op je voet.";
  vlak.appendChild(klad);

  var px, bal, hits, klaar, raf, tik, muisX = null;

  function nieuw() {
    px = B / 2; bal = { x: B / 2, y: 100, vx: 1.5, vy: 2 }; hits = 0; klaar = false; tik = 0; muisX = null;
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
    if (muisX !== null) px += (muisX - px) * 0.35;
    if (toetsen["arrowleft"] || toetsen["a"]) px -= 7;
    if (toetsen["arrowright"] || toetsen["d"]) px += 7;
    if (px < 40) px = 40; if (px > B - 40) px = B - 40;
    bal.vy += 0.22; bal.x += bal.vx; bal.y += bal.vy;
    if (bal.x < 12 || bal.x > B - 12) bal.vx = -bal.vx;
    if (bal.y < 12) { bal.y = 12; bal.vy = -bal.vy; }
    if (bal.vy > 0 && bal.y + 12 > H - 50 && bal.y < H - 20 && Math.abs(bal.x - px) < 44) {
      bal.y = H - 50; bal.vy = -10 - Math.random() * 2; bal.vx += (bal.x - px) * 0.05; hits++;
      Speelhal.bezig(hits * 10);
    }
    if (bal.y > H + 20) { klaar = true; Speelhal.klaar({ score: hits * 10, zetten: hits, gewonnen: hits >= 30, detail: hits + " keer hooggehouden" }); return; }
    ctx.fillStyle = "#bbf7d0"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#84cc16"; ctx.fillRect(0, H - 30, B, 30);
    ctx.fillStyle = "#2563eb"; ctx.fillRect(px - 20, H - 50, 40, 24);
    ctx.fillStyle = "#1e293b"; ctx.beginPath(); ctx.arc(px, H - 58, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.arc(bal.x, bal.y, 12, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#334155"; ctx.stroke();
    ctx.fillStyle = "#1b1f2a"; ctx.font = "bold 18px system-ui, sans-serif";
    ctx.fillText("Hooggehouden: " + hits, 16, 30);
    raf = requestAnimationFrame(lus);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();