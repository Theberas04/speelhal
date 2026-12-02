// Ruimtedrijver: zweef door de ruimte en ontwijk de brokken.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 560, H = 400;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Stuur met de pijltjes. Ontwijk de zwevende brokken zo lang als je kunt.";
  vlak.appendChild(klad);

  var schip, brokken, stof, tijd, klaar, raf = 0, laatste = 0, toetsen;

  function nieuw() {
    schip = { x: B / 2, y: H / 2, vx: 0, vy: 0, r: 12 };
    brokken = []; stof = [];
    for (var i = 0; i < 7; i++) brokken.push({ x: Math.random() * B, y: Math.random() * H, vx: (Math.random() - 0.5) * 1.4, vy: (Math.random() - 0.5) * 1.4, r: 14 + Math.random() * 20, draai: Math.random() * 6 });
    for (var j = 0; j < 60; j++) stof.push({ x: Math.random() * B, y: Math.random() * H, r: Math.random() * 1.5 + 0.5 });
    tijd = 0; klaar = false; laatste = 0; toetsen = {};
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }
  function omhul(p, m) { if (p.x < 0) p.x += m; if (p.x > m) p.x -= m; }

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
    tijd += dt / 60;
    var ax = 0, ay = 0;
    if (toetsen["arrowleft"] || toetsen["a"]) ax -= 0.14;
    if (toetsen["arrowright"] || toetsen["d"]) ax += 0.14;
    if (toetsen["arrowup"] || toetsen["w"]) ay -= 0.14;
    if (toetsen["arrowdown"] || toetsen["s"]) ay += 0.14;
    schip.vx = Math.max(-3, Math.min(3, (schip.vx + ax) * 0.99));
    schip.vy = Math.max(-3, Math.min(3, (schip.vy + ay) * 0.99));
    schip.x += schip.vx * dt; schip.y += schip.vy * dt;
    omhul(schip, B); omhul(schip, H); if (schip.x < 0) schip.x += B; if (schip.y < 0) schip.y += H;
    brokken.forEach(function (b) {
      b.x += b.vx * dt; b.y += b.vy * dt; b.draai += 0.02 * dt;
      if (b.x < -40) b.x = B + 40; if (b.x > B + 40) b.x = -40;
      if (b.y < -40) b.y = H + 40; if (b.y > H + 40) b.y = -40;
      if (Math.hypot(b.x - schip.x, b.y - schip.y) < b.r + schip.r) { klaar = true; cancelAnimationFrame(raf); Speelhal.klaar({ score: Math.floor(tijd * 10), gewonnen: false, detail: "geweken na " + Math.floor(tijd) + " seconden" }); }
    });
    Speelhal.bezig(Math.floor(tijd * 10));
  }

  function teken() {
    stift.fillStyle = "#05070d"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#3a4560";
    stof.forEach(function (s) { stift.beginPath(); stift.arc(s.x, s.y, s.r, 0, Math.PI * 2); stift.fill(); });
    brokken.forEach(function (b) {
      stift.save(); stift.translate(b.x, b.y); stift.rotate(b.draai);
      stift.fillStyle = "#6b7280"; stift.beginPath();
      for (var i = 0; i < 7; i++) { var a = i / 7 * Math.PI * 2, rr = b.r * (0.8 + 0.2 * Math.sin(i * 2)); if (i === 0) stift.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); else stift.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
      stift.closePath(); stift.fill(); stift.restore();
    });
    stift.save(); stift.translate(schip.x, schip.y); stift.rotate(Math.atan2(schip.vy, schip.vx) + Math.PI / 2);
    stift.fillStyle = "#4aa3df"; stift.beginPath(); stift.moveTo(0, -16); stift.lineTo(11, 12); stift.lineTo(0, 6); stift.lineTo(-11, 12); stift.closePath(); stift.fill();
    stift.restore();
    stift.fillStyle = "#fff"; stift.font = "bold 16px system-ui, sans-serif";
    stift.fillText("Tijd " + tijd.toFixed(1) + " s", 14, 26);
  }

  document.addEventListener("keydown", function (e) { toetsen[e.key.toLowerCase()] = true; });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
