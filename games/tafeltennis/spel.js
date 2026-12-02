(function () {
  "use strict";
  // Tafeltennis: snel en klein, plankje volgt de muis of de pijltjes.
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Beweeg met de pijltjes of de muis. Eerst bij 11 wint.";
  vlak.appendChild(klad);

  var px, bal, vijandY, pScore, aScore, klaar, raf, tik, muisX = null;

  function nieuw() {
    px = B / 2; bal = { x: B / 2, y: H - 60, vx: 3, vy: -4.5 };
    vijandY = H / 2; pScore = 0; aScore = 0; klaar = false; tik = 0; muisX = null;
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
    if (muisX !== null) px += (muisX - px) * 0.4;
    if (toetsen["arrowleft"] || toetsen["a"]) px -= 8;
    if (toetsen["arrowright"] || toetsen["d"]) px += 8;
    if (px < 40) px = 40; if (px > B - 40) px = B - 40;
    px = Math.max(40, Math.min(B - 40, px));

    bal.x += bal.vx; bal.y += bal.vy;
    if (bal.x < 12 || bal.x > B - 12) bal.vx = -bal.vx;
    if (bal.y < 12) { bal.y = 12; bal.vy = -bal.vy; }
    if (bal.vy > 0 && bal.y + 8 > H - 40 && bal.y - 8 < H - 30 && Math.abs(bal.x - px) < 46) {
      bal.y = H - 40; bal.vy = -Math.abs(bal.vy) * 1.03; bal.vx += (bal.x - px) * 0.05;
    }
    vijandY += (bal.x - vijandY) * 0.06;
    if (bal.vy < 0 && bal.y - 8 < 44 && bal.y + 8 > 34 && Math.abs(bal.x - vijandY) < 46) {
      bal.y = 44; bal.vy = Math.abs(bal.vy) * 1.02;
    }
    if (bal.y > H + 20) { aScore++; reset(1); }
    if (bal.y < -20) { pScore++; reset(-1); }

    ctx.fillStyle = "#0b3b2e"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#e2e8f0"; ctx.fillRect(0, 20, B, 4); ctx.fillRect(0, H - 20, B, 4);
    ctx.fillStyle = "rgba(255,255,255,.25)"; ctx.fillRect(0, H / 2, B, 2);
    ctx.fillStyle = "#38bdf8"; ctx.fillRect(px - 44, H - 36, 88, 10);
    ctx.fillStyle = "#f43f5e"; ctx.fillRect(vijandY - 44, 26, 88, 10);
    ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(bal.x, bal.y, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#eaf4ff"; ctx.font = "bold 20px system-ui, sans-serif";
    ctx.fillText(pScore + " : " + aScore, B / 2 - 20, H / 2 - 8);
    Speelhal.bezig(pScore * 100);
    if (pScore >= 11 || aScore >= 11) { klaar = true; Speelhal.klaar({ score: pScore * 100, zetten: tik, gewonnen: pScore >= 11, detail: pScore + " tegen " + aScore }); return; }
    raf = requestAnimationFrame(lus);
  }
  function reset(richting) {
    bal.x = B / 2; bal.y = H - 60; bal.vx = 3 * richting; bal.vy = -4.5;
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();