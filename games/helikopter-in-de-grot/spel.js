// Helikopter in de grot. Houd vast om te stijgen; raak geen wand.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 360, H = 560, X = 70, BW = 24;
  var cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  cv.style.cssText = "touch-action:none;width:min(88vw,360px);height:auto;";
  vlak.appendChild(cv);
  var ctx = cv.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Houd het scherm vast (of de spatie) om te stijgen.";
  vlak.appendChild(klad);

  var y, muren, top, bot, score, lopend, vorige, stappen, begin, stijgt = false, bezigLoop = false;
  var MAX_STAPPEN = 24000, MAX_MS = 120000;

  function reset() {
    y = H / 2; muren = []; score = 0; lopend = true; vorige = 0; stappen = 0;
    top = 90; bot = H - 90; stijgt = false;
    begin = Date.now();
    Speelhal.bezig(0);
    var x = 0;
    while (x < W + 200) { muren.push({ x: x, top: top, bot: bot }); x += BW; }
    if (!bezigLoop) { bezigLoop = true; requestAnimationFrame(lus); }
  }
  function lus(t) {
    if (!lopend) { bezigLoop = false; return; }
    if (!vorige) vorige = t;
    var dt = Math.min(50, t - vorige);
    vorige = t; stappen++;
    if (stappen > MAX_STAPPEN || Date.now() - begin > MAX_MS) { einde(); return; }
    var f = dt / 16;
    y += (stijgt ? -3.2 : 2.6) * f;
    var snel = 3;
    var nieuwTop = top, nieuwBot = bot;
    for (var i = muren.length - 1; i >= 0; i--) {
      muren[i].x -= snel * f;
      if (muren[i].x + BW < 0) muren.splice(i, 1);
    }
    // nieuwe kolom rechts
    var rechts = W;
    for (var j = 0; j < muren.length; j++) if (muren[j].x > rechts) rechts = muren[j].x;
    if (rechts < W + BW) {
      nieuwTop = Math.max(40, Math.min(H - 180, top + (Math.random() * 40 - 20)));
      nieuwBot = Math.min(H - 40, Math.max(nieuwTop + 110, bot + (Math.random() * 40 - 20)));
      top = nieuwTop; bot = nieuwBot;
      muren.push({ x: rechts + BW, top: top, bot: bot });
    }
    score += dt * 0.02;
    Speelhal.bezig(Math.round(score));
    // botsing
    for (var k = 0; k < muren.length; k++) {
      var m = muren[k];
      if (X + 20 > m.x && X - 4 < m.x + BW) {
        if (y - 12 < m.top || y + 12 > m.bot) { einde(); return; }
      }
    }
    teken();
    requestAnimationFrame(lus);
  }
  function teken() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#f4f6fb"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#8a6d3b";
    for (var i = 0; i < muren.length; i++) {
      var m = muren[i];
      ctx.fillRect(m.x, 0, BW, m.top);
      ctx.fillRect(m.x, m.bot, BW, H - m.bot);
    }
    ctx.fillStyle = "#2563eb";
    ctx.fillRect(X - 4, y - 8, 24, 16);
    ctx.fillRect(X + 14, y - 3, 16, 3);
  }
  function einde() {
    lopend = false;
    Speelhal.klaar({ score: Math.round(score), tijdMs: Date.now() - begin, gewonnen: false,
      detail: "afgelegd: " + Math.round(score) });
  }
  function neer(e) { if (e) e.preventDefault(); stijgt = true; }
  function op() { stijgt = false; }
  cv.addEventListener("pointerdown", neer);
  cv.addEventListener("pointerup", op);
  cv.addEventListener("pointerleave", op);
  document.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "ArrowUp") { stijgt = true; e.preventDefault(); } });
  document.addEventListener("keyup", function (e) { if (e.key === " " || e.key === "ArrowUp") stijgt = false; });
  window.spelOpnieuw = reset;
  reset();
})();
