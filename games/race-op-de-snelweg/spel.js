// Race op de snelweg. Stuur langs het verkeer zo lang mogelijk.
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
  klad.textContent = "Sleep of gebruik de pijltjes om te sturen.";
  vlak.appendChild(klad);

  var auto, verkeer, score, lopend, vorige, stappen, begin, timer, doelX = W / 2, richting = 0, bezigLoop = false;
  var MAX_STAPPEN = 24000, MAX_MS = 120000;
  var BANEN = [70, 165, 260, 355];

  function reset() {
    auto = { x: BANEN[1], y: H - 90 }; doelX = BANEN[1];
    verkeer = []; score = 0; lopend = true; vorige = 0; stappen = 0; timer = 450; richting = 0;
    begin = Date.now();
    Speelhal.bezig(0);
    if (!bezigLoop) { bezigLoop = true; requestAnimationFrame(lus); }
  }
  function lus(t) {
    if (!lopend) { bezigLoop = false; return; }
    if (!vorige) vorige = t;
    var dt = Math.min(50, t - vorige);
    vorige = t; stappen++;
    if (stappen > MAX_STAPPEN || Date.now() - begin > MAX_MS) { einde(); return; }
    var f = dt / 16;
    doelX += richting * 5 * f;
    doelX = Math.max(40, Math.min(W - 40, doelX));
    auto.x += (doelX - auto.x) * 0.22 * f;
    score += dt * 0.03;
    Speelhal.bezig(Math.round(score));
    timer -= dt;
    if (timer <= 0) {
      timer = 480 + Math.random() * 380;
      var baan = BANEN[Math.floor(Math.random() * BANEN.length)];
      verkeer.push({ x: baan, y: -70 });
    }
    var val = 3 + Math.min(3, score * 0.01);
    for (var i = verkeer.length - 1; i >= 0; i--) {
      var v = verkeer[i];
      v.y += val * f;
      if (v.y > H + 70) { verkeer.splice(i, 1); continue; }
      if (Math.abs(v.x - auto.x) < 34 && Math.abs(v.y - auto.y) < 54) { einde(); return; }
    }
    teken();
    requestAnimationFrame(lus);
  }
  function teken() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#4b5563"; ctx.fillRect(0, 0, W, H);
    var scroll = (score * 4) % 60;
    ctx.fillStyle = "#f8fafc";
    for (var i = -60; i < H + 60; i += 60) {
      ctx.fillRect(W / 2 - 2, i + scroll, 4, 30);
    }
    ctx.fillStyle = "#c0272d";
    for (var k = 0; k < verkeer.length; k++) {
      var v = verkeer[k];
      ctx.fillRect(v.x - 20, v.y - 30, 40, 60);
    }
    ctx.fillStyle = "#2563eb";
    ctx.fillRect(auto.x - 20, auto.y - 30, 40, 60);
  }
  function einde() {
    lopend = false;
    Speelhal.klaar({ score: Math.round(score), tijdMs: Date.now() - begin, gewonnen: false,
      detail: "afgelegd: " + Math.round(score) });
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
