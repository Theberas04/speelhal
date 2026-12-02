(function () {
  "use strict";
  // Darten: twee keer mikken (horizontaal, dan verticaal) en gooien.
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Spatie of klik: eerst het vizier horizontaal, dan verticaal vastzetten.";
  vlak.appendChild(klad);

  var cx, cy, fase, richting, score, worpen, klaar, raf, tik;
  var MX = B / 2, MY = H / 2;

  function nieuw() {
    cx = 0; cy = 0; fase = "horizontaal"; richting = 1; score = 0; worpen = 10; klaar = false; tik = 0;
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  function actie() {
    if (klaar) return;
    if (fase === "horizontaal") fase = "verticaal";
    else if (fase === "verticaal") { gooi(); }
  }
  function gooi() {
    var afstand = Math.hypot(cx, cy);
    var straal = 180;
    var punten = afstand > straal ? 0 : afstand < 26 ? 50 : afstand < 80 ? 30 : afstand < 130 ? 20 : 10;
    score += punten;
    Speelhal.bezig(score);
    worpen--;
    if (worpen <= 0) { klaar = true; Speelhal.klaar({ score: score, zetten: 10, gewonnen: score >= 250, detail: score + " punten met tien pijlen" }); return; }
    fase = "horizontaal"; cx = 0; cy = 0; richting = 1;
  }
  c.addEventListener("click", actie);
  c.addEventListener("touchstart", function (e) { actie(); e.preventDefault(); }, { passive: false });
  document.addEventListener("keydown", function (e) { if (e.key === " ") actie(); });

  function lus() {
    if (klaar) return;
    tik++;
    if (fase === "horizontaal") { cx += 4 * richting; if (cx > 180 || cx < -180) richting = -richting; }
    else if (fase === "verticaal") { cy += 4 * richting; if (cy > 180 || cy < -180) richting = -richting; }

    ctx.fillStyle = "#eaf4ff"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.arc(MX, MY, 190, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#0f9d58"; ctx.beginPath(); ctx.arc(MX, MY, 180, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.arc(MX, MY, 130, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#0f9d58"; ctx.beginPath(); ctx.arc(MX, MY, 80, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(MX, MY, 26, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(MX, MY, 12, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#1b1f2a"; ctx.lineWidth = 2;
    var px = MX + cx, py = MY + cy;
    if (fase === "verticaal") px = MX + cx, py = MY + cy;
    ctx.beginPath(); ctx.moveTo(px - 16, py); ctx.lineTo(px + 16, py); ctx.moveTo(px, py - 16); ctx.lineTo(px, py + 16); ctx.stroke();
    ctx.fillStyle = "#1b1f2a"; ctx.font = "bold 18px system-ui, sans-serif";
    ctx.fillText("Score " + score + "   Pijlen over " + worpen, 16, 30);
    raf = requestAnimationFrame(lus);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();