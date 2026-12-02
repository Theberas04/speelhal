// Vissenkom ontwijken: blijf in beweging en ontwijk de stenen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 320; doek.height = 440;
  doek.style.touchAction = "none";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(doek);
  vlak.appendChild(klad);
  var ctx = doek.getContext("2d");
  var lopend = false, laatste = 0, klaar = false;
  function start() { if (lopend) return; lopend = true; laatste = 0; requestAnimationFrame(lus); }
  function lus(t) {
    if (!lopend) return;
    if (!laatste) laatste = t;
    var dt = Math.min(48, t - laatste); laatste = t;
    stap(dt);
    teken();
    if (lopend) requestAnimationFrame(lus);
  }
  function stop() { lopend = false; }
  function punt(e) {
    var r = doek.getBoundingClientRect();
    return { x: (e.clientX - r.left) * doek.width / r.width, y: (e.clientY - r.top) * doek.height / r.height };
  }
  function schijf(x, y, r, kleur) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = kleur; ctx.fill(); }

  var vis, stenen, score, tijd, spawn, levens, overleefd;
  function nieuw() {
    vis = { x: doek.width / 2, y: 300, r: 14 };
    stenen = []; score = 0; tijd = 0; spawn = 0; levens = 3; overleefd = 0; klaar = false; lopend = false;
    klad.textContent = "Beweeg de vis en ontwijk de stenen. Hoe langer je leeft, hoe meer punten.";
    Speelhal.bezig(0); teken(); start();
  }
  function stap(dt) {
    if (klaar) return;
    tijd += dt;
    overleefd += dt;
    if (overleefd >= 1000) { overleefd -= 1000; score++; Speelhal.bezig(score); }
    spawn -= dt;
    if (spawn <= 0) { spawn = Math.max(360, 900 - score * 25); stenen.push({ x: 40 + Math.random() * (doek.width - 80), y: -16, vy: 80 + Math.random() * 70 * (1 + score / 20), r: 12 + Math.random() * 8 }); }
    for (var i = stenen.length - 1; i >= 0; i--) {
      var s = stenen[i];
      s.y += s.vy * dt / 1000;
      s.x += Math.sin((tijd + i * 300) / 500) * 0.6;
      if (s.y > doek.height + 20) { stenen.splice(i, 1); continue; }
      if (Math.hypot(s.x - vis.x, s.y - vis.y) < s.r + vis.r) {
        stenen.splice(i, 1); levens--;
        if (levens <= 0) { einde(); return; }
      }
    }
  }
  function einde() { if (klaar) return; klaar = true; stop(); teken(); Speelhal.klaar({ score: score, gewonnen: score >= 15, detail: score + " seconden overleefd" }); }
  function teken() {
    ctx.fillStyle = "#cfe9f7"; ctx.fillRect(0, 0, doek.width, doek.height);
    ctx.beginPath(); ctx.arc(doek.width / 2, doek.height / 2, 158, 0, Math.PI * 2);
    ctx.strokeStyle = "#8fb8cf"; ctx.lineWidth = 6; ctx.stroke();
    ctx.fillStyle = "#e8f5fc"; ctx.beginPath(); ctx.arc(doek.width / 2, doek.height / 2, 154, 0, Math.PI * 2); ctx.fill();
    for (var i = 0; i < stenen.length; i++) {
      var s = stenen[i];
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fillStyle = "#8a93a3"; ctx.fill();
      ctx.beginPath(); ctx.arc(s.x - s.r / 3, s.y - s.r / 3, s.r / 3, 0, Math.PI * 2); ctx.fillStyle = "#aab2bf"; ctx.fill();
    }
    ctx.fillStyle = "#f2872b";
    ctx.beginPath(); ctx.moveTo(vis.x - vis.r, vis.y); ctx.lineTo(vis.x - vis.r - 12, vis.y - 8); ctx.lineTo(vis.x - vis.r - 12, vis.y + 8); ctx.fill();
    ctx.beginPath(); ctx.ellipse(vis.x, vis.y, vis.r, vis.r - 3, 0, 0, Math.PI * 2); ctx.fill();
    schijf(vis.x + 5, vis.y - 4, 3, "#fff"); schijf(vis.x + 6, vis.y - 4, 1.5, "#111");
    ctx.fillStyle = "#0d3b52"; ctx.font = "bold 16px sans-serif"; ctx.textAlign = "left";
    ctx.fillText("Tijd: " + score + "s   Levens: " + levens, 10, 24);
  }
  doek.addEventListener("pointermove", function (e) { e.preventDefault(); if (!klaar) { var p = punt(e); vis.x = p.x; vis.y = p.y; } });
  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); var p = punt(e); vis.x = p.x; vis.y = p.y; });
  document.addEventListener("keydown", function (e) {
    if (klaar) return;
    if (e.key === "ArrowLeft") vis.x -= 20;
    if (e.key === "ArrowRight") vis.x += 20;
    if (e.key === "ArrowUp") vis.y -= 20;
    if (e.key === "ArrowDown") vis.y += 20;
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
