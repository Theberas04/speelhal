// Flipperkast: houd de bal in het spel met de flippers.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 360, H = 520;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Links en rechts sturen de flippers. Houd de bal in het spel en raak de bumpers.";
  vlak.appendChild(klad);

  var bal, bumpers, score, klaar, raf = 0, laatste = 0, links, rechts, linkerHoek, rechterHoek;

  function nieuw() {
    bal = { x: B - 80, y: 120, vx: -2.2, vy: 1.5, r: 9 };
    bumpers = [{ x: 120, y: 150, r: 22 }, { x: 240, y: 190, r: 22 }, { x: 180, y: 90, r: 22 }];
    score = 0; klaar = false; laatste = 0; links = false; rechts = false; linkerHoek = 0.5; rechterHoek = Math.PI - 0.5;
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
    linkerHoek += ((links ? -0.5 : 0.5) - linkerHoek) * 0.3 * dt;
    rechterHoek += ((rechts ? Math.PI + 0.5 : Math.PI - 0.5) - rechterHoek) * 0.3 * dt;
    bal.vy += 0.22 * dt;
    bal.x += bal.vx * dt; bal.y += bal.vy * dt;
    if (bal.x < bal.r) { bal.x = bal.r; bal.vx = Math.abs(bal.vx); }
    if (bal.x > B - bal.r) { bal.x = B - bal.r; bal.vx = -Math.abs(bal.vx); }
    if (bal.y < bal.r) { bal.y = bal.r; bal.vy = Math.abs(bal.vy); }
    bumpers.forEach(function (b) {
      var dx = bal.x - b.x, dy = bal.y - b.y, d = Math.hypot(dx, dy);
      if (d < b.r + bal.r) {
        var nx = dx / d, ny = dy / d;
        bal.x = b.x + nx * (b.r + bal.r); bal.y = b.y + ny * (b.r + bal.r);
        bal.vx = nx * 6; bal.vy = ny * 6; score += 10; Speelhal.bezig(score);
      }
    });
    flipper(90, H - 70, linkerHoek, links);
    flipper(B - 90, H - 70, rechterHoek, rechts);
    if (bal.y > H + 20) {
      klaar = true; cancelAnimationFrame(raf);
      Speelhal.klaar({ score: score, gewonnen: false, detail: score + " punten" });
    }
  }
  function flipper(px, py, hoek, actief) {
    var ex = px + Math.cos(hoek) * 60, ey = py + Math.sin(hoek) * 60;
    var dx = ex - px, dy = ey - py, l = dx * dx + dy * dy;
    var t = Math.max(0, Math.min(1, ((bal.x - px) * dx + (bal.y - py) * dy) / l));
    var cx = px + t * dx, cy = py + t * dy;
    if (Math.hypot(bal.x - cx, bal.y - cy) < bal.r + 7) {
      bal.x = cx; bal.y = cy - bal.r - 7;
      bal.vy = -8; bal.vx += (bal.x - px) * 0.03;
      if (actief) bal.vy = -11;
    }
  }

  function teken() {
    stift.fillStyle = "#12121c"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#1c2740"; stift.fillRect(14, 14, B - 28, H - 28);
    bumpers.forEach(function (b) {
      stift.fillStyle = "#f4a51c"; stift.beginPath(); stift.arc(b.x, b.y, b.r, 0, Math.PI * 2); stift.fill();
      stift.fillStyle = "#fff"; stift.beginPath(); stift.arc(b.x, b.y, b.r * 0.4, 0, Math.PI * 2); stift.fill();
    });
    stift.strokeStyle = "#dfe6ee"; stift.lineWidth = 7;
    var lx = 90 + Math.cos(linkerHoek) * 60, ly = H - 70 + Math.sin(linkerHoek) * 60;
    stift.beginPath(); stift.moveTo(90, H - 70); stift.lineTo(lx, ly); stift.stroke();
    var rx = B - 90 + Math.cos(rechterHoek) * 60, ry = H - 70 + Math.sin(rechterHoek) * 60;
    stift.beginPath(); stift.moveTo(B - 90, H - 70); stift.lineTo(rx, ry); stift.stroke();
    stift.fillStyle = "#e8eef6"; stift.beginPath(); stift.arc(bal.x, bal.y, bal.r, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#fff"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Score " + score, 20, 34);
  }

  document.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") links = true; if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") rechts = true; });
  document.addEventListener("keyup", function (e) { if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") links = false; if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") rechts = false; });
  doek.addEventListener("pointerdown", function (e) { var r = doek.getBoundingClientRect(); if ((e.clientX - r.left) < r.width / 2) links = true; else rechts = true; });
  doek.addEventListener("pointerup", function () { links = false; rechts = false; });
  doek.addEventListener("pointercancel", function () { links = false; rechts = false; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
