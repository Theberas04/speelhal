// Waterglijden: glijd met het pijltje links-rechts over het water en ontwijk de obstakels.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 540;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var plank, brokken, score, klaar, beginTijd, doel = 20, gen = 0, laatste = 0, teller = 0, golf = 0;
  var naarLinks = false, naarRechts = false, slepen = null;

  function nieuw() {
    plank = { x: B / 2, y: H - 80, b: 40, h: 16 };
    brokken = []; score = 0; teller = 0; golf = 0; klaar = false; beginTijd = Date.now();
    naarLinks = naarRechts = false; slepen = null;
    Speelhal.bezig(0); start();
  }

  function brok() {
    var b = 26 + Math.random() * 30;
    brokken.push({ x: 20 + Math.random() * (B - 40), y: -b, r: b / 2, v: 130 + Math.random() * 100 });
  }

  function stap(dt) {
    if (naarLinks) plank.x -= 250 * dt;
    if (naarRechts) plank.x += 250 * dt;
    plank.x = Math.max(plank.b / 2 + 4, Math.min(B - plank.b / 2 - 4, plank.x));
    golf += dt; score += dt; Speelhal.bezig(Math.floor(score));
    if (score >= doel) return stop("de overkant gehaald");
    teller -= dt;
    if (teller <= 0) { brok(); teller = 0.7 - Math.min(0.4, score * 0.014); }
    for (var i = brokken.length - 1; i >= 0; i--) {
      var o = brokken[i]; o.y += o.v * dt;
      if (o.y - o.r > H) { brokken.splice(i, 1); continue; }
      if (Math.abs(o.x - plank.x) < o.r + plank.b / 2 - 4 && Math.abs(o.y - plank.y) < o.r + plank.h / 2)
        return stop("tegen een obstakel");
    }
  }

  function teken() {
    ctx.fillStyle = "#1f6fb2"; ctx.fillRect(0, 0, B, H);
    for (var i = 0; i < 8; i++) {
      var y = ((golf * 60 + i * 70) % (H + 70)) - 35;
      ctx.strokeStyle = "rgba(255,255,255,.16)"; ctx.lineWidth = 3;
      ctx.beginPath();
      for (var x = 0; x <= B; x += 12) ctx.lineTo(x, y + Math.sin((x + i * 40) / 30) * 6);
      ctx.stroke();
    }
    brokken.forEach(function (o) {
      ctx.fillStyle = "#5a4632";
      ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#3d2f22";
      ctx.beginPath(); ctx.arc(o.x - o.r / 3, o.y - o.r / 3, o.r / 3, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = "#c98b3f";
    ctx.beginPath(); ctx.roundRect(plank.x - plank.b / 2, plank.y - plank.h / 2, plank.b, plank.h, 5); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "700 22px system-ui"; ctx.textAlign = "center";
    ctx.fillText(Math.floor(score) + " / " + doel, B / 2, 30);
  }

  function stop(reden) {
    if (klaar) return; klaar = true;
    Speelhal.klaar({ score: Math.floor(score), tijdMs: Date.now() - beginTijd,
      gewonnen: score >= doel, detail: reden });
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
    if (e.key === "ArrowLeft") naarLinks = true;
    if (e.key === "ArrowRight") naarRechts = true;
  });
  document.addEventListener("keyup", function (e) {
    if (e.key === "ArrowLeft") naarLinks = false;
    if (e.key === "ArrowRight") naarRechts = false;
  });
  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); slepen = e.clientX; });
  doek.addEventListener("pointermove", function (e) {
    if (slepen === null) return;
    var r = doek.getBoundingClientRect();
    plank.x = Math.max(plank.b / 2 + 4, Math.min(B - plank.b / 2 - 4, (e.clientX - r.left) * B / r.width));
  });
  doek.addEventListener("pointerup", function () { slepen = null; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
