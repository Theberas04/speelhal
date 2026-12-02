// Meteorenjacht: schiet de meteoren kapot voor ze de stad onderaan raken.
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

  var schip, meteoren, kogels, levens, score, klaar, anim = null, begin, vorige, teller, links = false, rechts = false;

  function nieuw() {
    if (anim) cancelAnimationFrame(anim);
    schip = W / 2; meteoren = []; kogels = []; levens = 3; score = 0; klaar = false; begin = Date.now(); vorige = 0; teller = 0;
    links = false; rechts = false;
    uitleg.textContent = "Beweeg met de pijltjes of de muis en tik om te schieten. Laat geen meteoor inslaan.";
    Speelhal.bezig(0);
    anim = requestAnimationFrame(loop);
  }

  function loop(t) {
    if (klaar) return;
    if (!vorige) vorige = t;
    var dt = Math.min(2, (t - vorige) / 16); vorige = t;
    if (links) schip -= 5 * dt;
    if (rechts) schip += 5 * dt;
    schip = Math.max(20, Math.min(W - 20, schip));
    teller += dt;
    if (teller > Math.max(25, 70 - score / 30)) {
      teller = 0;
      meteoren.push({ x: 30 + Math.random() * (W - 60), y: -20, v: 0.9 + Math.random() * 1.4 + score / 4000, r: 14 + Math.random() * 8 });
    }
    meteoren.forEach(function (m) { m.y += m.v * dt; });
    kogels.forEach(function (k) { k.y -= 8 * dt; });
    kogels = kogels.filter(function (k) { return k.y > -10; });
    for (var i = meteoren.length - 1; i >= 0; i--) {
      var m = meteoren[i];
      for (var j = kogels.length - 1; j >= 0; j--) {
        if (Math.hypot(m.x - kogels[j].x, m.y - kogels[j].y) < m.r + 4) {
          meteoren.splice(i, 1); kogels.splice(j, 1); score += 50; Speelhal.bezig(score); break;
        }
      }
      if (meteoren[i] && meteoren[i].y > H - 30) { meteoren.splice(i, 1); levens--; if (levens <= 0) return einde(); }
    }
    anim = requestAnimationFrame(loop);
  }

  function schiet(e) {
    if (klaar) return;
    if (e) { var r = canvas.getBoundingClientRect(); schip = Math.max(20, Math.min(W - 20, e.clientX - r.left)); }
    kogels.push({ x: schip, y: H - 40 });
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: score >= 300, detail: score / 50 + " meteoren kapotgeschoten" });
    uitleg.textContent = "De stad is geraakt! Score " + score + ".";
  }

  function teken() {
    ctx.fillStyle = "#0b1220"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#1e293b";
    for (var i = 0; i < 30; i++) ctx.fillRect((i * 91) % W, (i * 61) % (H - 50), 2, 2);
    // stad
    ctx.fillStyle = "#334155"; ctx.fillRect(0, H - 30, W, 30);
    ctx.fillStyle = "#475569";
    for (var b = 0; b < 8; b++) ctx.fillRect(b * 44, H - 30 - (b % 3 + 1) * 8, 30, (b % 3 + 1) * 8);
    meteoren.forEach(function (m) {
      ctx.fillStyle = "#78716c";
      ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#a8a29e";
      ctx.beginPath(); ctx.arc(m.x - m.r / 3, m.y - m.r / 3, m.r / 3, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = "#facc15";
    kogels.forEach(function (k) { ctx.fillRect(k.x - 2, k.y, 4, 10); });
    // schip
    ctx.fillStyle = "#2563eb";
    ctx.beginPath(); ctx.moveTo(schip, H - 44); ctx.lineTo(schip - 16, H - 26); ctx.lineTo(schip + 16, H - 26); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#e2e8f0"; ctx.font = "14px sans-serif";
    ctx.fillText("score " + score + "   levens " + levens, 12, 22);
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") links = true;
    if (e.key === "ArrowRight") rechts = true;
    if (e.key === " ") schiet();
  });
  document.addEventListener("keyup", function (e) {
    if (e.key === "ArrowLeft") links = false;
    if (e.key === "ArrowRight") rechts = false;
  });
  canvas.addEventListener("pointerdown", schiet);
  canvas.addEventListener("pointermove", function (e) { if (!klaar) { var r = canvas.getBoundingClientRect(); schip = Math.max(20, Math.min(W - 20, e.clientX - r.left)); } });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
