(function () {
  "use strict";
  // Kleiduiven schieten: mik vooruit op de vliegende schijf.
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Klik of spatie schiet op het vizier. Mik voor de schijf.";
  vlak.appendChild(klad);

  var schijf, kruisX, kruisRichting, score, schoten, klaar, raf, tik, wachttijd, raak;

  function nieuw() {
    schijf = null; kruisX = B / 2; kruisRichting = 1; score = 0; schoten = 10; klaar = false; tik = 0; wachttijd = 20; raak = false;
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  function wijs(e) {
    var r = c.getBoundingClientRect();
    var cx = e.touches ? e.touches[0].clientX : e.clientX;
    kruisX = (cx - r.left) * (B / r.width);
  }
  c.addEventListener("mousemove", wijs);
  c.addEventListener("click", schiet);
  c.addEventListener("touchstart", function (e) { wijs(e); schiet(); e.preventDefault(); }, { passive: false });
  document.addEventListener("keydown", function (e) {
    if (e.key === " ") schiet();
    if (e.key === "ArrowLeft") kruisX -= 24;
    if (e.key === "ArrowRight") kruisX += 24;
  });
  function schiet() {
    if (klaar || !schijf) return;
    if (Math.abs(schijf.x - kruisX) < 30 && Math.abs(schijf.y - kruisX * 0) < H) {
      // geraakt als horizontaal dichtbij genoeg en de schijf niet al te hoog
      score += Math.abs(schijf.x - kruisX) < 14 ? 100 : 60;
      raak = true;
    } else raak = false;
    schijf = null; schoten--; wachttijd = 26;
    Speelhal.bezig(score);
    if (schoten <= 0) { klaar = true; Speelhal.klaar({ score: score, zetten: 10, gewonnen: score >= 500, detail: score + " punten" }); }
  }

  function lus() {
    if (klaar) return;
    tik++;
    if (!schijf) { wachttijd--; if (wachttijd <= 0) { schijf = { x: -20, y: H - 80, vx: 4 + Math.random() * 2, vy: -3.4 - Math.random() }; } }
    else { schijf.x += schijf.vx; schijf.y += schijf.vy; schijf.vy += 0.06; if (schijf.y > H - 30) schijf.vy = -Math.abs(schijf.vy); if (schijf.x > B + 30) schijf = null; }
    ctx.fillStyle = "#bae6fd"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#84cc16"; ctx.fillRect(0, H - 40, B, 40);
    if (schijf) { ctx.fillStyle = "#f97316"; ctx.beginPath(); ctx.ellipse(schijf.x, schijf.y, 16, 6, 0.3, 0, Math.PI * 2); ctx.fill(); }
    ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(kruisX - 20, H - 60); ctx.lineTo(kruisX + 20, H - 60);
    ctx.moveTo(kruisX, H - 80); ctx.lineTo(kruisX, H - 40); ctx.stroke();
    if (raak === true && schijf === null) { ctx.fillStyle = "#0f9d58"; }
    ctx.fillStyle = "#1b1f2a"; ctx.font = "bold 18px system-ui, sans-serif";
    ctx.fillText("Score " + score + "   Schoten over " + schoten, 16, 30);
    raf = requestAnimationFrame(lus);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();