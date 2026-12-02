// IJsberen vangen: tik de ijsberen voordat ze over het ijs wegschuiven.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 540;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var beren, score, klaar, beginTijd, doel = 10, gen = 0, laatste = 0, teller, tijd;

  function nieuw() {
    beren = []; score = 0; klaar = false; beginTijd = Date.now(); teller = 0.5; tijd = 30;
    Speelhal.bezig(0); start();
  }

  function beer() {
    var r = 20 + Math.random() * 12;
    var hoek = Math.random() * Math.PI * 2;
    beren.push({ x: 40 + Math.random() * (B - 80), y: 60 + Math.random() * (H - 120), r: r,
      vx: Math.cos(hoek) * 60, vy: Math.sin(hoek) * 60, leven: 3.2 });
  }

  function vang(px, py) {
    if (klaar) return;
    for (var i = beren.length - 1; i >= 0; i--) {
      var b = beren[i], dx = b.x - px, dy = b.y - py;
      if (dx * dx + dy * dy <= b.r * b.r) {
        beren.splice(i, 1); score++; Speelhal.bezig(score);
        if (score >= doel) return stop(true, "alle ijsberen gevangen");
        return;
      }
    }
  }

  function stap(dt) {
    tijd -= dt;
    if (tijd <= 0) return stop(false, "de tijd is om");
    teller -= dt;
    if (teller <= 0) { beer(); teller = Math.max(0.5, 1.4 - score * 0.06); }
    for (var i = beren.length - 1; i >= 0; i--) {
      var b = beren[i];
      b.x += b.vx * dt; b.y += b.vy * dt;
      b.vx *= 0.995; b.vy *= 0.995;
      if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx); }
      if (b.x > B - b.r) { b.x = B - b.r; b.vx = -Math.abs(b.vx); }
      if (b.y < b.r + 30) { b.y = b.r + 30; b.vy = Math.abs(b.vy); }
      if (b.y > H - b.r) { b.y = H - b.r; b.vy = -Math.abs(b.vy); }
      b.leven -= dt;
      if (b.leven <= 0) beren.splice(i, 1);
    }
  }

  function teken() {
    ctx.fillStyle = "#dff1ff"; ctx.fillRect(0, 0, B, H);
    ctx.strokeStyle = "rgba(180,210,235,.8)"; ctx.lineWidth = 1;
    for (var i = 0; i < 10; i++) {
      ctx.beginPath(); ctx.moveTo(0, i * 60 + 30); ctx.lineTo(B, i * 60 + 10);
      ctx.moveTo((i * 70) % B, 0); ctx.lineTo((i * 70) % B + 60, H); ctx.stroke();
    }
    beren.forEach(function (b) {
      var doorzichtig = b.leven < 1 ? 0.4 : 1;
      ctx.globalAlpha = doorzichtig;
      ctx.fillStyle = "#f4f7fb";
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(b.x - b.r * 0.5, b.y - b.r * 0.7, b.r * 0.35, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(b.x + b.r * 0.5, b.y - b.r * 0.7, b.r * 0.35, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#1b1f2a";
      ctx.beginPath(); ctx.arc(b.x - b.r * 0.3, b.y - b.r * 0.1, 2.4, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(b.x + b.r * 0.3, b.y - b.r * 0.1, 2.4, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(b.x, b.y + b.r * 0.3, 2.6, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
    });
    ctx.fillStyle = "#1b1f2a"; ctx.font = "700 20px system-ui"; ctx.textAlign = "center";
    ctx.fillText("beren " + score + "/" + doel + "  -  " + Math.max(0, Math.ceil(tijd)) + "s", B / 2, 30);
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
    vang((e.clientX - r.left) * B / r.width, (e.clientY - r.top) * H / r.height);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
