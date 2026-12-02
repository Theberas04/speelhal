// Ringenvlucht: houd het vliegtuigje op hoogte en vlieg door de ringen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 340, H = 380;
  var canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  canvas.style.touchAction = "none";
  var ctx = canvas.getContext("2d");
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  vlak.appendChild(canvas); vlak.appendChild(uitleg);

  var py, vy, ringen, score, geraakt, klaar, anim = null, begin, vorige, teller, omhoog = false, omlaag = false, doel;

  function nieuw() {
    if (anim) cancelAnimationFrame(anim);
    py = H / 2; vy = 0; ringen = []; score = 0; geraakt = 0; klaar = false; begin = Date.now(); vorige = 0; teller = 0;
    omhoog = false; omlaag = false; doel = H / 2;
    uitleg.textContent = "Beweeg met de pijltjes of de muis. Vlieg door de ringen en raak de randen niet.";
    Speelhal.bezig(0);
    anim = requestAnimationFrame(loop);
  }

  function loop(t) {
    if (klaar) return;
    if (!vorige) vorige = t;
    var dt = Math.min(2, (t - vorige) / 16); vorige = t;
    var richt = 0;
    if (omhoog) richt -= 4;
    if (omlaag) richt += 4;
    if (doel !== null) { richt += (doel - py) * 0.08; }
    vy += richt * 0.06 * dt;
    vy *= 0.94;
    py += vy * dt;
    py = Math.max(16, Math.min(H - 16, py));
    if (py <= 16 || py >= H - 16) vy = 0;

    teller += dt;
    if (teller > Math.max(40, 90 - score / 10)) {
      teller = 0;
      ringen.push({ x: W + 30, y: 40 + Math.random() * (H - 80), g: false });
    }
    ringen.forEach(function (r) { r.x -= (2.2 + score / 300) * dt; });
    for (var i = ringen.length - 1; i >= 0; i--) {
      var r = ringen[i];
      if (!r.g && Math.abs(r.x - 50) < 8) {
        r.g = true;
        if (Math.abs(py - r.y) < 34) { score += 50; Speelhal.bezig(score); }
        else { geraakt++; if (geraakt >= 3) return einde(); }
      }
      if (r.x < -30) ringen.splice(i, 1);
    }
    teken();
    anim = requestAnimationFrame(loop);
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: score >= 200, detail: "ringen gepasseerd: " + (score / 50) });
    uitleg.textContent = "Afgelopen! Score " + score + ".";
  }

  function teken() {
    var lucht = ctx.createLinearGradient(0, 0, 0, H);
    lucht.addColorStop(0, "#7dd3fc"); lucht.addColorStop(1, "#e0f2fe");
    ctx.fillStyle = lucht; ctx.fillRect(0, 0, W, H);
    ringen.forEach(function (r) {
      ctx.strokeStyle = r.g ? "#94a3b8" : "#f59e0b";
      ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(r.x, r.y, 34, 0, Math.PI * 2); ctx.stroke();
    });
    // vliegtuigje
    ctx.fillStyle = "#c0272d";
    ctx.beginPath();
    ctx.moveTo(50, py); ctx.lineTo(24, py + 10); ctx.lineTo(30, py); ctx.lineTo(24, py - 10); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#1e40af";
    ctx.beginPath(); ctx.moveTo(40, py); ctx.lineTo(30, py - 18); ctx.lineTo(24, py - 18); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#334155"; ctx.font = "14px sans-serif";
    ctx.fillText("score " + score + "   levens " + (3 - geraakt), 12, 22);
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowUp") { omhoog = true; doel = null; }
    if (e.key === "ArrowDown") { omlaag = true; doel = null; }
  });
  document.addEventListener("keyup", function (e) {
    if (e.key === "ArrowUp") omhoog = false;
    if (e.key === "ArrowDown") omlaag = false;
    if (!omhoog && !omlaag) doel = null;
  });
  canvas.addEventListener("pointermove", function (e) {
    var r = canvas.getBoundingClientRect();
    doel = e.clientY - r.top;
  });
  canvas.addEventListener("pointerdown", function (e) {
    var r = canvas.getBoundingClientRect();
    doel = e.clientY - r.top;
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
