(function () {
  "use strict";
  // Ruimteschietspel: schiet op golfen vijanden. Variant bepaalde de opbouw.
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Pijltjes of A/D om te bewegen, spatie om te schieten.";
  vlak.appendChild(klad);

  var VARIANT = "upgrades";
  var px, kogels, vijanden, bonus, niveau, score, levens, klaar, raf, tik, spawn, cd, vuurSnel, dubbel;

  function nieuw() {
    px = B / 2; kogels = []; vijanden = []; bonus = [];
    niveau = 1; score = 0; levens = 3; klaar = false; tik = 0; spawn = 30; cd = 0;
    vuurSnel = 16; dubbel = 1;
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
    px = (cx - r.left) * (B / r.width);
  }
  c.addEventListener("mousemove", wijs);
  c.addEventListener("touchmove", function (e) { wijs(e); e.preventDefault(); }, { passive: false });
  c.addEventListener("click", function () { schiet(); });
  c.addEventListener("touchstart", function (e) { schiet(); e.preventDefault(); }, { passive: false });

  function schiet() {
    if (klaar || cd > 0) return;
    cd = vuurSnel;
    if (dubbel >= 2) { kogels.push({ x: px - 14, y: H - 60 }); kogels.push({ x: px + 14, y: H - 60 }); }
    else kogels.push({ x: px, y: H - 60 });
    if (dubbel >= 3) kogels.push({ x: px, y: H - 60 });
  }

  function nieuweVijand() {
    var baas = VARIANT === "baas" && spawn <= 3 && vijanden.length === 0 && tik > 240;
    if (VARIANT === "baas") baas = (tik % 600 > 540) && vijanden.length === 0;
    if (baas) {
      vijanden.push({ x: B / 2, y: 60, w: 90, h: 60, hp: 20 + niveau * 6, vy: 0.3, vx: 1.4, baas: true });
    } else {
      var kol = (spawn * 37) % (B - 80) + 40;
      vijanden.push({ x: kol, y: -20, w: 26, h: 22, hp: 1 + Math.floor(niveau / 3), vy: 0.6 + niveau * 0.12, vx: 0, baas: false });
    }
  }

  function lus() {
    if (klaar) return;
    tik++;
    if (cd > 0) cd--;
    if (toetsen["arrowleft"] || toetsen["a"]) px -= 6;
    if (toetsen["arrowright"] || toetsen["d"]) px += 6;
    if (px < 24) px = 24; if (px > B - 24) px = B - 24;
    if (toetsen[" "]) schiet();

    spawn--;
    if (spawn <= 0) {
      var aantal = VARIANT === "niveaus" ? 3 + niveau : 1;
      for (var a = 0; a < aantal; a++) nieuweVijand();
      spawn = Math.max(30, 90 - niveau * 6) + Math.floor(Math.random() * 20);
    }
    for (var i = kogels.length - 1; i >= 0; i--) {
      kogels[i].y -= 9;
      if (kogels[i].y < -10) kogels.splice(i, 1);
    }
    for (var j = vijanden.length - 1; j >= 0; j--) {
      var v = vijanden[j];
      v.y += v.vy;
      if (v.baas) { v.x += v.vx; if (v.x < 50 || v.x > B - 50) v.vx = -v.vx; }
      // geraakt door kogel
      for (var k = kogels.length - 1; k >= 0; k--) {
        var b2 = kogels[k];
        if (b2.x > v.x - v.w / 2 && b2.x < v.x + v.w / 2 && b2.y > v.y - v.h / 2 && b2.y < v.y + v.h / 2) {
          v.hp--; kogels.splice(k, 1);
          if (v.hp <= 0) {
            score += v.baas ? 500 : 50;
            Speelhal.bezig(score);
            if (VARIANT === "upgrades" && Math.random() < 0.3) bonus.push({ x: v.x, y: v.y, vy: 2 });
            vijanden.splice(j, 1);
            if (vijanden.length === 0 && tik > 120) { niveau++; if (VARIANT === "upgrades") { dubbel = Math.min(3, dubbel + 1); vuurSnel = Math.max(9, vuurSnel - 2); } Speelhal.bezig(score); }
          }
          break;
        }
      }
      if (vijanden.indexOf(v) < 0) continue;
      // raakt speler
      if (v.y > H - 70 && Math.abs(v.x - px) < 26) {
        levens--; vijanden.splice(j, 1);
        if (levens <= 0) { klaar = true; Speelhal.klaar({ score: score, zetten: tik, gewonnen: false, detail: "je schip is kapot" }); return; }
      }
      if (v.y > H + 30) vijanden.splice(j, 1);
    }
    for (var m = bonus.length - 1; m >= 0; m--) {
      var bo = bonus[m]; bo.y += bo.vy;
      if (Math.abs(bo.x - px) < 24 && bo.y > H - 80) { dubbel = Math.min(3, dubbel + 1); vuurSnel = Math.max(9, vuurSnel - 1); score += 20; bonus.splice(m, 1); continue; }
      if (bo.y > H) bonus.splice(m, 1);
    }

    ctx.fillStyle = "#080d1c"; ctx.fillRect(0, 0, B, H);
    // sterren
    ctx.fillStyle = "rgba(255,255,255,.5)";
    for (var s = 0; s < 40; s++) { ctx.fillRect((s * 97 + tik) % B, (s * 53) % H, 2, 2); }
    ctx.fillStyle = "#f6c453";
    for (var p = 0; p < bonus.length; p++) { ctx.beginPath(); ctx.arc(bonus[p].x, bonus[p].y, 8, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = "#5eead4";
    for (var q = 0; q < kogels.length; q++) ctx.fillRect(kogels[q].x - 2, kogels[q].y, 4, 12);
    ctx.fillStyle = "#ef4444";
    for (var r = 0; r < vijanden.length; r++) {
      var vv = vijanden[r];
      if (vv.baas) { ctx.fillStyle = "#a855f7"; ctx.fillRect(vv.x - vv.w / 2, vv.y - vv.h / 2, vv.w, vv.h); ctx.fillStyle = "#ef4444"; }
      else { ctx.beginPath(); ctx.moveTo(vv.x, vv.y + 12); ctx.lineTo(vv.x - 14, vv.y - 10); ctx.lineTo(vv.x + 14, vv.y - 10); ctx.closePath(); ctx.fill(); }
    }
    ctx.fillStyle = "#38bdf8";
    ctx.beginPath(); ctx.moveTo(px, H - 70); ctx.lineTo(px - 18, H - 40); ctx.lineTo(px + 18, H - 40); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#eaf4ff"; ctx.font = "bold 16px system-ui, sans-serif";
    ctx.fillText("Score " + score + "  Niveau " + niveau + "  Levens " + levens, 14, 22);
    if (niveau >= 6) { klaar = true; Speelhal.klaar({ score: score, zetten: tik, gewonnen: true, detail: "niveau 6 bereikt" }); return; }
    raf = requestAnimationFrame(lus);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();