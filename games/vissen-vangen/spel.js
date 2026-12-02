// Vissen vangen. Tik op een vis om hem binnen te halen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 360, H = 560, TIJD = 45;
  var cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  cv.style.cssText = "touch-action:none;width:min(88vw,360px);height:auto;";
  vlak.appendChild(cv);
  var ctx = cv.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik op een vis om hem te vangen. Vang er zoveel mogelijk.";
  vlak.appendChild(klad);

  var vissen, score, gevangen, lopend, vorige, stappen, begin, timer, rest, haak, haakTijd = 0, bezigLoop = false;
  var MAX_STAPPEN = 24000, MAX_MS = 120000;

  function reset() {
    vissen = []; score = 0; gevangen = 0; lopend = true; vorige = 0; stappen = 0; timer = 400; rest = TIJD;
    haak = null; haakTijd = 0;
    begin = Date.now();
    Speelhal.bezig(0);
    if (!bezigLoop) { bezigLoop = true; requestAnimationFrame(lus); }
  }
  function spawn() {
    var vanRechts = Math.random() < 0.5;
    var groot = Math.random() < 0.4;
    vissen.push({
      x: vanRechts ? W + 20 : -20, y: 60 + Math.random() * (H - 140),
      dx: (vanRechts ? -1 : 1) * (1 + Math.random() * 1.4), r: groot ? 20 : 13, punten: groot ? 15 : 5
    });
  }
  function lus(t) {
    if (!lopend) { bezigLoop = false; return; }
    if (!vorige) vorige = t;
    var dt = Math.min(50, t - vorige);
    vorige = t; stappen++;
    if (stappen > MAX_STAPPEN || Date.now() - begin > MAX_MS) { einde(); return; }
    var f = dt / 16;
    rest -= dt / 1000;
    if (rest <= 0) { einde(); return; }
    timer -= dt;
    if (timer <= 0) { timer = 520; spawn(); }
    for (var i = vissen.length - 1; i >= 0; i--) {
      var v = vissen[i];
      v.x += v.dx * f;
      if (v.x < -40 || v.x > W + 40) vissen.splice(i, 1);
    }
    if (haakTijd > 0) haakTijd -= dt;
    teken();
    requestAnimationFrame(lus);
  }
  function teken() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#d8f0ff"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#8fd0ea"; ctx.fillRect(0, H - 26, W, 26);
    ctx.fillStyle = "#4a7fa5";
    for (var i = 0; i < vissen.length; i++) {
      var v = vissen[i];
      ctx.beginPath();
      ctx.ellipse(v.x, v.y, v.r, v.r * 0.7, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(v.x + (v.dx < 0 ? v.r : -v.r), v.y);
      ctx.lineTo(v.x + (v.dx < 0 ? v.r + 12 : -v.r - 12), v.y - 8);
      ctx.lineTo(v.x + (v.dx < 0 ? v.r + 12 : -v.r - 12), v.y + 8);
      ctx.closePath(); ctx.fill();
    }
    if (haak && haakTijd > 0) {
      ctx.strokeStyle = "#6b7280"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(haak.x, 0); ctx.lineTo(haak.x, haak.y); ctx.stroke();
      ctx.beginPath(); ctx.arc(haak.x, haak.y, 5, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.fillRect(12, 12, 130, 12);
    ctx.fillStyle = "#0f9d58"; ctx.fillRect(12, 12, 130 * Math.max(0, rest) / TIJD, 12);
  }
  function vang(e) {
    if (!lopend) return;
    var r = cv.getBoundingClientRect();
    var px = (e.clientX - r.left) / r.width * W;
    var py = (e.clientY - r.top) / r.height * H;
    haak = { x: px, y: py }; haakTijd = 250;
    for (var i = vissen.length - 1; i >= 0; i--) {
      var v = vissen[i];
      var d = Math.sqrt((v.x - px) * (v.x - px) + (v.y - py) * (v.y - py));
      if (d < v.r + 22) { score += v.punten; gevangen++; Speelhal.bezig(score); vissen.splice(i, 1); break; }
    }
  }
  function einde() {
    lopend = false;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, zetten: gevangen, gewonnen: score > 0,
      detail: gevangen + " vissen gevangen" });
  }
  cv.addEventListener("pointerdown", function (e) { e.preventDefault(); vang(e); });
  window.spelOpnieuw = reset;
  reset();
})();
