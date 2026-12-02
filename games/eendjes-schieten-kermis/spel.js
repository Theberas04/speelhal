// Eendjes schieten op de kermis
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 360, H = 480;
  var canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  canvas.style.cssText = "touch-action:none;background:#eef4ff;";
  vlak.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik op de eendjes om ze te raken.";
  vlak.appendChild(klad);
  var rafId = 0, laatste = 0, klaar = false;
  function stop() { if (rafId) { cancelAnimationFrame(rafId); rafId = 0; } }
  function pos(e) {
    var r = canvas.getBoundingClientRect();
    var t = (e.touches && e.touches[0]) ? e.touches[0] : e;
    return { x: (t.clientX - r.left) * W / r.width, y: (t.clientY - r.top) * H / r.height };
  }
  function tekst(s, y, kleur) {
    ctx.fillStyle = kleur || "#1b1f2a";
    ctx.font = "bold 17px system-ui, sans-serif";
    ctx.fillText(s, 12, y);
  }

  var eenden, score, spawnTeller, totaal, richtingTijd;

  function nieuw() {
    stop();
    eenden = []; score = 0; spawnTeller = 0.3; totaal = 0; richtingTijd = 0; klaar = false; laatste = 0;
    Speelhal.bezig(0);
    rafId = requestAnimationFrame(loop);
  }
  function loop(ts) {
    if (klaar) return;
    if (!laatste) laatste = ts;
    var dt = Math.min(50, ts - laatste) / 1000;
    laatste = ts;
    totaal += dt; spawnTeller += dt;
    if (spawnTeller > 0.75) {
      spawnTeller = 0;
      var heen = Math.random() < 0.5;
      eenden.push({ x: heen ? -20 : W + 20, y: 70 + Math.random() * (H - 160), v: (heen ? 1 : -1) * (70 + Math.random() * 70) });
    }
    eenden.forEach(function (e) { e.x += e.v * dt; });
    eenden = eenden.filter(function (e) { return e.x > -30 && e.x < W + 30; });
    if (totaal > 40) { einde(); return; }
    teken();
    rafId = requestAnimationFrame(loop);
  }
  function teken() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#cfe8ff"; ctx.fillRect(0, 0, W, H);
    eenden.forEach(function (e) {
      ctx.fillStyle = "#f2c94c"; ctx.beginPath(); ctx.ellipse(e.x, e.y, 20, 14, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(e.v > 0 ? e.x + 16 : e.x - 16, e.y - 8, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#e8842b"; ctx.beginPath();
      var bx = e.v > 0 ? e.x + 26 : e.x - 26;
      ctx.moveTo(bx, e.y - 8); ctx.lineTo(bx + (e.v > 0 ? 10 : -10), e.y - 5); ctx.lineTo(bx, e.y - 2); ctx.closePath(); ctx.fill();
    });
    tekst("Geraakt: " + score + "   Tijd: " + Math.max(0, Math.ceil(40 - totaal)) + " s", 26);
  }
  function schiet(x, y) {
    if (klaar) return;
    for (var i = 0; i < eenden.length; i++) {
      if (Math.hypot(x - eenden[i].x, y - eenden[i].y) < 24) { eenden.splice(i, 1); score++; Speelhal.bezig(score); teken(); return; }
    }
  }
  function einde() { klaar = true; stop(); Speelhal.klaar({ score: score, gewonnen: score >= 12, detail: score + " eendjes geraakt" }); }
  canvas.addEventListener("pointerdown", function (e) { var p = pos(e); schiet(p.x, p.y); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
