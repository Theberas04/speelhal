// Luchthockey: schuif de puck in het doel van de tegenstander.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 360, H = 560, DOEL = 120;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Schuif je hamer met je vinger of muis. Duw de puck in het bovenste doel.";
  vlak.appendChild(klad);

  var puck, ik, vijand, mijnDoel, zijnDoel, klaar, raf = 0, laatste = 0, wachttijd, melding;

  function nieuw() {
    puck = { x: B / 2, y: H / 2, vx: 0, vy: 0, r: 12 };
    ik = { x: B / 2, y: H - 70, r: 26 };
    vijand = { x: B / 2, y: 70, r: 26 };
    mijnDoel = 0; zijnDoel = 0; klaar = false; laatste = 0; wachttijd = 0; melding = "";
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
    puck.x += puck.vx * dt; puck.y += puck.vy * dt;
    puck.vx *= 0.995; puck.vy *= 0.995;
    if (puck.x < puck.r) { puck.x = puck.r; puck.vx *= -1; }
    if (puck.x > B - puck.r) { puck.x = B - puck.r; puck.vx *= -1; }
    if (puck.y < puck.r) {
      if (puck.x > (B - DOEL) / 2 && puck.x < (B + DOEL) / 2) { zijnDoel++; Speelhal.bezig(zijnDoel * 10); herstart(); return; }
      puck.y = puck.r; puck.vy *= -1;
    }
    if (puck.y > H - puck.r) {
      if (puck.x > (B - DOEL) / 2 && puck.x < (B + DOEL) / 2) { mijnDoel++; herstart(); return; }
      puck.y = H - puck.r; puck.vy *= -1;
    }
    stoot(ik); stoot(vijand);
    // tegenstander volgt de puck
    var dx = puck.x - vijand.x, dy = puck.y - vijand.y;
    vijand.x += Math.max(-4, Math.min(4, dx * 0.08)) * dt;
    vijand.y += Math.max(-4, Math.min(4, dy * 0.08)) * dt;
    vijand.y = Math.max(60, Math.min(H / 2 - 30, vijand.y));
  }
  function stoot(hamer) {
    var dx = puck.x - hamer.x, dy = puck.y - hamer.y, d = Math.hypot(dx, dy);
    if (d < puck.r + hamer.r && d > 0) {
      var nx = dx / d, ny = dy / d;
      puck.x = hamer.x + nx * (puck.r + hamer.r); puck.y = hamer.y + ny * (puck.r + hamer.r);
      puck.vx = nx * 9; puck.vy = ny * 9;
    }
  }
  function herstart() {
    if (zijnDoel >= 5) { klaar = true; cancelAnimationFrame(raf); return Speelhal.klaar({ score: zijnDoel * 10, gewonnen: true, detail: "5 doelpunten" }); }
    if (mijnDoel >= 5) { klaar = true; cancelAnimationFrame(raf); return Speelhal.klaar({ score: zijnDoel * 10, gewonnen: false, detail: "tegenstander won" }); }
    puck = { x: B / 2, y: H / 2, vx: 0, vy: 0, r: 12 };
  }

  function teken() {
    stift.fillStyle = "#eaf2ff"; stift.fillRect(0, 0, B, H);
    stift.strokeStyle = "#b9c6da"; stift.lineWidth = 4; stift.strokeRect(2, 2, B - 4, H - 4);
    stift.beginPath(); stift.moveTo(0, H / 2); stift.lineTo(B, H / 2); stift.stroke();
    stift.beginPath(); stift.arc(B / 2, H / 2, 60, 0, Math.PI * 2); stift.stroke();
    stift.fillStyle = "#c0392b"; stift.fillRect((B - DOEL) / 2, 0, DOEL, 8);
    stift.fillStyle = "#2f6ed4"; stift.fillRect((B - DOEL) / 2, H - 8, DOEL, 8);
    stift.fillStyle = "#2f6ed4"; stift.beginPath(); stift.arc(ik.x, ik.y, ik.r, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#c0392b"; stift.beginPath(); stift.arc(vijand.x, vijand.y, vijand.r, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#1b1f2a"; stift.beginPath(); stift.arc(puck.x, puck.y, puck.r, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#33414f"; stift.font = "bold 16px system-ui, sans-serif";
    stift.fillText("Jij " + zijnDoel + " - " + mijnDoel + " tegenstander", 12, H / 2 - 10);
  }

  function punt(e) { var r = doek.getBoundingClientRect(); var p = e.touches ? e.touches[0] : e; return { x: (p.clientX - r.left) * B / r.width, y: (p.clientY - r.top) * H / r.height }; }
  doek.addEventListener("pointermove", function (e) { var q = punt(e); if (q.y > H / 2) { ik.x = Math.max(ik.r, Math.min(B - ik.r, q.x)); ik.y = Math.max(H / 2 + ik.r, Math.min(H - ik.r, q.y)); } });
  doek.addEventListener("pointerdown", function (e) { var q = punt(e); if (q.y > H / 2) { ik.x = q.x; ik.y = q.y; } });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
