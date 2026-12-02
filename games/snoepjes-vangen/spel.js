// Snoepjes vangen, bommen ontwijken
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
  klad.textContent = "Beweeg de mand; vang snoepjes, mis de bommen.";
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

  var mand, dingen, score, levens, spawnTeller, tijdTeller;

  function nieuw() {
    stop();
    mand = W / 2; dingen = []; score = 0; levens = 3; spawnTeller = 0; tijdTeller = 0; klaar = false; laatste = 0;
    Speelhal.bezig(0);
    rafId = requestAnimationFrame(loop);
  }
  function loop(ts) {
    if (klaar) return;
    if (!laatste) laatste = ts;
    var dt = Math.min(50, ts - laatste) / 1000;
    laatste = ts;
    spawnTeller += dt;
    if (spawnTeller > 0.75) {
      spawnTeller = 0;
      dingen.push({ x: 30 + Math.random() * (W - 60), y: -14, v: 110 + Math.random() * 100, bom: Math.random() < 0.3 });
    }
    dingen.forEach(function (d) { d.y += d.v * dt; });
    dingen = dingen.filter(function (d) {
      if (d.y > H - 70 && d.y < H - 20 && Math.abs(d.x - mand) < 42) {
        if (d.bom) { levens--; if (levens <= 0) { einde(); return false; } }
        else { score++; Speelhal.bezig(score); }
        return false;
      }
      return d.y <= H;
    });
    teken();
    rafId = requestAnimationFrame(loop);
  }
  function teken() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#eef4ff"; ctx.fillRect(0, 0, W, H);
    dingen.forEach(function (d) {
      if (d.bom) { ctx.fillStyle = "#1b1f2a"; ctx.beginPath(); ctx.arc(d.x, d.y, 13, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#888"; ctx.beginPath(); ctx.arc(d.x, d.y - 12, 4, 0, Math.PI * 2); ctx.fill(); }
      else { ctx.fillStyle = "#e0538a"; ctx.beginPath(); ctx.arc(d.x, d.y, 12, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(d.x - 4, d.y - 4, 3, 0, Math.PI * 2); ctx.fill(); }
    });
    ctx.fillStyle = "#7c3aed"; ctx.beginPath();
    ctx.moveTo(mand - 40, H - 60); ctx.lineTo(mand + 40, H - 60); ctx.lineTo(mand + 30, H - 20); ctx.lineTo(mand - 30, H - 20); ctx.closePath(); ctx.fill();
    tekst("Snoep: " + score + "   Levens: " + levens, 26);
  }
  function einde() { klaar = true; stop(); Speelhal.klaar({ score: score, gewonnen: score >= 12, detail: score + " snoepjes gevangen" }); }
  canvas.addEventListener("pointerdown", function (e) { mand = pos(e).x; });
  canvas.addEventListener("pointermove", function (e) { mand = pos(e).x; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
