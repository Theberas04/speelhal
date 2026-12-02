// Springen over hindernissen. Tim je sprongen precies tussen de hindernissen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 360, H = 560, GROND = H - 80;
  var cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  cv.style.cssText = "touch-action:none;width:min(88vw,360px);height:auto;";
  vlak.appendChild(cv);
  var ctx = cv.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tim je sprongen precies tussen de hindernissen.";
  vlak.appendChild(klad);

  var speler, hindernissen, score, lopend, vorige, stappen, begin, gapTimer, bezigLoop = false;
  var MAX_STAPPEN = 24000, MAX_MS = 120000;

  function spring() {
    if (!lopend) return;
    if (speler.y >= GROND - 1) speler.vy = -14;
  }
  function reset() {
    speler = { x: 70, y: GROND, vy: 0 };
    hindernissen = [];
    score = 0; lopend = true; vorige = 0; stappen = 0;
    gapTimer = 620;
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
    speler.vy += 0.9 * f;
    speler.y += speler.vy * f;
    if (speler.y > GROND) { speler.y = GROND; speler.vy = 0; }
    gapTimer -= dt;
    if (gapTimer <= 0) {
      gapTimer = 620 + Math.random() * (1050 - 620);
      hindernissen.push({ x: W + 20, w: 26 + Math.random() * 18, h: 30 + Math.random() * 34, gepasseerd: false });
    }
    var snel = 4 + score * 0.05;
    for (var i = hindernissen.length - 1; i >= 0; i--) {
      var o = hindernissen[i];
      o.x -= snel * f;
      if (!o.gepasseerd && o.x + o.w < speler.x) { o.gepasseerd = true; score += 1; Speelhal.bezig(score); }
      if (o.x + o.w < -10) { hindernissen.splice(i, 1); continue; }
      if (speler.x < o.x + o.w && speler.x + 26 > o.x && speler.y > GROND - o.h + 1) { einde(); return; }
    }
    teken();
    requestAnimationFrame(lus);
  }
  function teken() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#eaf2ff"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#cdd7ea"; ctx.fillRect(0, GROND, W, H - GROND);
    ctx.fillStyle = "#0f9d58"; ctx.fillRect(0, GROND - 4, W, 4);
    ctx.fillStyle = "#2563eb"; ctx.fillRect(speler.x, speler.y - 34, 26, 34);
    ctx.fillStyle = "#c0272d";
    for (var i = 0; i < hindernissen.length; i++) {
      var o = hindernissen[i];
      ctx.fillRect(o.x, GROND - o.h, o.w, o.h);
    }
  }
  function einde() {
    lopend = false;
    Speelhal.klaar({ score: Math.round(score), tijdMs: Date.now() - begin, gewonnen: false,
      detail: "afgelegd: " + Math.round(score) + " punten" });
  }
  cv.addEventListener("pointerdown", function (e) { e.preventDefault(); spring(); });
  document.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "ArrowUp") spring(); });
  window.spelOpnieuw = reset;
  reset();
})();
