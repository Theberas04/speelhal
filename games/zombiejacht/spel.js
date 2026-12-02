// Zombiejacht: houd de zombies van je af.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 520, H = 400;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Sleep om te bewegen, of gebruik de pijltjes. Klik of tik om te schieten.";
  vlak.appendChild(klad);

  var ik, zombies, kogels, score, hp, klaar, raf = 0, laatste = 0, wacht, doel, kogelTijd;

  function nieuw() {
    ik = { x: B / 2, y: H / 2 };
    zombies = []; kogels = []; score = 0; hp = 100; klaar = false; laatste = 0; wacht = 0; doel = { x: B / 2, y: 0 }; kogelTijd = 0;
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }

  function loop(ts) {
    if (klaar) return;
    if (!laatste) laatste = ts;
    var dt = Math.min(40, ts - laatste) / 16.67; laatste = ts;
    stap(dt);
    if (klaar) return;
    teken();
    raf = requestAnimationFrame(loop);
  }

  function stap(dt) {
    wacht -= dt;
    if (wacht <= 0) {
      var rand = Math.floor(Math.random() * 4), z;
      if (rand === 0) z = { x: Math.random() * B, y: -20 };
      else if (rand === 1) z = { x: Math.random() * B, y: H + 20 };
      else if (rand === 2) z = { x: -20, y: Math.random() * H };
      else z = { x: B + 20, y: Math.random() * H };
      z.zicht = "#5a7d4a"; zombies.push(z);
      wacht = Math.max(18, 60 - score * 1.5);
    }
    zombies.forEach(function (z) {
      var dx = ik.x - z.x, dy = ik.y - z.y, d = Math.hypot(dx, dy) || 1;
      z.x += dx / d * 0.9 * dt; z.y += dy / d * 0.9 * dt;
      if (Math.hypot(z.x - ik.x, z.y - ik.y) < 20) { hp -= 0.35 * dt; z.x = -30; }
    });
    kogels.forEach(function (b) { b.x += b.vx * dt; b.y += b.vy * dt; });
    kogels.forEach(function (b) {
      zombies.forEach(function (z) {
        if (!z.dood && Math.hypot(b.x - z.x, b.y - z.y) < 14) { z.dood = true; score += 10; Speelhal.bezig(score); b.dood = true; }
      });
    });
    zombies = zombies.filter(function (z) { return !z.dood; });
    kogels = kogels.filter(function (b) { return !b.dood && b.x > -10 && b.x < B + 10 && b.y > -10 && b.y < H + 10; });
    if (hp <= 0) eindig();
  }
  function eindig() { klaar = true; cancelAnimationFrame(raf); Speelhal.klaar({ score: score, gewonnen: false, detail: "overrompeld" }); }

  function schiet(px, py) {
    if (klaar) return;
    var dx = px - ik.x, dy = py - ik.y, d = Math.hypot(dx, dy) || 1;
    kogels.push({ x: ik.x, y: ik.y, vx: dx / d * 7, vy: dy / d * 7 });
  }

  function teken() {
    stift.fillStyle = "#20261f"; stift.fillRect(0, 0, B, H);
    stift.strokeStyle = "rgba(255,255,255,0.04)";
    for (var x = 0; x < B; x += 40) { stift.beginPath(); stift.moveTo(x, 0); stift.lineTo(x, H); stift.stroke(); }
    for (var y = 0; y < H; y += 40) { stift.beginPath(); stift.moveTo(0, y); stift.lineTo(B, y); stift.stroke(); }
    zombies.forEach(function (z) {
      stift.fillStyle = "#5a7d4a"; stift.beginPath(); stift.arc(z.x, z.y, 12, 0, Math.PI * 2); stift.fill();
      stift.fillStyle = "#c0392b"; stift.beginPath(); stift.arc(z.x - 4, z.y - 2, 2.5, 0, Math.PI * 2); stift.fill();
      stift.beginPath(); stift.arc(z.x + 4, z.y - 2, 2.5, 0, Math.PI * 2); stift.fill();
    });
    kogels.forEach(function (b) { stift.fillStyle = "#f4c020"; stift.beginPath(); stift.arc(b.x, b.y, 4, 0, Math.PI * 2); stift.fill(); });
    stift.fillStyle = "#2f6ed4"; stift.beginPath(); stift.arc(ik.x, ik.y, 14, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#fff";
    stift.beginPath(); stift.arc(ik.x - 4, ik.y - 3, 3, 0, Math.PI * 2); stift.fill();
    stift.beginPath(); stift.arc(ik.x + 4, ik.y - 3, 3, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#0f9d58"; stift.fillRect(14, H - 26, 200 * Math.max(0, hp) / 100, 12);
    stift.strokeStyle = "#fff"; stift.strokeRect(14, H - 26, 200, 12);
    stift.fillStyle = "#fff"; stift.font = "bold 16px system-ui, sans-serif";
    stift.fillText("Score " + score, 14, 26);
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowleft" || k === "a") ik.x -= 18;
    if (k === "arrowright" || k === "d") ik.x += 18;
    if (k === "arrowup" || k === "w") ik.y -= 18;
    if (k === "arrowdown" || k === "s") ik.y += 18;
    ik.x = Math.max(14, Math.min(B - 14, ik.x)); ik.y = Math.max(14, Math.min(H - 14, ik.y));
    if (k === " ") schiet(doel.x, doel.y);
  });
  var sleep = null;
  doek.addEventListener("pointerdown", function (e) {
    var r = doek.getBoundingClientRect();
    var q = { x: (e.clientX - r.left) * B / r.width, y: (e.clientY - r.top) * H / r.height };
    doel = q; schiet(q.x, q.y);
  });
  doek.addEventListener("pointermove", function (e) {
    var r = doek.getBoundingClientRect();
    doel = { x: (e.clientX - r.left) * B / r.width, y: (e.clientY - r.top) * H / r.height };
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
