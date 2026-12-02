// Squashbaan: kaats de bal tegen de muur en houd hem in het spel.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 540;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var bat, bal, score, klaar, beginTijd, doel = 15, gen = 0, laatste = 0, links, rechts;

  function nieuw() {
    bat = { x: B / 2, y: H - 40, b: 90, h: 16 };
    bal = { x: B / 2, y: H - 120, r: 10, vx: 150, vy: -260 };
    score = 0; klaar = false; beginTijd = Date.now(); links = rechts = false;
    Speelhal.bezig(0); start();
  }

  function stap(dt) {
    if (links) bat.x -= 340 * dt;
    if (rechts) bat.x += 340 * dt;
    bat.x = Math.max(bat.b / 2, Math.min(B - bat.b / 2, bat.x));
    bal.x += bal.vx * dt; bal.y += bal.vy * dt;
    if (bal.x - bal.r < 0) { bal.x = bal.r; bal.vx = Math.abs(bal.vx); }
    if (bal.x + bal.r > B) { bal.x = B - bal.r; bal.vx = -Math.abs(bal.vx); }
    if (bal.y - bal.r < 0) { bal.y = bal.r; bal.vy = Math.abs(bal.vy); }
    if (bal.vy > 0 && bal.y + bal.r >= bat.y - bat.h / 2 && bal.y - bal.r <= bat.y + bat.h / 2 &&
        bal.x > bat.x - bat.b / 2 - bal.r && bal.x < bat.x + bat.b / 2 + bal.r) {
      bal.y = bat.y - bat.h / 2 - bal.r;
      bal.vy = -Math.abs(bal.vy) * 1.02;
      bal.vx += (bal.x - bat.x) * 3;
      score++; Speelhal.bezig(score);
      if (score >= doel) return stop(true, "de muur " + doel + " keer geraakt");
    }
    if (bal.y - bal.r > H) return stop(false, "de bal viel op de grond");
    bal.vx = Math.max(-360, Math.min(360, bal.vx));
  }

  function teken() {
    ctx.fillStyle = "#2b2437"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#3a3350";
    ctx.fillRect(0, 0, B, 20);
    for (var i = 0; i < 6; i++) {
      ctx.strokeStyle = "rgba(255,255,255,.08)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, 40 + i * 80); ctx.lineTo(B, 40 + i * 80); ctx.stroke();
    }
    ctx.fillStyle = "#e0662f";
    ctx.beginPath(); ctx.roundRect(bat.x - bat.b / 2, bat.y - bat.h / 2, bat.b, bat.h, 7); ctx.fill();
    ctx.fillStyle = "#eaff4b";
    ctx.beginPath(); ctx.arc(bal.x, bal.y, bal.r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "700 22px system-ui"; ctx.textAlign = "center";
    ctx.fillText("muur " + score + "/" + doel, B / 2, 40);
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

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") links = true;
    if (e.key === "ArrowRight") rechts = true;
  });
  document.addEventListener("keyup", function (e) {
    if (e.key === "ArrowLeft") links = false;
    if (e.key === "ArrowRight") rechts = false;
  });
  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); });
  doek.addEventListener("pointermove", function (e) {
    if (e.buttons === 0 && e.pointerType === "mouse") return;
    var r = doek.getBoundingClientRect();
    bat.x = Math.max(bat.b / 2, Math.min(B - bat.b / 2, (e.clientX - r.left) * B / r.width));
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
