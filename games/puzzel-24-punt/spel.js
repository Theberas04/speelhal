// Puzzel: 24-punt -- verbind negen stippen met vier lijnen
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 300, RAND = 40;
  var canvas = document.createElement("canvas");
  canvas.width = B; canvas.height = B;
  canvas.style.cssText = "display:block;background:#f7f8fc;border-radius:10px;touch-action:none;";
  var ctx = canvas.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(canvas);
  vlak.appendChild(klad);
  var MIN = -1, MAX = 3;
  var pad, klaar, begonnen, startTijd;
  var stippen = [];
  for (var y = 0; y < 3; y++) for (var x = 0; x < 3; x++) stippen.push([x, y]);

  function px(c) { return RAND + (c - MIN) * (B - 2 * RAND) / (MAX - MIN); }
  function naarCoord(e) {
    var r = canvas.getBoundingClientRect();
    var cx = px(MIN) + (e.clientX - r.left) / r.width * (px(MAX) - px(MIN));
    var cy = px(MIN) + (e.clientY - r.top) / r.height * (px(MAX) - px(MIN));
    var gx = MIN + Math.round((cx - px(MIN)) / (px(MAX) - px(MIN)) * (MAX - MIN));
    var gy = MIN + Math.round((cy - px(MIN)) / (px(MAX) - px(MIN)) * (MAX - MIN));
    return [gx, gy];
  }
  function nieuw() {
    pad = []; klaar = false; begonnen = false; startTijd = 0;
    Speelhal.bezig(0);
    klad.textContent = "Tik punten om lijnen te tekenen. Bedek alle negen stippen met vier rechte lijnen.";
    teken();
  }
  function teken() {
    ctx.clearRect(0, 0, B, B);
    ctx.strokeStyle = "#2764a8"; ctx.lineWidth = 4;
    for (var i = 1; i < pad.length; i++) {
      ctx.beginPath(); ctx.moveTo(px(pad[i - 1][0]), px(pad[i - 1][1]));
      ctx.lineTo(px(pad[i][0]), px(pad[i][1])); ctx.stroke();
    }
    ctx.fillStyle = "#1c2536";
    stippen.forEach(function (s) {
      ctx.beginPath(); ctx.arc(px(s[0]), px(s[1]), 6, 0, Math.PI * 2); ctx.fill();
    });
    pad.forEach(function (p) {
      ctx.fillStyle = "#f6c945";
      ctx.beginPath(); ctx.arc(px(p[0]), px(p[1]), 6, 0, Math.PI * 2); ctx.fill();
    });
  }
  function afstand(s, a, b) {
    var vx = b[0] - a[0], vy = b[1] - a[1];
    var t = ((s[0] - a[0]) * vx + (s[1] - a[1]) * vy) / (vx * vx + vy * vy);
    if (t < 0) t = 0; if (t > 1) t = 1;
    var qx = a[0] + t * vx, qy = a[1] + t * vy;
    return Math.hypot(s[0] - qx, s[1] - qy);
  }
  function bedekt() {
    return stippen.every(function (s) {
      for (var i = 1; i < pad.length; i++) if (afstand(s, pad[i - 1], pad[i]) < 0.15) return true;
      return false;
    });
  }
  canvas.addEventListener("click", function (e) {
    if (klaar) return;
    if (!begonnen) { begonnen = true; startTijd = Date.now(); }
    var c = naarCoord(e);
    if (c[0] < MIN || c[0] > MAX || c[1] < MIN || c[1] > MAX) return;
    pad.push(c);
    teken();
    if (pad.length >= 5) {
      if (bedekt() && pad.length - 1 <= 4) einde();
    }
  });
  function einde() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: 0, tijdMs: Date.now() - startTijd, zetten: pad.length - 1, gewonnen: true,
      detail: "negen stippen met vier lijnen" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
