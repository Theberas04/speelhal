// Ruimteschiprace: race tussen de asteroïdemuren door.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 560, H = 480;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Stuur met de pijltjes door de gaten tussen de rotsen.";
  vlak.appendChild(klad);

  var schipX, muren, score, klaar, tik, volgende;
  var SNELHEID = 2.6;

  function nieuw() {
    schipX = B / 2; muren = []; score = 0; klaar = false; tik = 0; volgende = 30;
    Speelhal.bezig(0);
    lus();
  }

  function teken() {
    stift.fillStyle = "#05070f"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#1e293b";
    for (var i = 0; i < 50; i++) stift.fillRect((i * 89) % B, (i * 61) % H, 2, 2);
    muren.forEach(function (m) {
      stift.fillStyle = "#64748b";
      stift.fillRect(0, m.y, m.gat, 22);
      stift.fillRect(m.gat + m.breedte, m.y, B - m.gat - m.breedte, 22);
    });
    // eigen schip
    stift.fillStyle = "#22d3ee";
    stift.beginPath();
    stift.moveTo(schipX, H - 90); stift.lineTo(schipX - 13, H - 62); stift.lineTo(schipX + 13, H - 62);
    stift.closePath(); stift.fill();
    stift.fillStyle = "#f8fafc"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Afstand " + Math.floor(score) + " m", 16, 30);
  }

  function lus() {
    if (klaar) return;
    tik++;
    if (tik >= volgende) {
      tik = 0; volgende = 26 + Math.floor(Math.random() * 22);
      var breedte = 90 + Math.random() * 70;
      var gat = 20 + Math.random() * (B - breedte - 40);
      muren.push({ y: -22, gat: gat, breedte: breedte, geteld: false });
    }
    for (var i = muren.length - 1; i >= 0; i--) {
      var m = muren[i]; m.y += SNELHEID;
      if (!m.geteld && m.y + 22 > H - 76 && m.y < H - 60) {
        m.geteld = true;
        var inGat = schipX > m.gat + 6 && schipX < m.gat + m.breedte - 6;
        if (!inGat) {
          klaar = true;
          Speelhal.klaar({ score: Math.floor(score), gewonnen: false, detail: "tegen een rotswand na " + Math.floor(score) + " m" });
          return;
        }
        score += 10; Speelhal.bezig(Math.floor(score));
      }
      if (m.y > H) muren.splice(i, 1);
    }
    teken();
    requestAnimationFrame(lus);
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") schipX = Math.max(16, schipX - 24);
    else if (e.key === "ArrowRight") schipX = Math.min(B - 16, schipX + 24);
  });
  doek.addEventListener("mousemove", function (e) {
    var r = doek.getBoundingClientRect();
    schipX = Math.max(16, Math.min(B - 16, (e.clientX - r.left) * (B / r.width)));
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
