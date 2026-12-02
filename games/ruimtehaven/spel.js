// Ruimtehaven: beweeg het platform en vang elk neerkomend schip.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Beweeg het landingsplatform met de pijltjes of de muis.";
  vlak.appendChild(klad);

  var schepen, platform, score, gemist, klaar, tik, volgende;
  var LEVENS = 3;

  function nieuw() {
    schepen = []; platform = { x: B / 2, w: 110 };
    score = 0; gemist = 0; klaar = false; tik = 0; volgende = 22;
    Speelhal.bezig(0);
    lus();
  }

  function teken() {
    stift.fillStyle = "#0b1020"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#dbeafe";
    for (var i = 0; i < 40; i++) {
      stift.fillRect((i * 97) % B, (i * 53) % (H - 70), 2, 2);
    }
    // platform
    stift.fillStyle = "#38bdf8";
    stift.fillRect(platform.x - platform.w / 2, H - 34, platform.w, 12);
    stift.fillStyle = "#0ea5e9";
    stift.fillRect(platform.x - platform.w / 2, H - 22, 8, 22);
    stift.fillRect(platform.x + platform.w / 2 - 8, H - 22, 8, 22);
    // schepen
    schepen.forEach(function (s) {
      stift.fillStyle = "#f8fafc";
      stift.beginPath();
      stift.moveTo(s.x, s.y + 14); stift.lineTo(s.x - 11, s.y - 8); stift.lineTo(s.x + 11, s.y - 8);
      stift.closePath(); stift.fill();
      stift.fillStyle = "#f59e0b"; stift.fillRect(s.x - 3, s.y - 14, 6, 8);
    });
    stift.fillStyle = "#f8fafc"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Geland " + score + "   Gemist " + gemist + " van " + LEVENS, 16, 30);
  }

  function verplaats(e) {
    var r = doek.getBoundingClientRect();
    var cx = e.touches ? e.touches[0].clientX : e.clientX;
    platform.x = Math.max(platform.w / 2, Math.min(B - platform.w / 2, (cx - r.left) * (B / r.width)));
    teken();
  }

  function lus() {
    if (klaar) return;
    tik++;
    if (tik >= volgende) {
      tik = 0; volgende = 42 + Math.floor(Math.random() * 44);
      schepen.push({ x: 60 + Math.random() * (B - 120), y: -16, vy: 1.4 + Math.random() * 1.0 });
    }
    for (var i = schepen.length - 1; i >= 0; i--) {
      var s = schepen[i]; s.y += s.vy;
      if (s.y > H - 40) {
        if (Math.abs(s.x - platform.x) < platform.w / 2) score += 10;
        else gemist++;
        schepen.splice(i, 1);
        Speelhal.bezig(score);
        if (gemist >= LEVENS) {
          klaar = true;
          Speelhal.klaar({ score: score, gewonnen: score >= 100, detail: gemist + " schepen gemist" });
          return;
        }
      }
    }
    teken();
    requestAnimationFrame(lus);
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") { platform.x = Math.max(platform.w / 2, platform.x - 26); teken(); }
    if (e.key === "ArrowRight") { platform.x = Math.min(B - platform.w / 2, platform.x + 26); teken(); }
  });
  doek.addEventListener("mousemove", verplaats);
  doek.addEventListener("touchmove", function (e) { verplaats(e); e.preventDefault(); }, { passive: false });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
