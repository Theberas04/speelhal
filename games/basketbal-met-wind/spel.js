(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Spatie of klik: eerst richting vastzetten, dan kracht. Tien pogingen.";
  vlak.appendChild(klad);

  var NAAM = "Basketbal met wind", ZWAAR = 0.24, WIND = 0.03, DOELM = "de basket";
  var sx = 90, sy = H - 70;
  var doelX = B - 130, doelY = 120;
  var fase, hoek, hoekRichting, kracht, krachtRichting, bal, score, pogingen, klaar, raf, tik;

  function nieuw() {
    fase = "richten"; hoek = 50; hoekRichting = 1; kracht = 0; krachtRichting = 1;
    bal = null; score = 0; pogingen = 10; klaar = false; tik = 0;
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  function actie() {
    if (klaar) return;
    if (fase === "richten") { fase = "kracht"; }
    else if (fase === "kracht") {
      var rad = hoek * Math.PI / 180;
      var v = 8 + kracht * 0.18;
      bal = { x: sx, y: sy, vx: Math.cos(rad) * v, vy: -Math.sin(rad) * v };
      fase = "vliegt";
    }
  }
  c.addEventListener("click", actie);
  c.addEventListener("touchstart", function (e) { actie(); e.preventDefault(); }, { passive: false });
  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === " ") { actie(); return; }
    if (fase === "richten") {
      if (k === "arrowup" || k === "w") hoek = Math.min(85, hoek + 2);
      if (k === "arrowdown" || k === "s") hoek = Math.max(10, hoek - 2);
    }
  });

  function lus() {
    if (klaar) return;
    tik++;
    if (fase === "richten") {
      hoek += 0.7 * hoekRichting;
      if (hoek > 78 || hoek < 22) hoekRichting = -hoekRichting;
    } else if (fase === "kracht") {
      kracht += 2.2 * krachtRichting;
      if (kracht > 100 || kracht < 0) krachtRichting = -krachtRichting;
    } else if (fase === "vliegt") {
      bal.vy += ZWAAR;
      bal.vx += WIND;
      bal.x += bal.vx; bal.y += bal.vy;
      var dx = bal.x - doelX, dy = bal.y - doelY;
      if (Math.hypot(dx, dy) < 22) {
        score += WIND || ZWAAR < 0.4 ? 150 : 100;
        Speelhal.bezig(score);
        eindigPoging();
      } else if (bal.x > B + 20 || bal.y > H + 20 || bal.x < -20 || bal.y < -40) {
        eindigPoging();
      }
    }
    teken();
    if (!klaar) raf = requestAnimationFrame(lus);
  }
  function eindigPoging() {
    pogingen--;
    bal = null; fase = "richten"; hoek = 50; kracht = 0; krachtRichting = 1; hoekRichting = 1;
    if (pogingen <= 0) {
      klaar = true;
      Speelhal.klaar({ score: score, zetten: 10 - pogingen, gewonnen: score >= 500, detail: score + " punten in tien worpen" });
    }
  }
  function teken() {
    ctx.fillStyle = "#eaf4ff"; ctx.fillRect(0, 0, B, H);
    if (WIND) {
      ctx.fillStyle = "#94a3b8"; ctx.font = "16px system-ui, sans-serif";
      ctx.fillText("Wind: " + (WIND > 0 ? "→" : "←") + " " + Math.abs(WIND).toFixed(2), 20, 30);
    }
    // doel
    ctx.fillStyle = "#ef4444";
    ctx.beginPath(); ctx.arc(doelX, doelY, 22, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(doelX, doelY, 12, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(doelX, doelY, 4, 0, Math.PI * 2); ctx.fill();
    // schutter
    ctx.fillStyle = "#2563eb"; ctx.fillRect(sx - 10, sy - 10, 20, 20);
    if (fase === "richten" || fase === "kracht") {
      var rad = hoek * Math.PI / 180, len = fase === "kracht" ? 40 + kracht : 70;
      ctx.strokeStyle = "#0f9d58"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + Math.cos(rad) * len, sy - Math.sin(rad) * len); ctx.stroke();
    }
    if (bal) { ctx.fillStyle = "#f97316"; ctx.beginPath(); ctx.arc(bal.x, bal.y, 7, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = "#1b1f2a"; ctx.font = "bold 18px system-ui, sans-serif";
    ctx.fillText(NAAM + " — score " + score + "  pogingen over " + pogingen, 16, H - 16);
    if (fase === "kracht") { ctx.fillStyle = "#334155"; ctx.fillRect(B - 30, 60, 12, 300); ctx.fillStyle = "#f6c453"; ctx.fillRect(B - 30, 60 + 300 * (1 - kracht / 100), 12, 300 * kracht / 100); }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();