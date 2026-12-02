// Melkflessen vangen: vang de flessen, laat de bommen lopen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 480; doek.height = 320;
  doek.style.maxWidth = "100%"; doek.style.touchAction = "none";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var W = 480, H = 320;

  var kar, vallend, score, levens, klaar, loper, vorige, spawn, klok;

  function nieuw() {
    kar = W / 2; vallend = []; score = 0; levens = 3;
    klaar = false; spawn = 0; klok = 0; vorige = 0;
    Speelhal.bezig(0);
    if (loper) cancelAnimationFrame(loper);
    loper = requestAnimationFrame(lus);
  }

  function lus(t) {
    var dt = vorige ? Math.min(0.05, (t - vorige) / 1000) : 0;
    vorige = t; stap(dt); teken();
    if (!klaar) loper = requestAnimationFrame(lus);
  }

  function stap(dt) {
    klok += dt; spawn -= dt;
    if (spawn <= 0) {
      spawn = Math.max(0.45, 1.1 - klok * 0.012);
      vallend.push({ x: 40 + Math.random() * (W - 80), y: -20, bom: Math.random() < 0.25 });
    }
    var v = 130 + klok * 8;
    vallend.forEach(function (f) { f.y += v * dt; });
    for (var i = vallend.length - 1; i >= 0; i--) {
      var f = vallend[i];
      if (f.y > H - 40 && Math.abs(f.x - kar) < 40) {
        vallend.splice(i, 1);
        if (f.bom) { levens--; if (levens <= 0) { stop(); return; } }
        else { score += 10; Speelhal.bezig(score); }
      } else if (f.y > H) {
        vallend.splice(i, 1);
        if (!f.bom) { levens--; if (levens <= 0) { stop(); return; } }
      }
    }
  }

  function fles(x, y, bom) {
    if (bom) {
      ctx.beginPath(); ctx.arc(x, y, 15, 0, Math.PI * 2); ctx.fillStyle = "#1b1f2a"; ctx.fill();
      ctx.strokeStyle = "#c0272d"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x, y - 15); ctx.lineTo(x, y - 26); ctx.stroke();
    } else {
      ctx.fillStyle = "#e8f1ff";
      ctx.fillRect(x - 9, y - 20, 18, 34);
      ctx.beginPath(); ctx.arc(x, y - 20, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#a9c7ee"; ctx.fillRect(x - 9, y - 4, 18, 8);
    }
  }

  function teken() {
    ctx.fillStyle = "#f7f8fc"; ctx.fillRect(0, 0, W, H);
    vallend.forEach(function (f) { fles(f.x, f.y, f.bom); });
    // kar
    ctx.fillStyle = "#2563eb"; ctx.fillRect(kar - 34, H - 40, 68, 30);
    ctx.fillStyle = "#1b1f2a";
    ctx.beginPath(); ctx.arc(kar - 18, H - 8, 8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(kar + 18, H - 8, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#1b1f2a"; ctx.font = "15px system-ui";
    ctx.fillText("Score: " + score + "   Levens: " + levens, 12, 26);
  }

  function stop() {
    klaar = true;
    Speelhal.klaar({ score: score, gewonnen: score > 0, detail: score / 10 + " flessen gevangen" });
  }

  function naar(e) {
    var r = doek.getBoundingClientRect();
    kar = Math.max(40, Math.min(W - 40, (e.clientX - r.left) * W / r.width));
  }
  doek.addEventListener("pointermove", function (e) { if (!klaar) naar(e); });
  doek.addEventListener("pointerdown", function (e) { if (!klaar) naar(e); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") kar = Math.max(40, kar - 28);
    else if (e.key === "ArrowRight") kar = Math.min(W - 40, kar + 28);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
