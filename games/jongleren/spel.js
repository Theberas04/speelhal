(function () {
  "use strict";
  // Jongleren: houd de ballen in de lucht.
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Spatie of klik gooit de laagste bal weer omhoog.";
  vlak.appendChild(klad);

  var ballen, score, mis, klaar, raf, tik;
  var GROND = H - 60;

  function nieuw() {
    ballen = [];
    for (var i = 0; i < 3; i++) ballen.push({ x: 220 + i * 100, y: 120, vy: -6 + i * 3 });
    score = 0; mis = 0; klaar = false; tik = 0;
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  function gooi() {
    if (klaar) return;
    var laagste = null;
    for (var i = 0; i < ballen.length; i++) {
      var b = ballen[i];
      if (b.vy > 0 && (laagste === null || b.y > ballen[laagste].y)) laagste = i;
    }
    if (laagste !== null) { ballen[laagste].vy = -11; score++; Speelhal.bezig(score * 5); }
  }
  c.addEventListener("click", gooi);
  c.addEventListener("touchstart", function (e) { gooi(); e.preventDefault(); }, { passive: false });
  document.addEventListener("keydown", function (e) { if (e.key === " ") gooi(); });

  function lus() {
    if (klaar) return;
    tik++;
    for (var i = 0; i < ballen.length; i++) {
      var b = ballen[i];
      b.vy += 0.32; b.y += b.vy;
      if (b.y > GROND) { b.y = GROND; mis++; if (mis >= 3) { klaar = true; Speelhal.klaar({ score: score * 5, zetten: score, gewonnen: false, detail: "bal laten vallen" }); return; } b.vy = -11; }
    }
    ctx.fillStyle = "#eaf4ff"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#cbd5e1"; ctx.fillRect(0, GROND + 20, B, H - GROND);
    for (var j = 0; j < ballen.length; j++) {
      var bb = ballen[j];
      ctx.fillStyle = j === 0 ? "#f97316" : j === 1 ? "#2563eb" : "#0f9d58";
      ctx.beginPath(); ctx.arc(bb.x, bb.y, 14, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = "#1b1f2a"; ctx.font = "bold 18px system-ui, sans-serif";
    ctx.fillText("Worpen " + score + "   Gemist " + mis + "/3", 16, 30);
    raf = requestAnimationFrame(lus);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();