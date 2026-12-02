// Sneeuwballengevecht: gooi sneeuwballen naar de tegenstander en ontwijk de zijne.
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

  var ik, vijand, ballen, levens, score, klaar, anim = null, begin, vorige, teller, omhoog = false, omlaag = false;

  function nieuw() {
    if (anim) cancelAnimationFrame(anim);
    ik = { x: 50, y: H - 70 };
    vijand = { x: W - 50, y: H / 2 };
    ballen = []; levens = 3; score = 0; klaar = false; begin = Date.now(); vorige = 0; teller = 0;
    omhoog = false; omlaag = false;
    uitleg.textContent = "Tik op de vijand om te gooien. Beweeg met de pijltjes op en neer om te ontwijken.";
    Speelhal.bezig(0);
    anim = requestAnimationFrame(loop);
  }

  function loop(t) {
    if (klaar) return;
    if (!vorige) vorige = t;
    var dt = Math.min(2, (t - vorige) / 16); vorige = t;
    if (omhoog) ik.y -= 4 * dt;
    if (omlaag) ik.y += 4 * dt;
    ik.y = Math.max(40, Math.min(H - 40, ik.y));
    vijand.y += (ik.y - vijand.y) * 0.02 * dt;
    teller += dt;
    if (teller > Math.max(40, 90 - score / 10)) {
      teller = 0;
      gooi(vijand, ik, "#f59e0b");
    }
    ballen.forEach(function (b) { b.x += b.vx * dt; b.y += b.vy * dt; });
    ballen = ballen.filter(function (b) { return b.x > -20 && b.x < W + 20 && b.y > -20 && b.y < H + 20; });
    for (var i = 0; i < ballen.length; i++) {
      var b = ballen[i];
      if (b.van === "ik") {
        if (Math.hypot(b.x - vijand.x, b.y - vijand.y) < 22) { b.weg = true; score += 100; Speelhal.bezig(score); }
      } else if (Math.hypot(b.x - ik.x, b.y - ik.y) < 22) {
        b.weg = true; levens--; if (levens <= 0) return einde();
      }
    }
    ballen = ballen.filter(function (b) { return !b.weg; });
    anim = requestAnimationFrame(loop);
  }

  function gooi(van, naar, kleur) {
    var dx = naar.x - van.x, dy = naar.y - van.y, d = Math.hypot(dx, dy) || 1;
    ballen.push({ x: van.x, y: van.y, vx: dx / d * 4, vy: dy / d * 4, van: van === ik ? "ik" : "vijand", kleur: kleur });
  }

  function schiet(e) {
    if (klaar) return;
    var r = canvas.getBoundingClientRect();
    var mx = e.clientX - r.left, my = e.clientY - r.top;
    gooi(ik, { x: mx, y: my }, "#e5e7eb");
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: score >= 300, detail: "je raakte " + (score / 100) + " keer" });
    uitleg.textContent = "Afgelopen! Je scoorde " + score + ".";
  }

  function teken() {
    ctx.fillStyle = "#e0f2fe"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#f8fafc"; ctx.fillRect(0, H - 30, W, 30);
    // ik
    ctx.fillStyle = "#2563eb";
    ctx.beginPath(); ctx.arc(ik.x, ik.y, 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(ik.x - 5, ik.y - 4, 3, 0, Math.PI * 2); ctx.arc(ik.x + 5, ik.y - 4, 3, 0, Math.PI * 2); ctx.fill();
    // vijand
    ctx.fillStyle = "#c0272d";
    ctx.beginPath(); ctx.arc(vijand.x, vijand.y, 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(vijand.x - 5, vijand.y - 4, 3, 0, Math.PI * 2); ctx.arc(vijand.x + 5, vijand.y - 4, 3, 0, Math.PI * 2); ctx.fill();
    // ballen
    ballen.forEach(function (b) { ctx.fillStyle = b.kleur; ctx.beginPath(); ctx.arc(b.x, b.y, 8, 0, Math.PI * 2); ctx.fill(); });
    ctx.fillStyle = "#334155"; ctx.font = "14px sans-serif";
    ctx.fillText("score " + score + "   levens " + levens, 12, 22);
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowUp") omhoog = true;
    if (e.key === "ArrowDown") omlaag = true;
  });
  document.addEventListener("keyup", function (e) {
    if (e.key === "ArrowUp") omhoog = false;
    if (e.key === "ArrowDown") omlaag = false;
  });
  canvas.addEventListener("pointerdown", schiet);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
