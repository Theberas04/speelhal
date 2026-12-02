// Blikgooien op een toren: trek de bal terug als een katapult en laat hem los.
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

  var START = { x: 60, y: H - 60 };
  var blikken, bal, slepen, sleepdoel, worpen, score, klaar, anim = null, begin, vorige;

  function nieuw() {
    if (anim) cancelAnimationFrame(anim);
    blikken = [];
    var basis = { x: W - 90, y: H - 70 };
    for (var laag = 0; laag < 3; laag++) {
      var aantal = 3 - laag;
      for (var i = 0; i < aantal; i++) {
        blikken.push({ x: basis.x + i * 26 - aantal * 6, y: basis.y - laag * 30, r: 13, weg: false });
      }
    }
    bal = null; slepen = false; sleepdoel = null; worpen = 3; score = 0; klaar = false; begin = Date.now(); vorige = 0;
    uitleg.textContent = "Trek vanaf de bal terug en laat los om te gooien. Je hebt 3 worpen.";
    Speelhal.bezig(0);
    anim = requestAnimationFrame(loop);
  }

  function loop(t) {
    if (klaar) return;
    if (!vorige) vorige = t;
    var dt = Math.min(2, (t - vorige) / 16); vorige = t;
    if (bal) {
      bal.vy += 0.45 * dt; bal.x += bal.vx * dt; bal.y += bal.vy * dt;
      if (bal.y > H + 30 || bal.x > W + 30 || bal.x < -30) return mis();
      blikken.forEach(function (b) {
        if (b.weg) return;
        if (Math.hypot(b.x - bal.x, b.y - bal.y) < b.r + bal.r) {
          b.weg = true; score += 100;
          bal.vx *= 0.4; bal.vy = Math.min(bal.vy, -1.5); bal.vy *= 0.5;
          Speelhal.bezig(score);
        }
      });
      if (Math.abs(bal.vy) < 0.5 && bal.y > H - 80) return mis();
    }
    teken();
    anim = requestAnimationFrame(loop);
  }

  function mis() {
    bal = null;
    worpen--;
    if (worpen <= 0) return einde();
    uitleg.textContent = "Nog " + worpen + " worpen. Score " + score + ".";
    if (!anim) anim = requestAnimationFrame(loop);
  }

  function einde() {
    klaar = true;
    var af = blikken.filter(function (b) { return b.weg; }).length;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: af >= 3, detail: af + " van 6 blikken om" });
    uitleg.textContent = "Klaar! " + af + " blikken om. Score " + score + ".";
  }

  function teken() {
    ctx.fillStyle = "#fef3c7"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#d6d3d1"; ctx.fillRect(0, H - 40, W, 40);
    blikken.forEach(function (b) {
      if (b.weg) return;
      ctx.fillStyle = "#94a3b8";
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#e2e8f0";
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r * 0.6, 0, Math.PI * 2); ctx.fill();
    });
    var bx = slept === true ? sleepdoel.x : START.x, by = slept === true ? sleepdoel.y : START.y;
    if (!bal) {
      ctx.fillStyle = "#b45309";
      ctx.beginPath(); ctx.arc(bx, by, 11, 0, Math.PI * 2); ctx.fill();
      if (slepen) {
        ctx.strokeStyle = "#c0272d"; ctx.lineWidth = 3; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(2 * START.x - bx, 2 * START.y - by); ctx.stroke();
        ctx.setLineDash([]);
      }
    } else {
      ctx.fillStyle = "#b45309";
      ctx.beginPath(); ctx.arc(bal.x, bal.y, bal.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = "#334155"; ctx.font = "14px sans-serif";
    ctx.fillText("worpen " + worpen + "   score " + score, 12, 22);
  }

  var slept = false;
  canvas.addEventListener("pointerdown", function (e) {
    if (klaar || bal) return;
    var r = canvas.getBoundingClientRect();
    var mx = e.clientX - r.left, my = e.clientY - r.top;
    if (Math.hypot(mx - START.x, my - START.y) < 40) { slepen = true; slept = true; sleepdoel = { x: mx, y: my }; }
  });
  canvas.addEventListener("pointermove", function (e) {
    if (!slepen) return;
    var r = canvas.getBoundingClientRect();
    sleepdoel = { x: e.clientX - r.left, y: e.clientY - r.top };
  });
  canvas.addEventListener("pointerup", function () {
    if (!slepen) return;
    slepen = false;
    var dx = START.x - sleepdoel.x, dy = START.y - sleepdoel.y;
    var kracht = Math.min(14, Math.hypot(dx, dy) / 12);
    var hoek = Math.atan2(dy, dx);
    bal = { x: START.x, y: START.y, vx: Math.cos(hoek) * kracht * 1.4, vy: Math.sin(hoek) * kracht * 1.4, r: 11 };
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
