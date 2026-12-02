// Sjoelbak: schuif de stenen met een goed getimede tik in de vakken.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 480; doek.height = 340;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var POORT = [{ x0: 30, x1: 118, v: 2 }, { x0: 140, x1: 228, v: 3 }, { x0: 250, x1: 338, v: 4 }, { x0: 360, x1: 448, v: 1 }];
  var steen, richting, score, over, klaar, raf, levend;

  function nieuw() {
    steen = 240; richting = 1; score = 0; over = 15; klaar = false; levend = true;
    klad.textContent = "Tik of druk op spatie om te schuiven. Raak een vak; je hebt 15 stenen.";
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  function einde() {
    levend = false; klaar = true;
    if (raf) cancelAnimationFrame(raf);
    klad.textContent = "Klaar! Je scoorde " + score + " punten.";
    Speelhal.klaar({ score: score, gewonnen: score >= 30, detail: score + " punten met 15 stenen" });
    teken();
  }
  function schuif() {
    if (!levend || klaar) return;
    var p = null, i;
    for (i = 0; i < POORT.length; i++) if (steen > POORT[i].x0 + 8 && steen < POORT[i].x1 - 8) p = POORT[i];
    if (p) { score += p.v; klad.textContent = "In het vak! +" + p.v + " punten."; }
    else { klad.textContent = "Mis! Geen punten."; }
    over--;
    Speelhal.bezig(score);
    if (over <= 0) return einde();
    teken();
  }
  function lus() {
    if (!levend) return;
    steen += richting * 3.4;
    if (steen < 20) { steen = 20; richting = 1; }
    if (steen > 460) { steen = 460; richting = -1; }
    teken();
    raf = requestAnimationFrame(lus);
  }
  function teken() {
    stift.fillStyle = "#f3efe0"; stift.fillRect(0, 0, 480, 340);
    POORT.forEach(function (p) {
      stift.fillStyle = "#7a5230"; stift.fillRect(p.x0, 40, p.x1 - p.x0, 120);
      stift.fillStyle = "#f7e9c8"; stift.fillRect(p.x0 + 6, 46, p.x1 - p.x0 - 12, 108);
      stift.fillStyle = "#3a2412"; stift.font = "700 40px system-ui";
      stift.fillText(String(p.v), (p.x0 + p.x1) / 2 - 12, 118);
    });
    stift.strokeStyle = "#1b1f2a"; stift.lineWidth = 4;
    stift.beginPath(); stift.moveTo(steen, 180); stift.lineTo(steen, 320); stift.stroke();
    stift.fillStyle = "#2563eb"; stift.beginPath(); stift.arc(steen, 300, 16, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#1b1f2a"; stift.font = "700 16px system-ui";
    stift.fillText("Score " + score + "   stenen over " + over, 14, 26);
  }
  doek.addEventListener("click", schuif);
  doek.addEventListener("touchstart", function (e) { e.preventDefault(); schuif(); }, { passive: false });
  document.addEventListener("keydown", function (e) { if (e.key === " ") schuif(); });
  window.spelOpnieuw = nieuw; nieuw();
})();