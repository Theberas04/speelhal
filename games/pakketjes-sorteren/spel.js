// Pakketjes sorteren: stuur elk pakket naar de juiste bak.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 480; doek.height = 330;
  doek.style.maxWidth = "100%"; doek.style.touchAction = "none";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var W = 480, H = 330;
  var ROOD = "#c0272d", BLAUW = "#2563eb";

  var pakketten, score, klaar, loper, vorige, spawn, levens;

  function nieuw() {
    pakketten = []; score = 0; levens = 3; klaar = false; spawn = 0.4; vorige = 0;
    Speelhal.bezig(0);
    if (loper) cancelAnimationFrame(loper);
    loper = requestAnimationFrame(lus);
  }

  function laagste() {
    var laag = null;
    pakketten.forEach(function (p) { if (!laag || p.y > laag.y) laag = p; });
    return laag;
  }

  function lus(t) {
    var dt = vorige ? Math.min(0.05, (t - vorige) / 1000) : 0;
    vorige = t; stap(dt); teken();
    if (!klaar) loper = requestAnimationFrame(lus);
  }

  function stap(dt) {
    spawn -= dt;
    if (spawn <= 0) { spawn = Math.max(0.8, 1.6 - score * 0.01); pakketten.push({ x: 70 + Math.random() * (W - 140), y: -20, kleur: Math.random() < 0.5 ? 0 : 1 }); }
    pakketten.forEach(function (p) { p.y += (60 + score) * dt; });
    for (var i = pakketten.length - 1; i >= 0; i--) {
      if (pakketten[i].y > H - 56) {
        pakketten.splice(i, 1);
        levens--; teken();
        if (levens <= 0) { stop(); return; }
      }
    }
  }

  function sorteer(kant) {
    if (klaar) return;
    var p = laagste();
    if (!p) return;
    var juist = (p.kleur === kant);   // kant 0 = rode bak links, 1 = blauwe bak rechts
    if (juist) { score += 10; Speelhal.bezig(score); }
    else { levens--; }
    pakketten.splice(pakketten.indexOf(p), 1);
    if (levens <= 0) stop();
  }

  function teken() {
    ctx.fillStyle = "#f7f8fc"; ctx.fillRect(0, 0, W, H);
    // bakken
    ctx.fillStyle = "#f2d6d6"; ctx.fillRect(20, H - 50, W / 2 - 30, 44);
    ctx.fillStyle = "#d6e0f8"; ctx.fillRect(W / 2 + 10, H - 50, W / 2 - 30, 44);
    ctx.strokeStyle = ROOD; ctx.lineWidth = 3; ctx.strokeRect(20, H - 50, W / 2 - 30, 44);
    ctx.strokeStyle = BLAUW; ctx.strokeRect(W / 2 + 10, H - 50, W / 2 - 30, 44);
    ctx.fillStyle = ROOD; ctx.font = "bold 15px system-ui"; ctx.fillText("ROOD", 70, H - 22);
    ctx.fillStyle = BLAUW; ctx.fillText("BLAUW", W / 2 + 62, H - 22);
    var p = laagste();
    pakketten.forEach(function (q) {
      ctx.fillStyle = q.kleur ? BLAUW : ROOD;
      ctx.fillRect(q.x - 16, q.y - 16, 32, 32);
      if (q === p) { ctx.strokeStyle = "#1b1f2a"; ctx.lineWidth = 3; ctx.strokeRect(q.x - 20, q.y - 20, 40, 40); }
    });
    ctx.fillStyle = "#1b1f2a"; ctx.font = "15px system-ui";
    ctx.fillText("Score: " + score + "   Levens: " + levens, 12, 26);
  }

  function stop() {
    klaar = true;
    Speelhal.klaar({ score: score, gewonnen: score > 0, detail: score + " pakketjes goed gesorteerd" });
  }

  doek.addEventListener("pointerdown", function (e) {
    var r = doek.getBoundingClientRect();
    var x = (e.clientX - r.left) * W / r.width;
    var y = (e.clientY - r.top) * H / r.height;
    if (y < H - 56) return;
    sorteer(x < W / 2 ? 0 : 1);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") sorteer(0);
    else if (e.key === "ArrowRight") sorteer(1);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
