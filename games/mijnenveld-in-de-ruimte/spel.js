// Mijnenveld in de ruimte
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 480, H = 360;
  var doek = document.createElement("canvas"); doek.width = B; doek.height = H; vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var schip, mijnen, score, levens, gedaan, raf = 0, laatste = 0, toetsen = {}, niveau, spawn, spawnWacht;

  function nieuw() {
    schip = { x: 30, y: H / 2, r: 10 };
    mijnen = []; score = 0; levens = 3; gedaan = false; niveau = 0; spawnWacht = 0;
    Speelhal.bezig(0); laatste = 0;
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }

  function loop(ts) {
    if (!laatste) laatste = ts;
    var dt = Math.min(40, ts - laatste) / 16.67; laatste = ts;
    if (!gedaan) stap(dt);
    teken();
    raf = requestAnimationFrame(loop);
  }

  function stap(dt) {
    var s = 4 * dt;
    if (toetsen["arrowup"] || toetsen["w"]) schip.y -= s;
    if (toetsen["arrowdown"] || toetsen["s"]) schip.y += s;
    if (toetsen["arrowleft"] || toetsen["a"]) schip.x = Math.max(16, schip.x - s);
    if (toetsen["arrowright"] || toetsen["d"]) schip.x = Math.min(B - 40, schip.x + s);
    schip.y = Math.max(12, Math.min(H - 12, schip.y));

    spawnWacht -= dt;
    if (spawnWacht <= 0) {
      spawnWacht = Math.max(14, 34 - niveau * 3);
      var grens = 40 + niveau * 4;
      mijnen.push({ x: B + 20, y: 12 + Math.random() * (H - 24), r: 9 + Math.random() * (4 + grens / 10), dr: 2.2 + niveau * 0.4, hoek: Math.random() * Math.PI * 2 });
    }
    mijnen.forEach(function (m) { m.x -= m.dr * dt; m.hoek += 0.05 * dt; });
    mijnen = mijnen.filter(function (m) { return m.x > -30; });

    mijnen.forEach(function (m) {
      if (gedaan) return;
      if (Math.hypot(schip.x - m.x, schip.y - m.y) < m.r + schip.r) {
        levens--; Speelhal.bezig(score);
        mijnen = [];
        if (levens <= 0) einde(false);
      }
    });

    if (schip.x > B - 30) { niveau++; score += 50; schip = { x: 30, y: H / 2, r: 10 }; mijnen = []; Speelhal.bezig(score); }
  }

  function einde(gewonnen) { gedaan = true; Speelhal.klaar({ score: score, gewonnen: gewonnen, detail: "sector " + (niveau + 1) }); }

  function teken() {
    stift.fillStyle = "#05070d"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "rgba(255,255,255,0.5)";
    for (var i = 0; i < 40; i++) stift.fillRect((i * 97) % B, (i * 53) % H, 2, 2);
    stift.fillStyle = "#22c55e"; stift.fillRect(B - 14, 0, 14, H);
    stift.fillStyle = "#94a3b8"; stift.font = "12px system-ui, sans-serif"; stift.fillText("doel", B - 40, 16);
    mijnen.forEach(function (m) {
      stift.save(); stift.translate(m.x, m.y); stift.rotate(m.hoek);
      stift.fillStyle = "#ef4444";
      stift.beginPath();
      for (var i = 0; i < 8; i++) { var a = i / 8 * Math.PI * 2; var r = i % 2 ? m.r * 0.5 : m.r; if (i === 0) stift.moveTo(Math.cos(a) * r, Math.sin(a) * r); else stift.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
      stift.closePath(); stift.fill();
      stift.restore();
    });
    stift.fillStyle = "#38bdf8";
    stift.beginPath(); stift.moveTo(schip.x + schip.r, schip.y); stift.lineTo(schip.x - schip.r, schip.y - schip.r); stift.lineTo(schip.x - schip.r, schip.y + schip.r); stift.closePath(); stift.fill();
    stift.fillStyle = "#94a3b8"; stift.font = "14px system-ui, sans-serif";
    stift.fillText("Score " + score + "  Levens " + levens + "  Sector " + (niveau + 1), 10, H - 8);
  }

  document.addEventListener("keydown", function (e) { toetsen[e.key.toLowerCase()] = true; });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
