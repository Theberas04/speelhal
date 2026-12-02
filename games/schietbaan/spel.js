// Schietbaan: raak alle bewegende doelwitten voordat de tijd om is.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 540;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var doelen, score, klaar, beginTijd, doel = 16, gen = 0, laatste = 0, klok, volgende, treffers;

  function nieuw() {
    doelen = []; score = 0; klaar = false; beginTijd = Date.now(); klok = 0; volgende = 0; treffers = [];
    for (var i = 0; i < 6; i++) schiet();
    volgende = 0.6;
    Speelhal.bezig(0); start();
  }

  function schiet() {
    var grote = 22 + Math.random() * 14;
    doelen.push({
      x: 30 + Math.random() * (B - 60), y: 70 + Math.random() * (H - 160),
      r: grote, vx: (Math.random() - 0.5) * 120, vy: (Math.random() - 0.5) * 120
    });
  }

  function mik(px, py) {
    if (klaar) return;
    for (var i = doelen.length - 1; i >= 0; i--) {
      var d = doelen[i], dx = d.x - px, dy = d.y - py;
      if (dx * dx + dy * dy <= d.r * d.r) {
        doelen.splice(i, 1); score++; Speelhal.bezig(score);
        treffers.push({ x: px, y: py, t: 1.0 });
        if (score >= doel) return stop(true, "alle doelwitten geraakt");
        return;
      }
    }
    treffers.push({ x: px, y: py, t: 1.0 });
  }

  function stap(dt) {
    klok += dt;
    if (klok >= 25) return stop(false, "de tijd is om");
    volgende -= dt;
    if (volgende <= 0) { schiet(); volgende = Math.max(0.4, 1.2 - score * 0.04); }
    doelen.forEach(function (d) {
      d.x += d.vx * dt; d.y += d.vy * dt;
      if (d.x - d.r < 4 || d.x + d.r > B - 4) d.vx *= -1;
      if (d.y - d.r < 60 || d.y + d.r > H - 6) d.vy *= -1;
      d.x = Math.max(d.r + 4, Math.min(B - d.r - 4, d.x));
      d.y = Math.max(d.r + 60, Math.min(H - d.r - 6, d.y));
    });
    for (var i = treffers.length - 1; i >= 0; i--) { treffers[i].t -= dt; if (treffers[i].t <= 0) treffers.splice(i, 1); }
  }

  function teken() {
    ctx.fillStyle = "#22252e"; ctx.fillRect(0, 0, B, H);
    doelen.forEach(function (d) {
      ctx.fillStyle = "#e05252";
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 0.65, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#e05252";
      ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 0.35, 0, Math.PI * 2); ctx.fill();
    });
    treffers.forEach(function (k) {
      ctx.strokeStyle = "rgba(255,210,63," + k.t + ")"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(k.x, k.y, (1 - k.t) * 22 + 4, 0, Math.PI * 2); ctx.stroke();
    });
    ctx.strokeStyle = "#8a8f9c"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(B / 2 - 14, 44); ctx.lineTo(B / 2, 18); ctx.lineTo(B / 2 + 14, 44); ctx.stroke();
    ctx.fillStyle = "#fff"; ctx.font = "700 22px system-ui"; ctx.textAlign = "center";
    ctx.fillText("geraakt " + score + "/" + doel + "  -  " + Math.max(0, Math.ceil(25 - klok)) + "s", B / 2, 40);
  }

  function stop(gewonnen, detail) {
    if (klaar) return; klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, gewonnen: gewonnen, detail: detail });
  }

  function start() {
    laatste = 0; var mijn = ++gen;
    requestAnimationFrame(function lus(nu) {
      if (mijn !== gen || klaar) return;
      if (!laatste) laatste = nu;
      var dt = Math.min(0.04, (nu - laatste) / 1000); laatste = nu;
      stap(dt); teken();
      requestAnimationFrame(lus);
    });
  }

  doek.addEventListener("pointerdown", function (e) {
    e.preventDefault();
    var r = doek.getBoundingClientRect();
    mik((e.clientX - r.left) * B / r.width, (e.clientY - r.top) * H / r.height);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
