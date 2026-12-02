// Minigolf: sla de bal met zo weinig slagen in het putje.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 480, H = 340, RAND = 14;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Sleep vanaf de bal naar achteren en laat los om te slaan. Mik op het putje.";
  vlak.appendChild(klad);

  var bal, putje, muren, slagen, klaar, raf = 0, laatste = 0, slepen, sleep;

  function nieuw() {
    bal = { x: 90, y: 240, vx: 0, vy: 0, r: 9 };
    putje = { x: 400, y: 90, r: 15 };
    muren = [
      { x: 200, y: 140, w: 20, h: 180 }, { x: 300, y: 40, w: 20, h: 150 }
    ];
    slagen = 0; klaar = false; laatste = 0; slepen = false; sleep = null;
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
    bal.x += bal.vx * dt; bal.y += bal.vy * dt;
    bal.vx *= Math.pow(0.985, dt); bal.vy *= Math.pow(0.985, dt);
    if (Math.abs(bal.vx) < 0.04) bal.vx = 0;
    if (Math.abs(bal.vy) < 0.04) bal.vy = 0;
    if (bal.x < RAND + bal.r) { bal.x = RAND + bal.r; bal.vx = Math.abs(bal.vx); }
    if (bal.x > B - RAND - bal.r) { bal.x = B - RAND - bal.r; bal.vx = -Math.abs(bal.vx); }
    if (bal.y < RAND + bal.r) { bal.y = RAND + bal.r; bal.vy = Math.abs(bal.vy); }
    if (bal.y > H - RAND - bal.r) { bal.y = H - RAND - bal.r; bal.vy = -Math.abs(bal.vy); }
    muren.forEach(function (m) {
      var nx = Math.max(m.x, Math.min(bal.x, m.x + m.w)), ny = Math.max(m.y, Math.min(bal.y, m.y + m.h));
      if (Math.hypot(bal.x - nx, bal.y - ny) < bal.r) {
        bal.x += (bal.x - nx) * 0.2; bal.y += (bal.y - ny) * 0.2;
        bal.vx *= -0.6; bal.vy *= -0.6;
      }
    });
    if (Math.hypot(bal.x - putje.x, bal.y - putje.y) < putje.r && Math.hypot(bal.vx, bal.vy) < 3.5) {
      klaar = true; cancelAnimationFrame(raf);
      return Speelhal.klaar({ score: Math.max(0, (8 - slagen) * 20), gewonnen: true, zetten: slagen, detail: slagen + " slagen" });
    }
  }

  function teken() {
    stift.fillStyle = "#2f8f4a"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#256f3a"; stift.fillRect(RAND, RAND, B - 2 * RAND, H - 2 * RAND);
    stift.fillStyle = "#1c1c1c"; stift.beginPath(); stift.arc(putje.x, putje.y, putje.r, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#e8e8e8"; stift.fillRect(putje.x - 2, putje.y - 34, 4, 30);
    muren.forEach(function (m) { stift.fillStyle = "#8a6b3f"; stift.fillRect(m.x, m.y, m.w, m.h); });
    stift.fillStyle = "#fff"; stift.beginPath(); stift.arc(bal.x, bal.y, bal.r, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#ccc"; stift.beginPath(); stift.arc(bal.x, bal.y, bal.r * 0.5, 0, Math.PI * 2); stift.fill();
    if (slepen && sleep) { stift.strokeStyle = "#fff"; stift.setLineDash([4, 4]); stift.beginPath(); stift.moveTo(bal.x, bal.y); stift.lineTo(sleep.x, sleep.y); stift.stroke(); stift.setLineDash([]); }
    stift.fillStyle = "#fff"; stift.font = "bold 16px system-ui, sans-serif";
    stift.fillText("Slagen " + slagen, RAND + 8, RAND + 22);
  }

  function punt(e) { var r = doek.getBoundingClientRect(); var p = e.touches ? e.touches[0] : e; return { x: (p.clientX - r.left) * B / r.width, y: (p.clientY - r.top) * H / r.height }; }
  doek.addEventListener("pointerdown", function (e) { if (klaar || bal.vx || bal.vy) return; slepen = true; sleep = punt(e); });
  doek.addEventListener("pointermove", function (e) { if (slepen) sleep = punt(e); });
  doek.addEventListener("pointerup", function () {
    if (!slepen) return;
    slepen = false;
    var dx = bal.x - sleep.x, dy = bal.y - sleep.y, k = Math.min(1, Math.hypot(dx, dy) / 140);
    if (k > 0.08) { bal.vx = dx * k * 0.11; bal.vy = dy * k * 0.11; slagen++; Speelhal.bezig(slagen); if (slagen > 8) { klaar = true; cancelAnimationFrame(raf); Speelhal.klaar({ score: 0, gewonnen: false, zetten: slagen, detail: "te veel slagen" }); } }
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
