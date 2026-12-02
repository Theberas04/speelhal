// Brandjes blussen: stuur de brandweerauto
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 360, H = 480;
  var canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  canvas.style.cssText = "touch-action:none;background:#eef4ff;";
  vlak.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Sleep of tik waar de auto moet staan; hij blust vanzelf.";
  vlak.appendChild(klad);
  var rafId = 0, laatste = 0, klaar = false;
  function stop() { if (rafId) { cancelAnimationFrame(rafId); rafId = 0; } }
  function pos(e) {
    var r = canvas.getBoundingClientRect();
    var t = (e.touches && e.touches[0]) ? e.touches[0] : e;
    return { x: (t.clientX - r.left) * W / r.width, y: (t.clientY - r.top) * H / r.height };
  }
  function tekst(s, y, kleur) {
    ctx.fillStyle = kleur || "#1b1f2a";
    ctx.font = "bold 17px system-ui, sans-serif";
    ctx.fillText(s, 12, y);
  }

  var auto, vuur, score, spawnTeller, richting, toetsen, slepen;

  function nieuw() {
    stop();
    auto = W / 2; vuur = []; score = 0; spawnTeller = 0.4; richting = 0; toetsen = {}; slepen = false; klaar = false; laatste = 0;
    Speelhal.bezig(0);
    rafId = requestAnimationFrame(loop);
  }
  function loop(ts) {
    if (klaar) return;
    if (!laatste) laatste = ts;
    var dt = Math.min(50, ts - laatste) / 1000;
    laatste = ts;
    if (toetsen.ArrowLeft) auto -= 220 * dt;
    if (toetsen.ArrowRight) auto += 220 * dt;
    auto = Math.max(30, Math.min(W - 30, auto));
    spawnTeller += dt;
    if (spawnTeller > 0.9) { spawnTeller = 0; vuur.push({ x: 30 + Math.random() * (W - 60), y: -10, v: 60 + Math.random() * 50 }); }
    vuur.forEach(function (v) { v.y += v.v * dt; });
    // blussen: waterstraal recht omhoog vanaf de auto
    vuur = vuur.filter(function (v) {
      if (Math.abs(v.x - auto) < 26 && v.y > H - 210) { score++; Speelhal.bezig(score); return false; }
      return true;
    });
    for (var i = 0; i < vuur.length; i++) if (vuur[i].y > H - 40) { einde(); return; }
    teken();
    rafId = requestAnimationFrame(loop);
  }
  function teken() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#eef4ff"; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "#57a9e6"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(auto, H - 60); ctx.lineTo(auto, H - 210); ctx.stroke();
    vuur.forEach(function (v) {
      ctx.fillStyle = "#f2a33c"; ctx.beginPath(); ctx.arc(v.x, v.y, 14, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#e0532b"; ctx.beginPath(); ctx.arc(v.x, v.y + 5, 8, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = "#c0272d"; ctx.beginPath(); ctx.rect(auto - 30, H - 60, 60, 34); ctx.fill();
    ctx.fillStyle = "#1b1f2a"; ctx.beginPath(); ctx.arc(auto - 16, H - 26, 8, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(auto + 16, H - 26, 8, 0, Math.PI * 2); ctx.fill();
    tekst("Geblust: " + score, 26);
  }
  function einde() {
    klaar = true; stop();
    Speelhal.klaar({ score: score, gewonnen: score >= 10, detail: score + " brandjes geblust" });
  }
  canvas.addEventListener("pointerdown", function (e) { slepen = true; auto = pos(e).x; });
  canvas.addEventListener("pointermove", function (e) { if (slepen) auto = pos(e).x; });
  canvas.addEventListener("pointerup", function () { slepen = false; });
  document.addEventListener("keydown", function (e) { toetsen[e.key] = true; });
  document.addEventListener("keyup", function (e) { toetsen[e.key] = false; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
