(function () {
  "use strict";
  // Knikkeren: schiet de knikkers uit het ronde vak.
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Spatie of klik: richting, dan kracht. Werk de knikkers uit de cirkel.";
  vlak.appendChild(klad);

  var CX = B / 2, CY = H / 2, R = 140;
  var knikkers, cue, fase, hoek, hoekRichting, kracht, krachtRichting, rust, score, uit, klaar, raf, tik, beurten;

  function nieuw() {
    knikkers = [];
    for (var i = 0; i < 6; i++) { var a = i / 6 * Math.PI * 2; knikkers.push({ x: CX + Math.cos(a) * 60, y: CY + Math.sin(a) * 60, vx: 0, vy: 0, r: 10 }); }
    cue = { x: CX, y: CY - 60, vx: 0, vy: 0, r: 10, cue: true };
    fase = "richten"; hoek = Math.PI / 2; hoekRichting = 1; kracht = 0; krachtRichting = 1; rust = true;
    score = 0; uit = 0; klaar = false; tik = 0; beurten = 12;
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  function actie() {
    if (klaar || !rust) return;
    if (fase === "richten") fase = "kracht";
    else if (fase === "kracht") {
      var v = 3 + kracht * 0.22;
      cue.vx = Math.cos(hoek) * v; cue.vy = Math.sin(hoek) * v;
      fase = "richten"; kracht = 0; krachtRichting = 1; rust = false; beurten--;
    }
  }
  c.addEventListener("click", actie);
  c.addEventListener("touchstart", function (e) { actie(); e.preventDefault(); }, { passive: false });
  document.addEventListener("keydown", function (e) { if (e.key === " ") actie(); });

  function lus() {
    if (klaar) return;
    tik++;
    if (rust && fase === "richten") { hoek += 0.03 * hoekRichting; if (hoek > Math.PI * 2) hoekRichting = -1; if (hoek < 0) hoekRichting = 1; }
    if (rust && fase === "kracht") { kracht += 2 * krachtRichting; if (kracht > 100 || kracht < 0) krachtRichting = -krachtRichting; }
    var bewegend = false;
    var alle = knikkers.concat([cue]);
    for (var i = 0; i < alle.length; i++) {
      var b = alle[i];
      b.x += b.vx; b.y += b.vy; b.vx *= 0.99; b.vy *= 0.99;
      if (Math.abs(b.vx) < 0.02) b.vx = 0; if (Math.abs(b.vy) < 0.02) b.vy = 0;
      if (b.vx || b.vy) bewegend = true;
      if (b.x < 20 + b.r) { b.x = 20 + b.r; b.vx = -b.vx; }
      if (b.x > B - 20 - b.r) { b.x = B - 20 - b.r; b.vx = -b.vx; }
      if (b.y < 20 + b.r) { b.y = 20 + b.r; b.vy = -b.vy; }
      if (b.y > H - 20 - b.r) { b.y = H - 20 - b.r; b.vy = -b.vy; }
    }
    for (var a1 = 0; a1 < alle.length; a1++) for (var d = a1 + 1; d < alle.length; d++) {
      var p = alle[a1], q = alle[d];
      var dx = q.x - p.x, dy = q.y - p.y, dist = Math.hypot(dx, dy);
      if (dist > 0 && dist < p.r + q.r) {
        var nx = dx / dist, ny = dy / dist, ov = p.r + q.r - dist;
        p.x -= nx * ov / 2; p.y -= ny * ov / 2; q.x += nx * ov / 2; q.y += ny * ov / 2;
        var dot = (p.vx - q.vx) * nx + (p.vy - q.vy) * ny;
        if (dot > 0) { p.vx -= dot * nx; p.vy -= dot * ny; q.vx += dot * nx; q.vy += dot * ny; }
      }
    }
    for (var k = knikkers.length - 1; k >= 0; k--) {
      if (Math.hypot(knikkers[k].x - CX, knikkers[k].y - CY) > R) { knikkers.splice(k, 1); uit++; score += 100; Speelhal.bezig(score); }
    }
    if (!bewegend) { if (!rust) { rust = true; if (Math.hypot(cue.x - CX, cue.y - CY) > R) { cue.x = CX; cue.y = CY - 60; cue.vx = 0; cue.vy = 0; } } }
    if ((uit >= 6 || beurten <= 0) && !klaar && rust) { klaar = true; Speelhal.klaar({ score: score, zetten: 12 - beurten, gewonnen: uit >= 6, detail: uit + " van 6 knikkers uit" }); return; }

    ctx.fillStyle = "#eaf4ff"; ctx.fillRect(0, 0, B, H);
    ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(CX, CY, R, 0, Math.PI * 2); ctx.stroke();
    for (var j = 0; j < knikkers.length; j++) { ctx.fillStyle = "#10b981"; ctx.beginPath(); ctx.arc(knikkers[j].x, knikkers[j].y, knikkers[j].r, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = "#f97316"; ctx.beginPath(); ctx.arc(cue.x, cue.y, cue.r, 0, Math.PI * 2); ctx.fill();
    if (rust) { ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 2; var len = fase === "kracht" ? 20 + kracht * 0.5 : 60; ctx.beginPath(); ctx.moveTo(cue.x, cue.y); ctx.lineTo(cue.x + Math.cos(hoek) * len, cue.y + Math.sin(hoek) * len); ctx.stroke(); }
    ctx.fillStyle = "#1b1f2a"; ctx.font = "bold 18px system-ui, sans-serif";
    ctx.fillText("Uit: " + uit + "/6   Beurten over " + Math.max(0, beurten), 16, 30);
    raf = requestAnimationFrame(lus);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();