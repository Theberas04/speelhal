// Zweefparachute: daal rustig neer en ontwijk de vogels die langsvliegen.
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

  var px, vogels, afstand, niveau, klaar, anim = null, begin, vorige, teller, links = false, rechts = false;

  function nieuw() {
    if (anim) cancelAnimationFrame(anim);
    px = W / 2; vogels = []; afstand = 0; niveau = 1; teller = 0;
    klaar = false; begin = Date.now(); vorige = 0; links = false; rechts = false;
    uitleg.textContent = "Beweeg met de pijltjes of veeg over het scherm. Ontwijk de vogels en bereik de grond.";
    Speelhal.bezig(0);
    anim = requestAnimationFrame(loop);
  }

  function loop(t) {
    if (klaar) return;
    if (!vorige) vorige = t;
    var dt = Math.min(2, (t - vorige) / 16); vorige = t;
    if (links) px -= 4 * dt;
    if (rechts) px += 4 * dt;
    px = Math.max(20, Math.min(W - 20, px));
    afstand += 0.6 * dt;
    teller += dt;
    if (teller > Math.max(30, 70 - niveau * 5)) {
      teller = 0;
      vogels.push({ x: Math.random() < 0.5 ? -20 : W + 20, y: 40 + Math.random() * 200, vx: 0 });
      var v = vogels[vogels.length - 1];
      v.vx = (v.x < 0 ? 1 : -1) * (1.2 + Math.random() * (1 + niveau * 0.3));
    }
    vogels.forEach(function (v) { v.x += v.vx * dt; });
    vogels = vogels.filter(function (v) { return v.x > -30 && v.x < W + 30; });
    // botsing
    for (var i = 0; i < vogels.length; i++) {
      if (Math.abs(vogels[i].x - px) < 20 && Math.abs(vogels[i].y - (H - 90)) < 22) return bots();
    }
    Speelhal.bezig(Math.round(afstand));
    teken();
    anim = requestAnimationFrame(loop);
  }

  function bots() {
    klaar = true;
    Speelhal.klaar({ score: Math.round(afstand) + niveau * 50, tijdMs: Date.now() - begin, gewonnen: false, detail: "tegen een vogel gevlogen op niveau " + niveau });
    uitleg.textContent = "Botsing! Je kwam tot niveau " + niveau + ".";
    teken();
  }

  function teken() {
    var lucht = ctx.createLinearGradient(0, 0, 0, H);
    lucht.addColorStop(0, "#bae6fd"); lucht.addColorStop(1, "#e0f2fe");
    ctx.fillStyle = lucht; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#86efac";
    ctx.fillRect(0, H - 30, W, 30);
    // wolken
    ctx.fillStyle = "rgba(255,255,255,.7)";
    for (var i = 0; i < 5; i++) {
      var cy = ((i * 90 + afstand * 2) % (H + 60)) - 30;
      ctx.beginPath(); ctx.ellipse((i * 111) % W, cy, 30, 14, 0, 0, Math.PI * 2); ctx.fill();
    }
    // vogels
    vogels.forEach(function (v) {
      ctx.strokeStyle = "#334155"; ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(v.x - 12, v.y); ctx.lineTo(v.x, v.y - 6); ctx.lineTo(v.x + 12, v.y);
      ctx.stroke();
    });
    // parachute
    var py = H - 90;
    ctx.fillStyle = "#f59e0b";
    ctx.beginPath(); ctx.arc(px, py - 30, 24, Math.PI, 0); ctx.fill();
    ctx.strokeStyle = "#92400e"; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(px - 22, py - 30); ctx.lineTo(px - 8, py); ctx.moveTo(px + 22, py - 30); ctx.lineTo(px + 8, py);
    ctx.stroke();
    ctx.fillStyle = "#2563eb";
    ctx.beginPath(); ctx.arc(px, py - 8, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#334155"; ctx.font = "13px sans-serif";
    ctx.fillText("niveau " + niveau + "  hoogte " + Math.max(0, Math.round(400 - afstand * 0.6)), 12, 22);
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") links = true;
    else if (e.key === "ArrowRight") rechts = true;
  });
  document.addEventListener("keyup", function (e) {
    if (e.key === "ArrowLeft") links = false;
    else if (e.key === "ArrowRight") rechts = false;
  });
  canvas.addEventListener("pointerdown", function (e) {
    var r = canvas.getBoundingClientRect();
    if (e.clientX - r.left < W / 2) links = true; else rechts = true;
  });
  canvas.addEventListener("pointerup", function () { links = false; rechts = false; });
  canvas.addEventListener("pointerleave", function () { links = false; rechts = false; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
