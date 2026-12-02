// Watermeloen splitsen: beweeg met de muis of vinger door de watermeloenen om ze te splijten.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 340, H = 400;
  var canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  canvas.style.touchAction = "none";
  var ctx = canvas.getContext("2d");
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  vlak.appendChild(canvas); vlak.appendChild(uitleg);

  var meloenen, levens, score, klaar, anim = null, begin, vorige, teller, muis, vorigeMuis;

  function nieuw() {
    if (anim) cancelAnimationFrame(anim);
    meloenen = []; levens = 3; score = 0; klaar = false; begin = Date.now(); vorige = 0; teller = 0;
    muis = null; vorigeMuis = null;
    uitleg.textContent = "Beweeg met de muis of vinger door de watermeloenen om ze te splijten. Laat er niet te veel vallen.";
    Speelhal.bezig(0);
    anim = requestAnimationFrame(loop);
  }

  function loop(t) {
    if (klaar) return;
    if (!vorige) vorige = t;
    var dt = Math.min(2, (t - vorige) / 16); vorige = t;
    teller += dt;
    if (teller > Math.max(26, 70 - score / 15)) {
      teller = 0;
      meloenen.push({ x: 40 + Math.random() * (W - 80), y: H + 30, vx: (Math.random() * 2 - 1) * 0.6, vy: -(3.2 + Math.random() * 1.4), r: 22, heel: true });
    }
    meloenen.forEach(function (m) { m.vy += 0.06 * dt; m.x += m.vx * dt; m.y += m.vy * dt; });
    // snijden
    if (muis && vorigeMuis) {
      meloenen.forEach(function (m) {
        if (!m.heel) return;
        if (snijdt(vorigeMuis, muis, m)) { m.heel = false; m.gebroken = 12; score += 20; Speelhal.bezig(score); }
      });
    }
    vorigeMuis = muis ? { x: muis.x, y: muis.y } : null;
    for (var i = meloenen.length - 1; i >= 0; i--) {
      var m = meloenen[i];
      if (!m.heel) { m.gebroken -= dt; if (m.gebroken <= 0) meloenen.splice(i, 1); continue; }
      if (m.y > H + 60) { meloenen.splice(i, 1); levens--; if (levens <= 0) return einde(); }
    }
    anim = requestAnimationFrame(loop);
  }

  function snijdt(a, b, m) {
    // afstand van het lijnstuk a-b tot het middelpunt van de meloen
    var dx = b.x - a.x, dy = b.y - a.y;
    var len2 = dx * dx + dy * dy || 1;
    var t = Math.max(0, Math.min(1, ((m.x - a.x) * dx + (m.y - a.y) * dy) / len2));
    var px = a.x + t * dx, py = a.y + t * dy;
    return Math.hypot(px - m.x, py - m.y) < m.r;
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: score >= 200, detail: "meloenen gespleten: " + (score / 20) });
    uitleg.textContent = "Afgelopen! Score " + score + ".";
  }

  function teken() {
    var lucht = ctx.createLinearGradient(0, 0, 0, H);
    lucht.addColorStop(0, "#0f172a"); lucht.addColorStop(1, "#1e293b");
    ctx.fillStyle = lucht; ctx.fillRect(0, 0, W, H);
    meloenen.forEach(function (m) {
      if (m.heel) {
        ctx.fillStyle = "#16a34a";
        ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#166534"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(m.x - m.r * 0.6, m.y); ctx.lineTo(m.x + m.r * 0.6, m.y); ctx.stroke();
      } else {
        ctx.fillStyle = "#ef4444";
        ctx.beginPath(); ctx.arc(m.x - 10, m.y, m.r * 0.8, 0, Math.PI * 2); ctx.arc(m.x + 10, m.y + 4, m.r * 0.8, 0, Math.PI * 2); ctx.fill();
      }
    });
    ctx.fillStyle = "#e2e8f0"; ctx.font = "14px sans-serif";
    ctx.fillText("score " + score + "   levens " + levens, 12, 22);
  }

  function zet(e) {
    var r = canvas.getBoundingClientRect();
    muis = { x: e.clientX - r.left, y: e.clientY - r.top };
  }
  canvas.addEventListener("pointerdown", zet);
  canvas.addEventListener("pointermove", zet);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
