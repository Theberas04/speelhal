// Asteroids met splitstenen
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 480, H = 360;
  var WORMGAT = false;
  var doek = document.createElement("canvas"); doek.width = B; doek.height = H; vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var schip, kogels, stenen, score, levens, gedaan, raf = 0, laatste = 0, toetsen = {}, poortA = { x: 70, y: 70 }, poortB = { x: B - 70, y: H - 70 }, poortWacht = 0;

  function nieuw() {
    schip = { x: B / 2, y: H / 2, vx: 0, vy: 0, hoek: -Math.PI / 2 };
    kogels = []; score = 0; levens = 3; gedaan = false; poortWacht = 0;
    stenen = [];
    for (var i = 0; i < 5; i++) stenen.push(newSteen());
    Speelhal.bezig(0); laatste = 0;
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }

  function newSteen(maat) {
    maat = maat || 3;
    var x, y;
    do { x = Math.random() * B; y = Math.random() * H; } while (Math.hypot(x - schip.x, y - schip.y) < 110);
    var hoek = Math.random() * Math.PI * 2, sp = 0.6 + Math.random() * 0.8;
    return { x: x, y: y, vx: Math.cos(hoek) * sp, vy: Math.sin(hoek) * sp, maat: maat, r: maat * 12 };
  }

  function loop(ts) {
    if (!laatste) laatste = ts;
    var dt = Math.min(40, ts - laatste) / 16.67; laatste = ts;
    if (!gedaan) stap(dt);
    teken();
    raf = requestAnimationFrame(loop);
  }

  function wikkel(o) { if (o.x < 0) o.x += B; if (o.x > B) o.x -= B; if (o.y < 0) o.y += H; if (o.y > H) o.y -= H; }

  function stap(dt) {
    if (toetsen["arrowleft"] || toetsen["a"]) schip.hoek -= 0.06 * dt;
    if (toetsen["arrowright"] || toetsen["d"]) schip.hoek += 0.06 * dt;
    if (toetsen["arrowup"] || toetsen["w"]) { schip.vx += Math.cos(schip.hoek) * 0.12 * dt; schip.vy += Math.sin(schip.hoek) * 0.12 * dt; }
    schip.vx *= 0.99; schip.vy *= 0.99;
    schip.x += schip.vx * dt; schip.y += schip.vy * dt; wikkel(schip);

    if (WORMGAT) {
      poortWacht = Math.max(0, poortWacht - dt);
      if (!poortWacht) {
        if (Math.hypot(schip.x - poortA.x, schip.y - poortA.y) < 16) { schip.x = poortB.x; schip.y = poortB.y; poortWacht = 30; }
        else if (Math.hypot(schip.x - poortB.x, schip.y - poortB.y) < 16) { schip.x = poortA.x; schip.y = poortA.y; poortWacht = 30; }
      }
    }

    kogels.forEach(function (k) { k.x += k.vx * dt; k.y += k.vy * dt; k.leeft -= dt; });
    kogels = kogels.filter(function (k) { return k.leeft > 0; });
    stenen.forEach(function (s) { s.x += s.vx * dt; s.y += s.vy * dt; wikkel(s); });

    // kogels tegen stenen
    kogels.forEach(function (k) {
      stenen.forEach(function (s) {
        if (s.dood) return;
        if (Math.hypot(k.x - s.x, k.y - s.y) < s.r) {
          k.leeft = 0; s.dood = true;
          score += s.maat === 3 ? 20 : s.maat === 2 ? 50 : 100;
          if (s.maat > 1) { for (var i = 0; i < 2; i++) { var kind = newSteen(s.maat - 1); kind.x = s.x; kind.y = s.y; stenen.push(kind); } }
          Speelhal.bezig(score);
        }
      });
    });
    stenen = stenen.filter(function (s) { return !s.dood; });
    if (!stenen.length) { for (var i = 0; i < 5; i++) stenen.push(newSteen()); }

    // inslag op schip
    stenen.forEach(function (s) {
      if (gedaan) return;
      if (Math.hypot(schip.x - s.x, schip.y - s.y) < s.r + 8) {
        levens--; Speelhal.bezig(score);
        schip.x = B / 2; schip.y = H / 2; schip.vx = 0; schip.vy = 0;
        if (levens <= 0) einde(false);
      }
    });
  }

  function teken() {
    stift.fillStyle = "#0e1117"; stift.fillRect(0, 0, B, H);
    if (WORMGAT) {
      [poortA, poortB].forEach(function (p) {
        stift.strokeStyle = "#38bdf8"; stift.lineWidth = 3;
        stift.beginPath(); stift.arc(p.x, p.y, 15, 0, Math.PI * 2); stift.stroke();
        stift.beginPath(); stift.arc(p.x, p.y, 8, 0, Math.PI * 2); stift.stroke();
      });
    }
    stenen.forEach(function (s) {
      stift.fillStyle = "#94a3b8";
      stift.beginPath();
      for (var i = 0; i <= 8; i++) { var a = i / 8 * Math.PI * 2; var rr = s.r * (0.8 + 0.2 * ((i * 7) % 3) / 3); var px = s.x + Math.cos(a) * rr, py = s.y + Math.sin(a) * rr; if (i === 0) stift.moveTo(px, py); else stift.lineTo(px, py); }
      stift.closePath(); stift.fill();
    });
    kogels.forEach(function (k) { stift.fillStyle = "#fff"; stift.fillRect(k.x - 2, k.y - 2, 4, 4); });
    stift.save();
    stift.translate(schip.x, schip.y); stift.rotate(schip.hoek);
    stift.fillStyle = "#38bdf8";
    stift.beginPath(); stift.moveTo(14, 0); stift.lineTo(-10, -9); stift.lineTo(-6, 0); stift.lineTo(-10, 9); stift.closePath(); stift.fill();
    stift.restore();
    if (toetsen["arrowup"] || toetsen["w"]) { stift.fillStyle = "#fbbf24"; stift.beginPath(); stift.arc(schip.x - Math.cos(schip.hoek) * 16, schip.y - Math.sin(schip.hoek) * 16, 4, 0, Math.PI * 2); stift.fill(); }
    stift.fillStyle = "#94a3b8"; stift.font = "14px system-ui, sans-serif";
    stift.fillText("Score " + score + "  Levens " + levens, 10, H - 8);
  }

  function schiet() { if (gedaan) return; kogels.push({ x: schip.x + Math.cos(schip.hoek) * 16, y: schip.y + Math.sin(schip.hoek) * 16, vx: Math.cos(schip.hoek) * 7, vy: Math.sin(schip.hoek) * 7, leeft: 60 }); }
  function einde(gewonnen) { gedaan = true; Speelhal.klaar({ score: score, gewonnen: gewonnen, detail: "geraakte stenen" }); }

  document.addEventListener("keydown", function (e) { var k = e.key.toLowerCase(); toetsen[k] = true; if (k === " ") { e.preventDefault(); schiet(); } });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
