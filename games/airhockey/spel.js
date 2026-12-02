// Airhockey: beweeg je mallet en jaag de puck in het doel van de computer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 480, H = 620;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  doek.style.touchAction = "none";
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var R = 22, PR = 26, DOEL = 180;
  var puck, mallet, ai, puntIk, puntAi, raf, laatste, levend;

  function nieuw() {
    puntIk = 0; puntAi = 0; levend = true; laatste = 0;
    mallet = { x: B / 2, y: H - 60 }; ai = { x: B / 2, y: 60 };
    herstart(Math.random() < 0.5 ? 1 : -1);
    klad.textContent = "Beweeg met muis of vinger. Wie het eerst zeven doelpunten heeft wint.";
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  function herstart(richting) { puck = { x: B / 2, y: H / 2, vx: (Math.random() * 2 - 1) * 3, vy: richting * 4.2 }; }
  function punt(e) {
    var r = doek.getBoundingClientRect();
    return { x: (e.clientX - r.left) * B / r.width, y: (e.clientY - r.top) * H / r.height };
  }
  function beweeg(e) {
    if (!levend) return;
    var p = punt(e);
    mallet.x = Math.max(PR, Math.min(B - PR, p.x));
    mallet.y = Math.max(H / 2 + PR, Math.min(H - PR, p.y));
  }
  doek.addEventListener("pointermove", beweeg);
  doek.addEventListener("pointerdown", beweeg);

  function lus(ts) {
    if (!levend) return;
    if (!laatste) laatste = ts;
    var dt = Math.min(40, ts - laatste) / 16.67; laatste = ts;
    stap(dt); teken();
    raf = requestAnimationFrame(lus);
  }
  function bots(m, omhoog) {
    var dx = puck.x - m.x, dy = puck.y - m.y, d = Math.hypot(dx, dy);
    if (d < R + PR && d > 0) {
      var nx = dx / d, ny = dy / d;
      puck.x = m.x + nx * (R + PR + 0.5); puck.y = m.y + ny * (R + PR + 0.5);
      var som = puck.vx * nx + puck.vy * ny;
      puck.vx -= 2 * som * nx; puck.vy -= 2 * som * ny;
      puck.vx += m === mallet ? 0 : 0;
      if (omhoog && puck.vy > 0) puck.vy = -Math.abs(puck.vy);
      if (!omhoog && puck.vy < 0) puck.vy = Math.abs(puck.vy);
    }
  }
  function stap(dt) {
    ai.x += Math.max(-3.4 * dt, Math.min(3.4 * dt, (puck.x - ai.x)));
    ai.y += Math.max(-2.6 * dt, Math.min(2.6 * dt, ((puck.y < H / 2 - 40 ? puck.y : 60) - ai.y)));
    ai.x = Math.max(PR, Math.min(B - PR, ai.x)); ai.y = Math.max(PR, Math.min(H / 2 - PR, ai.y));
    puck.x += puck.vx * dt; puck.y += puck.vy * dt;
    if (puck.x < R) { puck.x = R; puck.vx *= -1; }
    if (puck.x > B - R) { puck.x = B - R; puck.vx *= -1; }
    bots(mallet, true); bots(ai, false);
    if (puck.y < -2) { if (puck.x > (B - DOEL) / 2 && puck.x < (B + DOEL) / 2) { puntIk++; Speelhal.bezig(puntIk * 10 + puntAi); herstart(1); } else { puck.y = 2; puck.vy = Math.abs(puck.vy); } }
    if (puck.y > H + 2) { if (puck.x > (B - DOEL) / 2 && puck.x < (B + DOEL) / 2) { puntAi++; Speelhal.bezig(puntIk * 10 + puntAi); herstart(-1); } else { puck.y = H - 2; puck.vy = -Math.abs(puck.vy); } }
    if (puntIk >= 7 || puntAi >= 7) einde();
  }
  function einde() {
    levend = false; var win = puntIk >= 7;
    klad.textContent = win ? "Gewonnen! " + puntIk + "-" + puntAi : "Verloren. " + puntIk + "-" + puntAi;
    Speelhal.klaar({ score: puntIk * 10 + puntAi, gewonnen: win, detail: puntIk + "-" + puntAi });
  }
  function teken() {
    stift.fillStyle = "#eef3fb"; stift.fillRect(0, 0, B, H);
    stift.strokeStyle = "#b9c6de"; stift.lineWidth = 4; stift.strokeRect(2, 2, B - 4, H - 4);
    stift.beginPath(); stift.moveTo(0, H / 2); stift.lineTo(B, H / 2); stift.stroke();
    stift.beginPath(); stift.arc(B / 2, H / 2, 60, 0, Math.PI * 2); stift.stroke();
    stift.fillStyle = "#c0272d";
    stift.fillRect((B - DOEL) / 2, 0, DOEL, 8); stift.fillRect((B - DOEL) / 2, H - 8, DOEL, 8);
    stift.fillStyle = "#2563eb"; stift.beginPath(); stift.arc(mallet.x, mallet.y, PR, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#1b1f2a"; stift.beginPath(); stift.arc(ai.x, ai.y, PR, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#c0272d"; stift.beginPath(); stift.arc(puck.x, puck.y, R, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#1b1f2a"; stift.font = "700 18px system-ui";
    stift.fillText("Jij " + puntIk + "   Computer " + puntAi, 14, H / 2 - 12);
  }
  window.spelOpnieuw = nieuw; nieuw();
})();