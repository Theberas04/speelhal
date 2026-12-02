// Asteroiden ontwijken: vlieg tussen de rotsen door en overleef.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 400, H = 560;
  var doek = document.createElement("canvas"), stift;
  doek.width = B; doek.height = H;
  doek.style.cssText = "width:100%;max-width:400px;touch-action:none";
  vlak.appendChild(doek); stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad";
  klad.textContent = "Beweeg met de pijltjes of door te slepen. Raak geen rots.";
  vlak.appendChild(klad);
  var schip, rotsen, score, loop, klaar, tik, doelTik;

  function nieuw() {
    schip = { x: B / 2, y: H - 70, r: 12 };
    rotsen = []; score = 0; klaar = false; tik = 0; doelTik = 20;
    Speelhal.bezig(0);
    teken();
    clearInterval(loop);
    loop = setInterval(stap, 1000 / 60);
  }

  function stap() {
    if (klaar) return;
    tik++;
    if (tik % doelTik === 0) {
      var r = 10 + Math.random() * 22;
      rotsen.push({ x: 20 + Math.random() * (B - 40), y: -r, r: r, v: 1.6 + Math.random() * 1.2, draai: Math.random() * 6 });
      if (doelTik > 9) doelTik -= 0.6;
    }
    rotsen.forEach(function (o) { o.y += o.v; o.draai += 0.02; });
    rotsen = rotsen.filter(function (o) { return o.y < H + 40; });
    score = Math.floor(tik / 6);
    Speelhal.bezig(score);
    for (var i = 0; i < rotsen.length; i++) {
      var o = rotsen[i], dx = o.x - schip.x, dy = o.y - schip.y;
      if (Math.sqrt(dx * dx + dy * dy) < o.r + schip.r) return einde();
    }
    teken();
  }

  function einde() {
    klaar = true; clearInterval(loop);
    Speelhal.klaar({ score: score, gewonnen: false, detail: Math.round(tik / 60) + " seconden overleefd" });
  }

  function teken() {
    stift.fillStyle = "#0b1020"; stift.fillRect(0, 0, B, H);
    rotsen.forEach(function (o) {
      stift.save(); stift.translate(o.x, o.y); stift.rotate(o.draai);
      stift.fillStyle = "#8a93a6"; stift.beginPath();
      for (var i = 0; i < 7; i++) {
        var a = (i / 7) * Math.PI * 2, rr = o.r * (0.78 + 0.22 * ((i * 37) % 10) / 10);
        var px = Math.cos(a) * rr, py = Math.sin(a) * rr;
        if (i === 0) stift.moveTo(px, py); else stift.lineTo(px, py);
      }
      stift.closePath(); stift.fill(); stift.restore();
    });
    stift.fillStyle = "#5fe0b8"; stift.beginPath();
    stift.moveTo(schip.x, schip.y - 16); stift.lineTo(schip.x + 12, schip.y + 12);
    stift.lineTo(schip.x, schip.y + 6); stift.lineTo(schip.x - 12, schip.y + 12);
    stift.closePath(); stift.fill();
    stift.fillStyle = "#c7d2e8"; stift.font = "600 14px system-ui";
    stift.fillText("Score " + score, 12, 24);
  }

  function verplaats(clientX) {
    var r = doek.getBoundingClientRect();
    schip.x = Math.max(16, Math.min(B - 16, (clientX - r.left) * (B / r.width)));
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") schip.x = Math.max(16, schip.x - 22);
    else if (e.key === "ArrowRight") schip.x = Math.min(B - 16, schip.x + 22);
  });
  doek.addEventListener("mousemove", function (e) { verplaats(e.clientX); });
  doek.addEventListener("touchmove", function (e) { verplaats(e.touches[0].clientX); e.preventDefault(); }, { passive: false });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
