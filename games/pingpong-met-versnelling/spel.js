(function () {
  "use strict";
  // Pingpong-variant: plankje links (jij), AI rechts. Eerst bij 5 punten wint.
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Beweeg met de pijltjes of W/S, of volg de muis op het veld.";
  vlak.appendChild(klad);

  var VARIANT = "versnelling";
  var doel = 5;
  var speler, ai, ballen, pScore, aScore, klaar, raf, muisY = null;
  var powerups, powerTimer, tik = 0;

  function maakPlank(x) { return { x: x, y: H / 2 - 45, w: 12, h: 90 }; }

  function nieuwBal(s) {
    var hoek = Math.random() * 0.6 - 0.3;
    var teken = Math.random() < 0.5 ? -1 : 1;
    return { x: B / 2, y: H / 2, r: 7, vx: Math.cos(hoek) * s * teken, vy: Math.sin(hoek) * s };
  }

  function nieuw() {
    speler = maakPlank(20);
    ai = maakPlank(B - 32);
    pScore = 0; aScore = 0; klaar = false; tik = 0;
    powerups = []; powerTimer = 0; muisY = null;
    ballen = [nieuwBal(3.4)];
    if (VARIANT === "twee") ballen.push(nieuwBal(3.4));
    if (VARIANT === "power") speler.h = 130;
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }

  var toetsen = {};
  document.addEventListener("keydown", function (e) { toetsen[e.key.toLowerCase()] = true; });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });
  function wijs(e) {
    var r = c.getBoundingClientRect();
    var y = e.touches ? e.touches[0].clientY : e.clientY;
    muisY = (y - r.top) * (H / r.height);
  }
  c.addEventListener("mousemove", wijs);
  c.addEventListener("touchmove", function (e) { wijs(e); e.preventDefault(); }, { passive: false });

  function beweegSpeler() {
    var om = toetsen["arrowup"] || toetsen["w"];
    var af = toetsen["arrowdown"] || toetsen["s"];
    if (muisY !== null) speler.y += (muisY - speler.h / 2 - speler.y) * 0.4;
    if (om) speler.y -= 8;
    if (af) speler.y += 8;
    if (speler.y < 0) speler.y = 0;
    if (speler.y > H - speler.h) speler.y = H - speler.h;
  }

  function beweegAI(b) {
    var mik = b.y - ai.h / 2;
    var verschil = mik - ai.y;
    var stap = 3.2 + tik * 0.001;
    if (verschil > stap) ai.y += stap;
    else if (verschil < -stap) ai.y -= stap;
    if (ai.y < 0) ai.y = 0;
    if (ai.y > H - ai.h) ai.y = H - ai.h;
  }

  function muur(b) {
    if (b.y - b.r < 0 && b.vy < 0) { b.y = b.r; b.vy = -b.vy; }
    if (b.y + b.r > H && b.vy > 0) { b.y = H - b.r; b.vy = -b.vy; }
  }

  function lus() {
    if (klaar) return;
    tik++;
    ctx.clearRect(0, 0, B, H);
    if (VARIANT === "donker") {
      ctx.fillStyle = "#0b1020";
      ctx.fillRect(0, 0, B, H);
      ctx.strokeStyle = "rgba(120,160,255,.25)";
      ctx.beginPath(); ctx.moveTo(B / 2, 0); ctx.lineTo(B / 2, H); ctx.stroke();
    } else {
      ctx.strokeStyle = "#e6e8f0"; ctx.strokeRect(0.5, 0.5, B - 1, H - 1);
      ctx.setLineDash([6, 8]); ctx.strokeStyle = "#cfd4e4";
      ctx.beginPath(); ctx.moveTo(B / 2, 0); ctx.lineTo(B / 2, H); ctx.stroke();
      ctx.setLineDash([]);
    }
    beweegSpeler();
    muur(ballen[0]);
    beweegAI(ballen[0]);
    for (var i = 0; i < ballen.length; i++) {
      var b = ballen[i];
      b.x += b.vx; b.y += b.vy;
      muur(b);
      if (b.vx < 0 && b.x - b.r < speler.x + speler.w && b.x > speler.x &&
          b.y > speler.y - b.r && b.y < speler.y + speler.h + b.r) {
        b.x = speler.x + speler.w + b.r;
        var rel = (b.y - (speler.y + speler.h / 2)) / (speler.h / 2);
        var s = Math.min(9, Math.hypot(b.vx, b.vy) + (VARIANT === "versnelling" ? 0.4 : 0.12));
        b.vx = Math.abs(s * Math.cos(rel * 0.9));
        b.vy = s * Math.sin(rel * 0.9) + rel * 1.6;
        if (VARIANT === "power" && Math.random() < 0.25) powerups.push({ x: 60, y: 40 + Math.random() * (H - 80), r: 9 });
      }
      if (b.vx > 0 && b.x + b.r > ai.x && b.x < ai.x + ai.w &&
          b.y > ai.y - b.r && b.y < ai.y + ai.h + b.r) {
        b.x = ai.x - b.r;
        b.vx = -Math.abs(b.vx) * 1.02;
      }
      if (b.x + b.r < 0) { aScore++; b.x = B / 2; b.y = H / 2; b.vx = 3.4; b.vy = 2 * (Math.random() < 0.5 ? -1 : 1); }
      if (b.x - b.r > B) { pScore++; b.x = B / 2; b.y = H / 2; b.vx = -3.4; b.vy = 2 * (Math.random() < 0.5 ? -1 : 1); }
    }
    for (var j = powerups.length - 1; j >= 0; j--) {
      var pu = powerups[j];
      for (var k = 0; k < ballen.length; k++) {
        var bb = ballen[k];
        if (Math.hypot(pu.x - bb.x, pu.y - bb.y) < pu.r + bb.r) {
          if (Math.random() < 0.5) { speler.h = Math.min(180, speler.h + 25); }
          else { bb.vx *= 1.35; bb.vy *= 1.35; }
          powerups.splice(j, 1); break;
        }
      }
    }
    for (var q = 0; q < powerups.length; q++) {
      var p = powerups[q];
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "#f2b179"; ctx.fill();
    }
    if (VARIANT === "donker") {
      for (var d = 0; d < ballen.length; d++) {
        var bd = ballen[d];
        ctx.beginPath(); ctx.arc(bd.x, bd.y, bd.r + 6, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(120,200,255,.35)"; ctx.fill();
        ctx.beginPath(); ctx.arc(bd.x, bd.y, bd.r, 0, Math.PI * 2);
        ctx.fillStyle = "#eaf4ff"; ctx.fill();
      }
    } else {
      ctx.fillStyle = "#2563eb";
      ctx.fillRect(speler.x, speler.y, speler.w, speler.h);
      ctx.fillStyle = "#c0272d";
      ctx.fillRect(ai.x, ai.y, ai.w, ai.h);
      for (var m = 0; m < ballen.length; m++) {
        var bm = ballen[m];
        ctx.beginPath(); ctx.arc(bm.x, bm.y, bm.r, 0, Math.PI * 2);
        ctx.fillStyle = "#1b1f2a"; ctx.fill();
      }
    }
    ctx.fillStyle = VARIANT === "donker" ? "#eaf4ff" : "#1b1f2a";
    ctx.font = "bold 22px system-ui, sans-serif";
    ctx.fillText(pScore + " : " + aScore, B / 2 - 22, 30);
    Speelhal.bezig(pScore * 100 - aScore * 50);
    if (pScore >= doel) { klaar = true; Speelhal.klaar({ score: pScore * 100, zetten: tik, gewonnen: true, detail: "gewonnen met " + pScore + " tegen " + aScore }); return; }
    if (aScore >= doel) { klaar = true; Speelhal.klaar({ score: pScore * 100, zetten: tik, gewonnen: false, detail: "verloren met " + pScore + " tegen " + aScore }); return; }
    raf = requestAnimationFrame(lus);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();