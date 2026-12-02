// Pizzabezorger: breng de pizza's op tijd rond.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 480; doek.height = 320;
  doek.style.maxWidth = "100%"; doek.style.touchAction = "none";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var W = 480, H = 320;
  var ZONE_X = 70, ZONE_B = 60;

  var huizen, score, mis, klaar, loper, vorige, spawn, klok;

  function nieuw() {
    huizen = []; score = 0; mis = 0; klaar = false; spawn = 1; klok = 0; vorige = 0;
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
    if (spawn <= 0) { spawn = Math.max(0.7, 1.5 - klok * 0.01); huizen.push({ x: W + 40, honger: 1 }); }
    var v = 90 + klok * 4;
    huizen.forEach(function (h) { h.x -= v * dt; });
    for (var i = huizen.length - 1; i >= 0; i--) {
      if (huizen[i].x < -60) {
        huizen.splice(i, 1); mis++;
        if (mis >= 3) { stop(); return; }
      }
    }
  }

  function bezorg(x, y) {
    if (klaar) return;
    for (var i = 0; i < huizen.length; i++) {
      var h = huizen[i];
      if (x >= h.x && x <= h.x + 46 && y >= 90 && y <= 160 && h.x >= ZONE_X && h.x <= ZONE_X + ZONE_B) {
        huizen.splice(i, 1); score += 10; Speelhal.bezig(score);
        return;
      }
    }
  }

  function teken() {
    ctx.fillStyle = "#eaf6ea"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#4b5563"; ctx.fillRect(0, 170, W, 60);
    ctx.strokeStyle = "#f4c542"; ctx.lineWidth = 4;
    ctx.setLineDash([18, 16]); ctx.beginPath(); ctx.moveTo(0, 200); ctx.lineTo(W, 200); ctx.stroke(); ctx.setLineDash([]);
    // bezorgzone
    ctx.fillStyle = "rgba(15,157,88,.15)"; ctx.fillRect(ZONE_X, 86, ZONE_B, 78);
    ctx.strokeStyle = "#0f9d58"; ctx.lineWidth = 2; ctx.strokeRect(ZONE_X, 86, ZONE_B, 78);
    huizen.forEach(function (h) {
      ctx.fillStyle = "#f2b179"; ctx.fillRect(h.x, 96, 46, 64);
      ctx.fillStyle = "#c0272d"; ctx.beginPath();
      ctx.moveTo(h.x - 4, 96); ctx.lineTo(h.x + 23, 70); ctx.lineTo(h.x + 50, 96); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#7c3aed"; ctx.beginPath(); ctx.arc(h.x + 23, 128, 11, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = "#1b1f2a"; ctx.font = "15px system-ui";
    ctx.fillText("Score: " + score + "   Gemist: " + mis + "/3", 12, 26);
    ctx.fillText("Tik een huis in het groene vak", 12, H - 12);
  }

  function stop() {
    klaar = true;
    Speelhal.klaar({ score: score, gewonnen: score > 0, detail: score / 10 + " pizza's bezorgd" });
  }

  doek.addEventListener("pointerdown", function (e) {
    var r = doek.getBoundingClientRect();
    bezorg((e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
