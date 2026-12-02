// Vliegen door ringen. Tik om te stijgen; vlieg door elke ring.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 360, H = 560, X = 80;
  var cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  cv.style.cssText = "touch-action:none;width:min(88vw,360px);height:auto;";
  vlak.appendChild(cv);
  var ctx = cv.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik om te stijgen. Vlieg door de opening in elke ring.";
  vlak.appendChild(klad);

  var y, vy, ringen, score, lopend, vorige, stappen, begin, timer, bezigLoop = false;
  var MAX_STAPPEN = 24000, MAX_MS = 120000;

  function flap() { if (lopend) vy = -6.5; }
  function reset() {
    y = H / 2; vy = 0; ringen = []; score = 0; lopend = true; vorige = 0; stappen = 0; timer = 700;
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
    vy += 0.42 * f;
    y += vy * f;
    if (y < 16 || y > H - 16) { einde(); return; }
    timer -= dt;
    if (timer <= 0) {
      timer = 900 + Math.random() * 500;
      ringen.push({ x: W + 30, y: 70 + Math.random() * (H - 160), gat: 96, al: false });
    }
    var snel = 3.4;
    for (var i = ringen.length - 1; i >= 0; i--) {
      var r = ringen[i];
      r.x -= snel * f;
      if (!r.al && r.x <= X) {
        r.al = true;
        if (Math.abs(y - r.y) <= r.gat / 2 - 4) { score += 1; Speelhal.bezig(score); }
        else { einde(); return; }
      }
      if (r.x < -30) ringen.splice(i, 1);
    }
    teken();
    requestAnimationFrame(lus);
  }
  function teken() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#dff0ff"; ctx.fillRect(0, 0, W, H);
    for (var i = 0; i < ringen.length; i++) {
      var r = ringen[i];
      ctx.fillStyle = "#7c3aed";
      ctx.fillRect(r.x - 8, 0, 16, r.y - r.gat / 2);
      ctx.fillRect(r.x - 8, r.y + r.gat / 2, 16, H - (r.y + r.gat / 2));
    }
    ctx.fillStyle = "#0f9d58";
    ctx.beginPath();
    ctx.moveTo(X + 12, y);
    ctx.lineTo(X - 8, y - 9);
    ctx.lineTo(X - 8, y + 9);
    ctx.closePath();
    ctx.fill();
  }
  function einde() {
    lopend = false;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: false,
      detail: "door " + score + " ringen" });
  }
  cv.addEventListener("pointerdown", function (e) { e.preventDefault(); flap(); });
  document.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "ArrowUp") flap(); });
  window.spelOpnieuw = reset;
  reset();
})();
