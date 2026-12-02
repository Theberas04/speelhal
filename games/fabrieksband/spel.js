// Fabrieksband: sorteer de pakketten zo snel je kunt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 480; doek.height = 300;
  doek.style.maxWidth = "100%"; doek.style.touchAction = "none";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var W = 480, H = 300;
  var KLEUREN = ["#c0272d", "#2563eb"];
  var NAMEN = ["rood", "blauw"];

  var dozen, doel, score, klaar, loper, vorige, spawn, klok, rest, timer;

  function nieuw() {
    dozen = []; doel = Math.floor(Math.random() * 2); score = 0;
    klaar = false; spawn = 0; klok = 0; vorige = 0; rest = 45;
    Speelhal.bezig(0);
    if (timer) clearInterval(timer);
    timer = setInterval(function () {
      if (klaar) return;
      rest--; if (rest <= 0) stop();
    }, 1000);
    if (loper) cancelAnimationFrame(loper);
    loper = requestAnimationFrame(lus);
  }

  function lus(t) {
    var dt = vorige ? Math.min(0.05, (t - vorige) / 1000) : 0;
    vorige = t; stap(dt); teken();
    if (!klaar) loper = requestAnimationFrame(lus);
  }

  function stap(dt) {
    klok += dt;
    spawn -= dt;
    if (spawn <= 0) { spawn = Math.max(0.35, 0.9 - klok * 0.01); dozen.push({ x: W + 40, y: 90, kleur: Math.floor(Math.random() * 2) }); }
    var snelheid = 110 + klok * 6;
    dozen.forEach(function (d) { d.x -= snelheid * dt; });
    for (var i = dozen.length - 1; i >= 0; i--) if (dozen[i].x < -40) dozen.splice(i, 1);
  }

  function teken() {
    ctx.fillStyle = "#f7f8fc"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#d7dbe7"; ctx.fillRect(0, 130, W, 26);
    ctx.strokeStyle = "#b9bfd0"; ctx.lineWidth = 2;
    for (var s = (klok * 90) % 40; s < W; s += 40) { ctx.beginPath(); ctx.moveTo(s, 130); ctx.lineTo(s + 18, 130); ctx.stroke(); }
    dozen.forEach(function (d) {
      ctx.fillStyle = KLEUREN[d.kleur]; ctx.fillRect(d.x, d.y - 26, 40, 52);
      ctx.strokeStyle = "#1b1f2a"; ctx.lineWidth = 2; ctx.strokeRect(d.x, d.y - 26, 40, 52);
    });
    ctx.fillStyle = "#1b1f2a"; ctx.font = "16px system-ui";
    ctx.fillText("Tik pakketten met kleur:", 12, 30);
    ctx.fillStyle = KLEUREN[doel];
    ctx.fillRect(200, 16, 26, 26);
    ctx.fillStyle = "#1b1f2a"; ctx.fillText("Rood: " + (doel === 0 ? score : "-") + "  Tijd: " + rest, 340, 34);
    ctx.fillStyle = "#6b7280"; ctx.font = "14px system-ui";
    ctx.fillText("Score: " + score + "   (doel: " + NAMEN[doel] + ")", 12, H - 14);
  }

  function sorteer(x, y) {
    if (klaar) return;
    for (var i = dozen.length - 1; i >= 0; i--) {
      var d = dozen[i];
      if (x >= d.x && x <= d.x + 40 && y >= d.y - 26 && y <= d.y + 26) {
        if (d.kleur === doel) score += 10; else score = Math.max(0, score - 5);
        dozen.splice(i, 1);
        doel = Math.floor(Math.random() * 2);
        Speelhal.bezig(score);
        return;
      }
    }
  }

  function stop() {
    klaar = true;
    if (timer) clearInterval(timer);
    Speelhal.klaar({ score: score, gewonnen: score > 0, detail: score + " punten op de band" });
  }

  doek.addEventListener("pointerdown", function (e) {
    var r = doek.getBoundingClientRect();
    sorteer((e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
