// Onderzeeboot duiken. Beweeg de boot, ontwijk mijnen en verzamel zuurstof.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 360, H = 560;
  var cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  cv.style.cssText = "touch-action:none;width:min(88vw,360px);height:auto;";
  vlak.appendChild(cv);
  var ctx = cv.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Sleep of gebruik de pijltjes om te bewegen.";
  vlak.appendChild(klad);

  var boot, dingen, zuurstof, score, lopend, vorige, stappen, begin, timer, richting = 0, doelX = W / 2, bezigLoop = false;
  var MAX_STAPPEN = 24000, MAX_MS = 120000;

  function reset() {
    boot = { x: W / 2, y: H - 60 }; doelX = W / 2;
    dingen = []; zuurstof = 100; score = 0; lopend = true; vorige = 0; stappen = 0; timer = 500; richting = 0;
    begin = Date.now();
    Speelhal.bezig(0);
    if (!bezigLoop) { bezigLoop = true; requestAnimationFrame(lus); }
  }
  function lus(t) {
    if (!lopend) { bezigLoop = false; return; }
    if (!vorige) vorige = t;
    var dt = Math.min(50, t - vorige);
    vorige = t; stappen++;
    if (stappen > MAX_STAPPEN || Date.now() - begin > MAX_MS) { einde("tijd om"); return; }
    var f = dt / 16;
    doelX += richting * 5 * f;
    doelX = Math.max(24, Math.min(W - 24, doelX));
    boot.x += (doelX - boot.x) * 0.2 * f;
    zuurstof -= 0.055 * f;
    if (zuurstof <= 0) { einde("geen zuurstof meer"); return; }
    timer -= dt;
    if (timer <= 0) {
      timer = 620 + Math.random() * 420;
      var mijn = Math.random() < 0.6;
      dingen.push({ x: 24 + Math.random() * (W - 48), y: -20, r: mijn ? 15 : 13, mijn: mijn });
    }
    var val = 2.1 + Math.min(2.4, score * 0.02);
    for (var i = dingen.length - 1; i >= 0; i--) {
      var d = dingen[i];
      d.y += val * f;
      if (d.y > H + 20) { dingen.splice(i, 1); continue; }
      var afstand = Math.sqrt((d.x - boot.x) * (d.x - boot.x) + (d.y - boot.y) * (d.y - boot.y));
      if (afstand < d.r + 16) {
        if (d.mijn) { einde("tegen een mijn"); return; }
        score += 5; zuurstof = Math.min(100, zuurstof + 12);
        Speelhal.bezig(score);
        dingen.splice(i, 1);
      }
    }
    teken();
    requestAnimationFrame(lus);
  }
  function teken() {
    ctx.clearRect(0, 0, W, H);
    var grd = ctx.createLinearGradient(0, 0, 0, H);
    grd.addColorStop(0, "#bfe3ff"); grd.addColorStop(1, "#1b4f7a");
    ctx.fillStyle = grd; ctx.fillRect(0, 0, W, H);
    for (var i = 0; i < dingen.length; i++) {
      var d = dingen[i];
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = d.mijn ? "#c0272d" : "#00c2c7";
      ctx.fill();
    }
    ctx.fillStyle = "#f5c542";
    ctx.beginPath();
    ctx.ellipse(boot.x, boot.y, 20, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#1b1f2a";
    ctx.fillRect(boot.x - 6, boot.y - 18, 4, 10);
    ctx.fillStyle = "rgba(255,255,255,.85)";
    ctx.fillRect(12, 12, 120, 10);
    ctx.fillStyle = "#00c2c7";
    ctx.fillRect(12, 12, 120 * Math.max(0, zuurstof) / 100, 10);
  }
  function einde(reden) {
    lopend = false;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: false, detail: reden });
  }
  function naar(e) {
    var r = cv.getBoundingClientRect();
    doelX = (e.clientX - r.left) / r.width * W;
  }
  cv.addEventListener("pointermove", function (e) { e.preventDefault(); naar(e); });
  cv.addEventListener("pointerdown", function (e) { e.preventDefault(); naar(e); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") richting = -1;
    if (e.key === "ArrowRight") richting = 1;
  });
  document.addEventListener("keyup", function (e) {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") richting = 0;
  });
  window.spelOpnieuw = reset;
  reset();
})();
