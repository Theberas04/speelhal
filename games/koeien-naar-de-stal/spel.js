// Koeien naar de stal: drijf de koeien met de hond naar de stal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 480; doek.height = 320;
  doek.style.maxWidth = "100%"; doek.style.touchAction = "none";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var W = 480, H = 320;

  var koeien, hond, score, klaar, loper, vorige, klok, rest, timer;

  function maakKoe() {
    return { x: 30 + Math.random() * 120, y: 60 + Math.random() * 200,
      vx: 20 + Math.random() * 20, vy: (Math.random() - 0.5) * 40 };
  }

  function nieuw() {
    koeien = []; for (var i = 0; i < 4; i++) koeien.push(maakKoe());
    hond = { x: 220, y: 180 };
    score = 0; klaar = false; klok = 0; vorige = 0; rest = 60;
    Speelhal.bezig(0);
    if (timer) clearInterval(timer);
    timer = setInterval(function () { if (!klaar) { rest--; if (rest <= 0) stop(); } }, 1000);
    if (loper) cancelAnimationFrame(loper);
    loper = requestAnimationFrame(lus);
  }

  function lus(t) {
    var dt = vorige ? Math.min(0.05, (t - vorige) / 1000) : 0;
    vorige = t; stap(dt); teken();
    if (!klaar) loper = requestAnimationFrame(lus);
  }

  function stap(dt) {
    klok += dt;
    koeien.forEach(function (k) {
      var dx = k.x - hond.x, dy = k.y - hond.y;
      var af = Math.sqrt(dx * dx + dy * dy) || 1;
      if (af < 80) {
        k.vx += dx / af * 120 * dt * (80 - af) / 80 * 3;
        k.vy += dy / af * 120 * dt * (80 - af) / 80 * 3;
      }
      k.vx *= 0.99; k.vy *= 0.99;
      var s = Math.sqrt(k.vx * k.vx + k.vy * k.vy);
      if (s > 90) { k.vx = k.vx / s * 90; k.vy = k.vy / s * 90; }
      k.x += k.vx * dt; k.y += k.vy * dt;
      if (k.y < 40) { k.y = 40; k.vy = Math.abs(k.vy); }
      if (k.y > H - 30) { k.y = H - 30; k.vy = -Math.abs(k.vy); }
      if (k.x < 20) { k.x = 20; k.vx = Math.abs(k.vx); }
    });
    for (var i = 0; i < koeien.length; i++) {
      if (koeien[i].x > W - 70) { score++; Speelhal.bezig(score); koeien[i] = maakKoe(); }
    }
  }

  function koe(k) {
    ctx.fillStyle = "#f4f4f8";
    ctx.beginPath(); ctx.ellipse(k.x, k.y, 20, 13, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#1b1f2a";
    ctx.beginPath(); ctx.arc(k.x + 12, k.y - 6, 5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(k.x - 6, k.y + 4, 5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(k.x + 16, k.y + 2, 6, 0, Math.PI * 2); ctx.fillStyle = "#f4f4f8"; ctx.fill();
  }

  function teken() {
    ctx.fillStyle = "#eaf6ea"; ctx.fillRect(0, 0, W, H);
    // stal
    ctx.fillStyle = "#b45309"; ctx.fillRect(W - 60, 60, 60, H - 60);
    ctx.fillStyle = "#7a3b06"; ctx.fillRect(W - 46, 100, 46, H - 100);
    ctx.fillStyle = "#f4c542"; ctx.font = "bold 14px system-ui";
    ctx.save(); ctx.translate(W - 40, 80); ctx.fillText("STAL", 0, 0); ctx.restore();
    koeien.forEach(koe);
    // hond
    ctx.fillStyle = "#c98a3c";
    ctx.beginPath(); ctx.arc(hond.x, hond.y, 10, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(hond.x + 9, hond.y - 8, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#1b1f2a"; ctx.font = "15px system-ui";
    ctx.fillText("In de stal: " + score + "   Tijd: " + rest, 12, 26);
    ctx.fillText("Sleep met je vinger om de hond te sturen", 12, H - 12);
  }

  function stop() {
    klaar = true;
    if (timer) clearInterval(timer);
    Speelhal.klaar({ score: score, gewonnen: score > 0, detail: score + " koeien naar de stal" });
  }

  function naar(e) {
    var r = doek.getBoundingClientRect();
    hond.x = Math.max(20, Math.min(W - 80, (e.clientX - r.left) * W / r.width));
    hond.y = Math.max(30, Math.min(H - 20, (e.clientY - r.top) * H / r.height));
  }
  doek.addEventListener("pointermove", function (e) { if (!klaar) naar(e); });
  doek.addEventListener("pointerdown", function (e) { if (!klaar) naar(e); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
