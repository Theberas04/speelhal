// Basketbal gooien: schiet de bal door de ring.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 400, H = 560;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Sleep vanaf de bal naar achteren en laat los om te gooien. Mik op de ring.";
  vlak.appendChild(klad);

  var bal, ring, score, worpen, klaar, raf = 0, laatste = 0, slepen, sleep, gescoord;

  function nieuw() {
    bal = { x: 80, y: H - 80, vx: 0, vy: 0, r: 16 };
    ring = { x: 1, y: 150, r: 40, richting: 1 };
    score = 0; worpen = 8; klaar = false; laatste = 0; slepen = false; sleep = null; gescoord = false;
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
    if (!slepen) {
      bal.vy += 0.42 * dt;
      bal.x += bal.vx * dt; bal.y += bal.vy * dt;
      ring.x += ring.richting * 1.4 * dt;
      if (ring.x < 120) { ring.x = 120; ring.richting = 1; }
      if (ring.x > 280) { ring.x = 280; ring.richting = -1; }
      var dichtbij = Math.abs(bal.x - ring.x) < 34 && Math.abs(bal.y - ring.y) < 14;
      if (dichtbij && !gescoord && bal.vy > 0) { gescoord = true; score += 20; Speelhal.bezig(score); }
      if (gescoord && bal.y > ring.y + 24) gescoord = false;
      if (bal.y > H + 40 || bal.x < -40 || bal.x > B + 40) {
        worpen--;
        if (worpen <= 0) { klaar = true; cancelAnimationFrame(raf); return Speelhal.klaar({ score: score, gewonnen: score >= 40, detail: score / 20 + " van 8 raak" }); }
        bal.x = 80; bal.y = H - 80; bal.vx = 0; bal.vy = 0;
      }
    }
  }

  function teken() {
    stift.fillStyle = "#3a3f4b"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#2b303a"; stift.fillRect(0, H - 30, B, 30);
    stift.strokeStyle = "#e8e8e8"; stift.lineWidth = 5; stift.beginPath(); stift.arc(ring.x, ring.y, ring.r, 0, Math.PI * 2); stift.stroke();
    stift.fillStyle = "rgba(255,255,255,0.12)"; stift.beginPath(); stift.ellipse(ring.x, ring.y, ring.r, 12, 0, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#f4a51c"; stift.beginPath(); stift.arc(bal.x, bal.y, bal.r, 0, Math.PI * 2); stift.fill();
    stift.strokeStyle = "#8a5a10"; stift.lineWidth = 2;
    stift.beginPath(); stift.moveTo(bal.x - bal.r, bal.y); stift.lineTo(bal.x + bal.r, bal.y); stift.stroke();
    stift.beginPath(); stift.moveTo(bal.x, bal.y - bal.r); stift.lineTo(bal.x, bal.y + bal.r); stift.stroke();
    if (slepen && sleep) { stift.strokeStyle = "#fff"; stift.setLineDash([5, 5]); stift.beginPath(); stift.moveTo(bal.x, bal.y); stift.lineTo(sleep.x, sleep.y); stift.stroke(); stift.setLineDash([]); }
    stift.fillStyle = "#fff"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Score " + score + "   Worpen " + worpen, 14, 30);
  }

  function punt(e) { var r = doek.getBoundingClientRect(); var p = e.touches ? e.touches[0] : e; return { x: (p.clientX - r.left) * B / r.width, y: (p.clientY - r.top) * H / r.height }; }
  doek.addEventListener("pointerdown", function (e) { if (klaar) return; var q = punt(e); if (Math.hypot(q.x - bal.x, q.y - bal.y) < 60 && bal.vx === 0 && bal.vy === 0) { slepen = true; sleep = q; } });
  doek.addEventListener("pointermove", function (e) { if (slepen) sleep = punt(e); });
  doek.addEventListener("pointerup", function () {
    if (!slepen) return;
    slepen = false;
    var dx = bal.x - sleep.x, dy = bal.y - sleep.y, k = Math.min(1, Math.hypot(dx, dy) / 140);
    if (k > 0.1) { bal.vx = dx * 0.14; bal.vy = dy * 0.14; }
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
