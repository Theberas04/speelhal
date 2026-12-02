// Asteroïdenveld: schiet de rotsen kapot en ontwijk ze.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 640, H = 460;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Pijltjes of muis om te sturen, spatie om te schieten.";
  vlak.appendChild(klad);

  var schip, kogels, rotsen, score, levens, klaar, tik, volgende;
  function nieuw() {
    schip = { x: B / 2 };
    kogels = []; rotsen = []; score = 0; levens = 3; klaar = false; tik = 0; volgende = 40;
    Speelhal.bezig(0);
    lus();
  }
  function schiet() { if (!klaar && kogels.length < 6) kogels.push({ x: schip.x, y: H - 70 }); }

  function lus() {
    if (klaar) return;
    tik++;
    if (tik >= volgende) {
      tik = 0; volgende = 30 + Math.floor(Math.random() * 30);
      rotsen.push({ x: 30 + Math.random() * (B - 60), y: -20, r: 12 + Math.random() * 10, vy: 1.2 + Math.random() * 1.3, vx: (Math.random() - 0.5) * 1.4 });
    }
    kogels.forEach(function (k) { k.y -= 9; });
    kogels = kogels.filter(function (k) { return k.y > -10; });
    for (var i = rotsen.length - 1; i >= 0; i--) {
      var r = rotsen[i]; r.y += r.vy; r.x += r.vx;
      if (r.x < r.r || r.x > B - r.r) r.vx *= -1;
      // geraakt door kogel
      for (var j = kogels.length - 1; j >= 0; j--) {
        if (Math.hypot(kogels[j].x - r.x, kogels[j].y - r.y) < r.r + 4) {
          kogels.splice(j, 1); rotsen.splice(i, 1); score += 10; Speelhal.bezig(score); break;
        }
      }
      if (rotsen[i] !== r) continue;
      if (r.y - r.r > H - 60 && Math.abs(r.x - schip.x) < 22) {
        rotsen.splice(i, 1); levens--;
        if (levens <= 0) {
          klaar = true;
          Speelhal.klaar({ score: score, gewonnen: score >= 100, detail: score + " punten" });
          return;
        }
      } else if (r.y - r.r > H) rotsen.splice(i, 1);
    }
    teken();
    requestAnimationFrame(lus);
  }

  function teken() {
    stift.fillStyle = "#0b1020"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#334155";
    for (var i = 0; i < 30; i++) stift.fillRect((i * 131) % B, (i * 71) % H, 2, 2);
    rotsen.forEach(function (r) {
      stift.fillStyle = "#78716c";
      stift.beginPath();
      stift.arc(r.x, r.y, r.r, 0, Math.PI * 2); stift.fill();
      stift.fillStyle = "#57534e";
      stift.beginPath(); stift.arc(r.x - r.r * 0.3, r.y - r.r * 0.3, r.r * 0.3, 0, Math.PI * 2); stift.fill();
    });
    stift.fillStyle = "#facc15";
    kogels.forEach(function (k) { stift.fillRect(k.x - 2, k.y, 4, 12); });
    stift.fillStyle = "#38bdf8";
    stift.beginPath();
    stift.moveTo(schip.x, H - 70); stift.lineTo(schip.x - 16, H - 40); stift.lineTo(schip.x + 16, H - 40);
    stift.closePath(); stift.fill();
    stift.fillStyle = "#f8fafc"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Score " + score + "   Levens " + levens, 16, 30);
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") schip.x = Math.max(20, schip.x - 26);
    else if (e.key === "ArrowRight") schip.x = Math.min(B - 20, schip.x + 26);
    else if (e.key === " ") schiet();
    teken();
  });
  doek.addEventListener("mousemove", function (e) {
    var r = doek.getBoundingClientRect();
    schip.x = Math.max(20, Math.min(B - 20, (e.clientX - r.left) * (B / r.width)));
  });
  doek.addEventListener("click", schiet);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
