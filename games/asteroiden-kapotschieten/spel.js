// Asteroïden kapotschieten: splits rotsen tot ze klein zijn.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 440, H = 520;
  var doek = document.createElement("canvas"), stift;
  doek.width = B; doek.height = H;
  doek.style.cssText = "width:100%;max-width:440px;touch-action:none";
  vlak.appendChild(doek); stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad";
  klad.textContent = "Beweeg met de pijltjes of door te slepen; spatie of tik om te schieten.";
  vlak.appendChild(klad);
  var schip, kogels, rotsen, score, levens, loop, klaar, vuurWacht;

  function nieuweRots(x, y, maat) {
    var v = 0.9 + Math.random() * 0.9 + (3 - maat) * 0.4;
    var hoek = Math.random() * Math.PI * 2;
    rotsen.push({ x: x, y: y, maat: maat, r: 12 + maat * 12, vx: Math.cos(hoek) * v, vy: Math.sin(hoek) * v, draai: 0 });
  }

  function nieuw() {
    schip = { x: B / 2, y: H - 34, r: 11 };
    kogels = []; rotsen = []; score = 0; levens = 3; klaar = false; vuurWacht = 0;
    for (var i = 0; i < 3; i++) nieuweRots(50 + Math.random() * (B - 100), 60 + Math.random() * 140, 3);
    Speelhal.bezig(0); teken();
    clearInterval(loop);
    loop = setInterval(stap, 1000 / 60);
  }

  function schiet() {
    if (klaar || vuurWacht > 0) return;
    kogels.push({ x: schip.x, y: schip.y - 14, vx: 0, vy: -9 });
    vuurWacht = 12;
  }

  function stap() {
    if (klaar) return;
    if (vuurWacht > 0) vuurWacht--;
    kogels.forEach(function (k) { k.x += k.vx; k.y += k.vy; });
    kogels = kogels.filter(function (k) { return k.y > -12; });
    rotsen.forEach(function (o) {
      o.x += o.vx; o.y += o.vy;
      if (o.x < o.r) { o.x = o.r; o.vx *= -1; }
      if (o.x > B - o.r) { o.x = B - o.r; o.vx *= -1; }
      if (o.y < o.r) { o.y = o.r; o.vy *= -1; }
      if (o.y > H - o.r) { o.y = H - o.r; o.vy *= -1; }
    });
    // kogels tegen rotsen
    for (var i = 0; i < rotsen.length; i++) {
      var o = rotsen[i];
      for (var j = 0; j < kogels.length; j++) {
        var k = kogels[j], dx = o.x - k.x, dy = o.y - k.y;
        if (dx * dx + dy * dy < (o.r + 4) * (o.r + 4)) {
          kogels.splice(j, 1); j--;
          score += (4 - o.maat) * 10; Speelhal.bezig(score);
          var mx = o.x, my = o.y, m = o.maat;
          rotsen.splice(i, 1); i--;
          if (m > 1) { nieuweRots(mx, my, m - 1); nieuweRots(mx, my, m - 1); }
          break;
        }
      }
    }
    if (rotsen.length < 3 && Math.random() < 0.01) nieuweRots(40 + Math.random() * (B - 80), 40 + Math.random() * 120, 3);
    // botsing met schip
    for (var q = 0; q < rotsen.length; q++) {
      var oo = rotsen[q], ddx = oo.x - schip.x, ddy = oo.y - schip.y;
      if (ddx * ddx + ddy * ddy < (oo.r + schip.r) * (oo.r + schip.r)) {
        levens--; Speelhal.bezig(score);
        rotsen.splice(q, 1); q--;
        if (levens <= 0) return einde();
      }
    }
    teken();
  }

  function einde() { klaar = true; clearInterval(loop); Speelhal.klaar({ score: score, gewonnen: false, detail: "levens op" }); }

  function teken() {
    stift.fillStyle = "#0b1020"; stift.fillRect(0, 0, B, H);
    rotsen.forEach(function (o) {
      stift.strokeStyle = "#a7b0c2"; stift.lineWidth = 2; stift.beginPath();
      for (var i = 0; i <= 7; i++) {
        var a = (i / 7) * Math.PI * 2, rr = o.r * (i % 2 ? 0.7 : 1);
        var px = o.x + Math.cos(a) * rr, py = o.y + Math.sin(a) * rr;
        if (i === 0) stift.moveTo(px, py); else stift.lineTo(px, py);
      }
      stift.stroke();
    });
    stift.fillStyle = "#e8f0ff";
    kogels.forEach(function (k) { stift.fillRect(k.x - 2, k.y - 8, 4, 12); });
    stift.fillStyle = "#5fe0b8"; stift.beginPath();
    stift.moveTo(schip.x, schip.y - 16); stift.lineTo(schip.x + 14, schip.y + 12);
    stift.lineTo(schip.x - 14, schip.y + 12); stift.closePath(); stift.fill();
    stift.fillStyle = "#c7d2e8"; stift.font = "600 14px system-ui";
    stift.fillText("Score " + score + "  levens " + Math.max(0, levens), 12, 24);
  }

  function verplaats(clientX) {
    var r = doek.getBoundingClientRect();
    schip.x = Math.max(18, Math.min(B - 18, (clientX - r.left) * (B / r.width)));
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") schip.x = Math.max(18, schip.x - 24);
    else if (e.key === "ArrowRight") schip.x = Math.min(B - 18, schip.x + 24);
    else if (e.key === " ") schiet();
  });
  doek.addEventListener("mousemove", function (e) { verplaats(e.clientX); });
  doek.addEventListener("mousedown", schiet);
  doek.addEventListener("touchmove", function (e) { verplaats(e.touches[0].clientX); e.preventDefault(); }, { passive: false });
  doek.addEventListener("touchstart", function (e) { verplaats(e.touches[0].clientX); schiet(); }, { passive: true });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
