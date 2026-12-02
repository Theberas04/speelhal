// Fruit snijden: snijd het fruit door en ontwijk de bommen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 520, H = 420;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Sleep met je muis of vinger over het fruit om te snijden. Raak geen bommen.";
  vlak.appendChild(klad);

  var KLEUREN = ["#e23b3b", "#f4a51c", "#4caf50", "#8e44ad", "#e91e63"];
  var objecten, spoor, score, klaar, raf = 0, laatste = 0, wachttijd;

  function nieuw() {
    objecten = []; spoor = []; score = 0; klaar = false; laatste = 0; wachttijd = 0;
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }
  function gooi() {
    var bom = Math.random() < 0.18;
    objecten.push({
      x: 60 + Math.random() * (B - 120), y: H + 30,
      vx: (Math.random() - 0.5) * 3, vy: -(8.5 + Math.random() * 2.6),
      r: 22, bom: bom, kleur: KLEUREN[Math.floor(Math.random() * KLEUREN.length)],
      gesneden: false, hoek: Math.random() * Math.PI
    });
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
    wachttijd -= dt;
    if (wachttijd <= 0) { gooi(); if (Math.random() < 0.5) gooi(); wachttijd = 42 + Math.random() * 30; }
    objecten.forEach(function (o) {
      o.vy += 0.18 * dt;
      o.x += o.vx * dt; o.y += o.vy * dt; o.hoek += 0.05 * dt;
      if (o.gesneden) o.hoek += 0.1 * dt;
    });
    objecten = objecten.filter(function (o) { return o.y < H + 60 && !(o.gesneden && o.y > H); });
  }

  function snijd(x1, y1, x2, y2) {
    objecten.forEach(function (o) {
      if (o.gesneden) return;
      if (afstandTotLijn(o.x, o.y, x1, y1, x2, y2) < o.r) {
        if (o.bom) { klaar = true; cancelAnimationFrame(raf); Speelhal.klaar({ score: score, gewonnen: false, detail: "een bom geraakt" }); return; }
        o.gesneden = true; score += 10; Speelhal.bezig(score);
      }
    });
  }
  function afstandTotLijn(px, py, x1, y1, x2, y2) {
    var dx = x2 - x1, dy = y2 - y1, l = dx * dx + dy * dy;
    var t = l ? Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / l)) : 0;
    var cx = x1 + t * dx, cy = y1 + t * dy;
    return Math.sqrt((px - cx) * (px - cx) + (py - cy) * (py - cy));
  }

  function teken() {
    stift.fillStyle = "#20182a"; stift.fillRect(0, 0, B, H);
    objecten.forEach(function (o) {
      stift.save(); stift.translate(o.x, o.y); stift.rotate(o.hoek);
      if (o.bom) {
        stift.fillStyle = "#2b2b2b"; stift.beginPath(); stift.arc(0, 0, o.r, 0, Math.PI * 2); stift.fill();
        stift.strokeStyle = "#f4a51c"; stift.lineWidth = 3; stift.beginPath(); stift.moveTo(0, -o.r); stift.lineTo(6, -o.r - 10); stift.stroke();
        stift.fillStyle = "#ffcf4d"; stift.beginPath(); stift.arc(6, -o.r - 12, 4, 0, Math.PI * 2); stift.fill();
      } else {
        stift.fillStyle = o.kleur; stift.beginPath(); stift.arc(0, 0, o.r, 0, Math.PI * 2); stift.fill();
        stift.fillStyle = "#3a7d3a"; stift.beginPath(); stift.ellipse(4, -o.r + 3, 8, 4, -0.6, 0, Math.PI * 2); stift.fill();
        if (o.gesneden) { stift.strokeStyle = "#20182a"; stift.lineWidth = 4; stift.beginPath(); stift.moveTo(-o.r, -o.r); stift.lineTo(o.r, o.r); stift.stroke(); }
      }
      stift.restore();
    });
    if (spoor.length > 1) {
      stift.strokeStyle = "rgba(255,255,255,0.85)"; stift.lineWidth = 3;
      stift.beginPath(); stift.moveTo(spoor[0].x, spoor[0].y);
      for (var i = 1; i < spoor.length; i++) stift.lineTo(spoor[i].x, spoor[i].y);
      stift.stroke();
    }
    stift.fillStyle = "#fff"; stift.font = "bold 20px system-ui, sans-serif";
    stift.fillText("Score " + score, 14, 30);
  }

  var vorigePunt = null;
  function punt(e) {
    var r = doek.getBoundingClientRect();
    var p = e.touches ? e.touches[0] : e;
    return { x: (p.clientX - r.left) * B / r.width, y: (p.clientY - r.top) * H / r.height };
  }
  doek.addEventListener("pointerdown", function (e) { vorigePunt = punt(e); spoor = [vorigePunt]; });
  doek.addEventListener("pointermove", function (e) {
    if (!vorigePunt) return;
    var q = punt(e);
    snijd(vorigePunt.x, vorigePunt.y, q.x, q.y);
    spoor.push(q); if (spoor.length > 12) spoor.shift();
    vorigePunt = q;
  });
  doek.addEventListener("pointerup", function () { vorigePunt = null; setTimeout(function () { spoor = []; }, 120); });
  doek.addEventListener("pointerleave", function () { vorigePunt = null; spoor = []; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
