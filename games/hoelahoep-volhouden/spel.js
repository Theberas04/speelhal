// Hoelahoep volhouden: tik om de hoepel draaiende te houden.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 340; doek.height = 420; doek.style.cssText = "touch-action:none;max-width:100%";
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var snelheid, hoek, score, levend, raf, laatste;
  function nieuw() {
    snelheid = 1.2; hoek = 0; score = 0; levend = true; laatste = 0;
    Speelhal.bezig(0);
    klad.textContent = "Tik of druk op spatie om de hoepel draaiende te houden.";
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  function tik() { if (!levend) return; snelheid = Math.min(2.4, snelheid + 0.5); }
  function lus(t) {
    if (!levend) return;
    if (!laatste) laatste = t;
    var dt = Math.min(50, t - laatste); laatste = t;
    snelheid -= 0.0006 * dt;
    if (snelheid <= 0) { snelheid = 0; return einde(); }
    hoek += snelheid * dt / 300;
    score += Math.max(1, Math.round(snelheid * dt / 16));
    Speelhal.bezig(score);
    teken();
    raf = requestAnimationFrame(lus);
  }
  function einde() {
    levend = false;
    teken();
    Speelhal.klaar({ score: score, gewonnen: score >= 300, detail: score + " punten" });
  }
  function teken() {
    stift.fillStyle = "#fff7ed"; stift.fillRect(0, 0, 340, 420);
    stift.fillStyle = "#ffe8cc"; stift.fillRect(0, 360, 340, 60);
    var cx = 170, cy = 200, R = 90;
    // draaiende hoepel als ellips
    stift.save(); stift.translate(cx, cy); stift.rotate(Math.sin(hoek) * 0.5);
    stift.strokeStyle = "#e8590c"; stift.lineWidth = 9;
    stift.beginPath(); stift.ellipse(0, 0, R, 30, 0, 0, Math.PI * 2); stift.stroke();
    stift.beginPath(); stift.arc(R, 0, 7, 0, Math.PI * 2); stift.fillStyle = "#f59e0b"; stift.fill();
    stift.restore();
    // persoon
    stift.fillStyle = "#0f9d58";
    stift.beginPath(); stift.arc(cx, cy - 70, 16, 0, Math.PI * 2); stift.fill();
    stift.strokeStyle = "#0f9d58"; stift.lineWidth = 8;
    stift.beginPath(); stift.moveTo(cx, cy - 54); stift.lineTo(cx, cy + 20); stift.stroke();
    stift.fillStyle = "#1b1f2a"; stift.font = "700 16px system-ui"; stift.textAlign = "left";
    stift.fillText("Score " + score, 14, 26);
    stift.fillStyle = "#9a3412";
    stift.fillRect(14, 36, 120, 10);
    stift.fillStyle = "#e8590c";
    stift.fillRect(14, 36, Math.min(120, Math.max(0, snelheid / 2.4 * 120)), 10);
  }
  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); tik(); });
  document.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "ArrowUp") tik(); });
  window.spelOpnieuw = nieuw; nieuw();
})();