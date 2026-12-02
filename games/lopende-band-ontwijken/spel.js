// Lopende band ontwijken: spring over de dozen die op je af komen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 480; doek.height = 320;
  doek.style.maxWidth = "100%"; doek.style.touchAction = "none";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var W = 480, H = 320;
  var grond = 250;

  var afstand, dozen, sprong, spelerY, klaar, loper, vorige, spawn, klok;

  function nieuw() {
    afstand = 0; dozen = []; sprong = 0; spelerY = 0;
    klaar = false; spawn = 1; klok = 0; vorige = 0;
    Speelhal.bezig(0);
    if (loper) cancelAnimationFrame(loper);
    loper = requestAnimationFrame(lus);
  }

  function spring() {
    if (klaar) return;
    if (sprong <= 0) { sprong = 0.75; }
  }

  function lus(t) {
    var dt = vorige ? Math.min(0.05, (t - vorige) / 1000) : 0;
    vorige = t; stap(dt); teken();
    if (!klaar) loper = requestAnimationFrame(lus);
  }

  function stap(dt) {
    klok += dt;
    var snelheid = 200 + klok * 12;
    afstand += snelheid * dt / 10;
    spawn -= dt;
    if (spawn <= 0) { spawn = Math.max(0.55, 1.4 - klok * 0.01); dozen.push({ x: W + 30, w: 26 + Math.random() * 22 }); }
    dozen.forEach(function (d) { d.x -= snelheid * dt; });
    // sprongbeweging
    if (sprong > 0) {
      sprong -= dt;
      var t2 = 0.75 - Math.max(0, sprong);
      spelerY = -Math.sin(Math.PI * t2 / 0.75) * 90;
    } else spelerY = 0;
    for (var i = dozen.length - 1; i >= 0; i--) {
      if (dozen[i].x < -60) { dozen.splice(i, 1); continue; }
      // botsing
      var dx = 90, dy = grond - 60 + spelerY;
      if (dozen[i].x < dx + 16 && dozen[i].x + dozen[i].w > dx - 16 && dy + 40 > grond - 26) return stop();
    }
    Speelhal.bezig(Math.floor(afstand));
  }

  function teken() {
    ctx.fillStyle = "#eef1f9"; ctx.fillRect(0, 0, W, H);
    // band
    ctx.fillStyle = "#d7dbe7"; ctx.fillRect(0, grond, W, H - grond);
    ctx.strokeStyle = "#b9bfd0"; ctx.lineWidth = 2;
    for (var s = (klok * 120) % 40; s < W; s += 40) { ctx.beginPath(); ctx.moveTo(s, grond); ctx.lineTo(s + 20, grond); ctx.stroke(); }
    // dozen
    dozen.forEach(function (d) {
      ctx.fillStyle = "#c98a3c"; ctx.fillRect(d.x, grond - 26, d.w, 26);
      ctx.strokeStyle = "#8a5a1e"; ctx.lineWidth = 2; ctx.strokeRect(d.x, grond - 26, d.w, 26);
    });
    // speler
    var y = grond - 60 + spelerY;
    ctx.fillStyle = "#2563eb";
    ctx.beginPath(); ctx.arc(90, y + 10, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(80, y + 20, 20, 34);
    ctx.fillRect(74, y + 30, 8, 24); ctx.fillRect(98, y + 30, 8, 24);
    ctx.fillStyle = "#1b1f2a"; ctx.font = "15px system-ui";
    ctx.fillText("Afstand: " + Math.floor(afstand) + " m", 12, 26);
  }

  function stop() {
    klaar = true;
    Speelhal.klaar({ score: Math.floor(afstand), gewonnen: afstand > 0, detail: Math.floor(afstand) + " meter gelopen" });
  }

  doek.addEventListener("pointerdown", spring);
  document.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "ArrowUp") spring(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
