(function () {
  "use strict";
  // Biljart: stoot de ballen in de gaten. Eerst richten, dan kracht.
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Spatie of klik: richting, dan kracht. Stop de ballen in de gaten.";
  vlak.appendChild(klad);

  var GATEN = [[40, 40], [B / 2, 32], [B - 40, 40], [40, H - 40], [B / 2, H - 32], [B - 40, H - 40]];
  var ballen, cue, fase, hoek, hoekRichting, kracht, krachtRichting, rust, score, pot, klaar, raf, tik, beurten;

  function nieuw() {
    ballen = [];
    cue = { x: 140, y: H / 2, vx: 0, vy: 0, r: 9, cue: true };
    ballen.push(cue);
    var telling = 0;
    for (var i = 0; i < 8; i++) {
      ballen.push({ x: 420 + (i % 3) * 22, y: H / 2 - 40 + Math.floor(i / 3) * 22, vx: 0, vy: 0, r: 9 });
      telling++;
    }
    fase = "richten"; hoek = 0; hoekRichting = 1; kracht = 0; krachtRichting = 1;
    rust = true; score = 0; pot = 0; klaar = false; tik = 0; beurten = 15;
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  function actie() {
    if (klaar) return;
    if (!rust) return;
    if (fase === "richten") fase = "kracht";
    else if (fase === "kracht") {
      var rad = hoek * Math.PI / 180;
      var v = 3 + kracht * 0.22;
      cue.vx = Math.cos(rad) * v; cue.vy = Math.sin(rad) * v;
      fase = "richten"; kracht = 0; krachtRichting = 1; rust = false; beurten--;
      if (beurten <= 0) { setTimeout(function () { if (!klaar) { klaar = true; Speelhal.klaar({ score: score, zetten: 15, gewonnen: pot >= 4, detail: pot + " ballen gestopt" }); } }, 1200); }
    }
  }
  c.addEventListener("click", actie);
  c.addEventListener("touchstart", function (e) { actie(); e.preventDefault(); }, { passive: false });
  document.addEventListener("keydown", function (e) { if (e.key === " ") actie(); });

  function lus() {
    if (klaar) return;
    tik++;
    if (rust && fase === "richten") {
      hoek += 0.03 * hoekRichting;
      if (hoek > 1.4 || hoek < -1.4) hoekRichting = -hoekRichting;
    }
    if (rust && fase === "kracht") { kracht += 2 * krachtRichting; if (kracht > 100 || kracht < 0) krachtRichting = -krachtRichting; }

    var bewegend = false;
    for (var i = 0; i < ballen.length; i++) {
      var b = ballen[i];
      b.x += b.vx; b.y += b.vy;
      b.vx *= 0.986; b.vy *= 0.986;
      if (Math.abs(b.vx) < 0.03) b.vx = 0;
      if (Math.abs(b.vy) < 0.03) b.vy = 0;
      if (b.vx || b.vy) bewegend = true;
      if (b.x < 24 + b.r) { b.x = 24 + b.r; b.vx = -b.vx; }
      if (b.x > B - 24 - b.r) { b.x = B - 24 - b.r; b.vx = -b.vx; }
      if (b.y < 24 + b.r) { b.y = 24 + b.r; b.vy = -b.vy; }
      if (b.y > H - 24 - b.r) { b.y = H - 24 - b.r; b.vy = -b.vy; }
    }
    for (var a = 0; a < ballen.length; a++) for (var d = a + 1; d < ballen.length; d++) {
      var p = ballen[a], q = ballen[d];
      var dx = q.x - p.x, dy = q.y - p.y, dist = Math.hypot(dx, dy);
      if (dist > 0 && dist < p.r + q.r) {
        var nx = dx / dist, ny = dy / dist;
        var overlap = p.r + q.r - dist;
        p.x -= nx * overlap / 2; p.y -= ny * overlap / 2;
        q.x += nx * overlap / 2; q.y += ny * overlap / 2;
        var dvx = p.vx - q.vx, dvy = p.vy - q.vy;
        var dot = dvx * nx + dvy * ny;
        if (dot > 0) { p.vx -= dot * nx; p.vy -= dot * ny; q.vx += dot * nx; q.vy += dot * ny; }
      }
    }
    for (var g = 0; g < GATEN.length; g++) {
      for (var m = ballen.length - 1; m >= 0; m--) {
        var bb = ballen[m];
        if (Math.hypot(bb.x - GATEN[g][0], bb.y - GATEN[g][1]) < 20) {
          if (bb.cue) {
            bb.vx = 0; bb.vy = 0; bb.x = 140; bb.y = H / 2;
          } else { ballen.splice(m, 1); pot++; score += 100; Speelhal.bezig(score); }
        }
      }
    }
    if (!bewegend) rust = true;
    if (rust && pot >= 8 && !klaar) { klaar = true; Speelhal.klaar({ score: score, zetten: 15 - beurten, gewonnen: true, detail: "alle ballen gestopt" }); return; }

    ctx.fillStyle = "#7c5326"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#0b5d3b"; ctx.fillRect(24, 24, B - 48, H - 48);
    for (var t = 0; t < GATEN.length; t++) { ctx.fillStyle = "#0a0f1a"; ctx.beginPath(); ctx.arc(GATEN[t][0], GATEN[t][1], 20, 0, Math.PI * 2); ctx.fill(); }
    for (var n = 0; n < ballen.length; n++) {
      var s = ballen[n];
      ctx.fillStyle = s.cue ? "#f8fafc" : "#" + ((n * 2654435761 >>> 8) & 0xffffff).toString(16).padStart(6, "0");
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#1b1f2a"; ctx.stroke();
    }
    if (rust) {
      var rad = hoek;
      var len = fase === "kracht" ? 20 + kracht * 0.6 : 60;
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cue.x, cue.y); ctx.lineTo(cue.x + Math.cos(rad) * len, cue.y + Math.sin(rad) * len); ctx.stroke();
    }
    ctx.fillStyle = "#fff"; ctx.font = "bold 16px system-ui, sans-serif";
    ctx.fillText("Gestopt " + pot + "/8   Beurten over " + Math.max(0, beurten), 40, H - 20);
    raf = requestAnimationFrame(lus);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();