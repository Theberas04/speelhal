(function () {
  "use strict";
  // Sumoworstelen: duw de tegenstander uit de ring.
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik snel op spatie of klik om te duwen.";
  vlak.appendChild(klad);

  var pos, krachtJij, krachtAI, raf, klaar, tik, score;

  function nieuw() {
    pos = 50; krachtJij = 0; krachtAI = 0; raf = 0; klaar = false; tik = 0; score = 0;
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  function duw() { if (!klaar) { krachtJij += 6; pos -= 2.2; score++; Speelhal.bezig(score); } }
  c.addEventListener("click", duw);
  c.addEventListener("touchstart", function (e) { duw(); e.preventDefault(); }, { passive: false });
  document.addEventListener("keydown", function (e) { if (e.key === " ") duw(); });

  function lus() {
    if (klaar) return;
    tik++;
    krachtJij *= 0.93;
    krachtAI += 0.6 + Math.sin(tik / 40) * 0.4;
    var aiDuw = Math.max(0, krachtAI - krachtJij) * 0.12;
    pos += aiDuw;

    ctx.fillStyle = "#f5e6c8"; ctx.fillRect(0, 0, B, H);
    ctx.strokeStyle = "#b45309"; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.arc(B / 2, H / 2, 170, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = "#b45309"; ctx.beginPath(); ctx.arc(B / 2, H / 2, 170, 0, Math.PI * 2); ctx.globalAlpha = 0.1; ctx.fill(); ctx.globalAlpha = 1;
    var jx = B / 2 + (pos - 50) * 3 - 40, ax = B / 2 + (pos - 50) * 3 + 40;
    ctx.fillStyle = "#2563eb"; ctx.beginPath(); ctx.arc(jx, H / 2, 44, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(ax, H / 2, 44, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#1b1f2a"; ctx.font = "bold 18px system-ui, sans-serif";
    ctx.fillText("Duwen: " + score, 16, 30);
    if (pos <= 0) { klaar = true; Speelhal.klaar({ score: score, zetten: tik, gewonnen: true, detail: "tegenstander uit de ring geduwd" }); return; }
    if (pos >= 100) { klaar = true; Speelhal.klaar({ score: score, zetten: tik, gewonnen: false, detail: "uit de ring geduwd" }); return; }
    raf = requestAnimationFrame(lus);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();