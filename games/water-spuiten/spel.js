// Water spuiten: blus de brandjes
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
  klad.textContent = "Tik op een brandje om te blussen.";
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

  var branden, score, spawnTeller, totaal;

  function nieuw() {
    stop();
    branden = []; score = 0; spawnTeller = 0; totaal = 0; klaar = false; laatste = 0;
    Speelhal.bezig(0);
    rafId = requestAnimationFrame(loop);
  }
  function spawn() {
    branden.push({ x: 40 + Math.random() * (W - 80), y: 90 + Math.random() * (H - 180), r: 12, groei: 4 + Math.random() * 5 });
  }
  function loop(ts) {
    if (klaar) return;
    if (!laatste) laatste = ts;
    var dt = Math.min(50, ts - laatste) / 1000;
    laatste = ts;
    spawnTeller += dt; totaal += dt;
    if (spawnTeller > 1.1 && branden.length < 6) { spawnTeller = 0; spawn(); }
    branden.forEach(function (b) { b.r += b.groei * dt; });
    for (var i = 0; i < branden.length; i++) if (branden[i].r > 62) { einde(); return; }
    teken();
    rafId = requestAnimationFrame(loop);
  }
  function teken() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#eef4ff"; ctx.fillRect(0, 0, W, H);
    branden.forEach(function (b) {
      ctx.fillStyle = "#f2a33c"; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#e0532b"; ctx.beginPath(); ctx.arc(b.x, b.y + b.r * 0.4, b.r * 0.6, 0, Math.PI * 2); ctx.fill();
    });
    tekst("Geblust: " + score + "   Tijd: " + Math.floor(totaal) + " s", 26);
  }
  function blus(x, y) {
    if (klaar) return;
    for (var i = 0; i < branden.length; i++) {
      var b = branden[i];
      if (Math.hypot(x - b.x, y - b.y) < b.r + 18) {
        b.r -= 16;
        if (b.r <= 6) { branden.splice(i, 1); score++; Speelhal.bezig(score); }
        teken();
        return;
      }
    }
  }
  function einde() {
    klaar = true; stop();
    Speelhal.klaar({ score: score, gewonnen: score >= 8, detail: score + " brandjes geblust" });
  }
  canvas.addEventListener("pointerdown", function (e) { var p = pos(e); blus(p.x, p.y); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
