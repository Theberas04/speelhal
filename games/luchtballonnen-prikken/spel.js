// Luchtballonnen prikken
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
  klad.textContent = "Tik op de ballonnen; raak de bommen niet.";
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

  var ballonnen, score, levens, spawnTeller;

  function nieuw() {
    stop();
    ballonnen = []; score = 0; levens = 3; spawnTeller = 0.3; klaar = false; laatste = 0;
    Speelhal.bezig(0);
    rafId = requestAnimationFrame(loop);
  }
  function loop(ts) {
    if (klaar) return;
    if (!laatste) laatste = ts;
    var dt = Math.min(50, ts - laatste) / 1000;
    laatste = ts;
    spawnTeller += dt;
    if (spawnTeller > 0.7) {
      spawnTeller = 0;
      ballonnen.push({ x: 34 + Math.random() * (W - 68), y: H + 20, v: -(70 + Math.random() * 80), bom: Math.random() < 0.28, wiebel: Math.random() * 6 });
    }
    ballonnen.forEach(function (b) { b.y += b.v * dt; b.x += Math.sin(ts / 700 + b.wiebel) * 0.4; });
    ballonnen = ballonnen.filter(function (b) { return b.y < H + 40 && b.y > -40; });
    teken();
    rafId = requestAnimationFrame(loop);
  }
  function teken() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#cfe8ff"; ctx.fillRect(0, 0, W, H);
    ballonnen.forEach(function (b) {
      ctx.strokeStyle = "#888"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(b.x, b.y + 18); ctx.lineTo(b.x, b.y + 30); ctx.stroke();
      ctx.fillStyle = b.bom ? "#1b1f2a" : "#e0532b"; ctx.beginPath(); ctx.ellipse(b.x, b.y, 18, 22, 0, 0, Math.PI * 2); ctx.fill();
      if (b.bom) { ctx.fillStyle = "#f2a33c"; ctx.beginPath(); ctx.arc(b.x, b.y - 20, 4, 0, Math.PI * 2); ctx.fill(); }
    });
    tekst("Geprikt: " + score + "   Levens: " + levens, 26);
  }
  function prik(x, y) {
    if (klaar) return;
    for (var i = 0; i < ballonnen.length; i++) {
      var b = ballonnen[i];
      if (Math.hypot(x - b.x, y - b.y) < 24) {
        ballonnen.splice(i, 1);
        if (b.bom) { levens--; if (levens <= 0) { einde(); return; } }
        else { score++; Speelhal.bezig(score); }
        teken();
        return;
      }
    }
  }
  function einde() { klaar = true; stop(); Speelhal.klaar({ score: score, gewonnen: score >= 12, detail: score + " ballonnen geprikt" }); }
  canvas.addEventListener("pointerdown", function (e) { var p = pos(e); prik(p.x, p.y); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
