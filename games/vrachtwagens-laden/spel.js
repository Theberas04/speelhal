// Vrachtwagens laden: laad de vrachtwagen voordat de tijd om is.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 480; doek.height = 320;
  doek.style.maxWidth = "100%"; doek.style.touchAction = "none";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var W = 480, H = 320;
  var CAP = 10;

  var dozen, geladen, score, klaar, loper, vorige, spawn, klok, rest, timer;

  function nieuw() {
    dozen = []; geladen = 0; score = 0; klaar = false; spawn = 0; klok = 0; vorige = 0; rest = 45;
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
    klok += dt; spawn -= dt;
    if (spawn <= 0) { spawn = Math.max(0.3, 0.8 - klok * 0.008); dozen.push({ x: W + 30, y: 88 }); }
    var v = 130 + klok * 5;
    dozen.forEach(function (d) { d.x -= v * dt; });
    for (var i = dozen.length - 1; i >= 0; i--) if (dozen[i].x < -34) dozen.splice(i, 1);
  }

  function laad(x, y) {
    if (klaar) return;
    for (var i = dozen.length - 1; i >= 0; i--) {
      var d = dozen[i];
      if (x >= d.x && x <= d.x + 30 && y >= d.y - 24 && y <= d.y + 24) {
        dozen.splice(i, 1); geladen++; score += 5; Speelhal.bezig(score);
        if (geladen >= CAP) { geladen = 0; score += 20; }
        return;
      }
    }
  }

  function teken() {
    ctx.fillStyle = "#f7f8fc"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#d7dbe7"; ctx.fillRect(0, 120, W, 22);
    dozen.forEach(function (d) {
      ctx.fillStyle = "#c98a3c"; ctx.fillRect(d.x, d.y - 24, 30, 48);
      ctx.strokeStyle = "#8a5a1e"; ctx.lineWidth = 2; ctx.strokeRect(d.x, d.y - 24, 30, 48);
    });
    // vrachtwagen
    var tx = 120, ty = H - 70;
    ctx.fillStyle = "#2563eb"; ctx.fillRect(tx, ty, 240, 54);
    ctx.fillStyle = "#1b1f2a"; ctx.fillRect(tx + 244, ty + 14, 44, 40);
    ctx.beginPath(); ctx.arc(tx + 40, ty + 60, 14, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(tx + 200, ty + 60, 14, 0, Math.PI * 2); ctx.fill();
    // laadvoortgang
    for (var i = 0; i < CAP; i++) {
      ctx.fillStyle = i < geladen ? "#f2b179" : "#d7dbe7";
      ctx.fillRect(tx + 8 + (i % 5) * 44, ty + 8 + Math.floor(i / 5) * 22, 38, 18);
    }
    ctx.fillStyle = "#1b1f2a"; ctx.font = "15px system-ui";
    ctx.fillText("Score: " + score + "   Tijd: " + rest + "   Vol: " + geladen + "/" + CAP, 12, 26);
  }

  function stop() {
    klaar = true;
    if (timer) clearInterval(timer);
    Speelhal.klaar({ score: score, gewonnen: score > 0, detail: score + " punten geladen" });
  }

  doek.addEventListener("pointerdown", function (e) {
    var r = doek.getBoundingClientRect();
    laad((e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
