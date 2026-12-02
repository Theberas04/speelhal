// Boogschieten op afstand: kies de kracht en schiet de pijl in de roos.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 680, H = 420;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Klik of druk op spatie om de kracht vast te zetten.";
  vlak.appendChild(klad);

  var kracht, richting, pijl, score, beurten, klaar, doelX, laatste;
  var BEURTEN = 8;
  var G = 0.25, HOEK = Math.PI / 4, GROND = H - 60;

  function nieuw() {
    kracht = 0; richting = 1; pijl = null; score = 0; beurten = BEURTEN;
    klaar = false; laatste = "";
    doelX = 400 + Math.random() * 220;
    Speelhal.bezig(0);
    lus();
  }

  function schiet() {
    if (klaar || pijl) return;
    var v = 4 + kracht * 0.11;
    pijl = { x: 60, y: GROND, vx: v * Math.cos(HOEK), vy: -v * Math.sin(HOEK) };
  }

  function teken() {
    stift.fillStyle = "#dbeafe"; stift.fillRect(0, 0, B, GROND);
    stift.fillStyle = "#86b049"; stift.fillRect(0, GROND, B, H - GROND);
    // roos op de grond
    var ringen = [["#ffffff", 34], ["#111827", 24], ["#ffffff", 15], ["#dc2626", 7]];
    ringen.forEach(function (r) {
      stift.fillStyle = r[0];
      stift.beginPath(); stift.arc(doelX, GROND, r[1], Math.PI, 0); stift.fill();
      stift.fillRect(doelX - r[1], GROND, r[1] * 2, 6);
    });
    // boog
    stift.strokeStyle = "#7c4a1e"; stift.lineWidth = 4;
    stift.beginPath(); stift.arc(60, GROND - 20, 26, -1.1, 1.1); stift.stroke();
    // pijl
    if (pijl) {
      stift.strokeStyle = "#111827"; stift.lineWidth = 3;
      stift.beginPath(); stift.moveTo(pijl.x, pijl.y); stift.lineTo(pijl.x - pijl.vx * 2, pijl.y - pijl.vy * 2); stift.stroke();
    }
    // krachtbalk
    stift.fillStyle = "#e5e7eb"; stift.fillRect(20, 20, 200, 16);
    stift.fillStyle = "#f59e0b"; stift.fillRect(20, 20, kracht * 2, 16);
    stift.strokeStyle = "#6b7280"; stift.lineWidth = 1; stift.strokeRect(20, 20, 200, 16);
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Score " + score + "   Pijlen over: " + beurten, 20, 66);
    if (laatste) stift.fillText(laatste, 20, 90);
  }

  function lus() {
    if (klaar) return;
    if (pijl) {
      pijl.x += pijl.vx; pijl.y += pijl.vy; pijl.vy += G;
      if (pijl.y >= GROND && pijl.vy > 0) {
        var af = Math.abs(pijl.x - doelX);
        score += af < 15 ? 100 : af < 34 ? 60 : af < 64 ? 30 : af < 100 ? 10 : 0;
        laatste = af < 100 ? "raak: " + (af < 15 ? "roos" : af < 34 ? "goed" : "schampschot") : "mis";
        beurten--; pijl = null;
        Speelhal.bezig(score);
        if (beurten <= 0) {
          klaar = true;
          Speelhal.klaar({ score: score, zetten: BEURTEN, gewonnen: score >= 300, detail: score + " punten" });
          return;
        }
      }
    } else {
      kracht += richting * 2;
      if (kracht >= 100) { kracht = 100; richting = -1; }
      if (kracht <= 0) { kracht = 0; richting = 1; }
    }
    teken();
    requestAnimationFrame(lus);
  }

  doek.addEventListener("click", schiet);
  document.addEventListener("keydown", function (e) { if (e.key === " ") schiet(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
