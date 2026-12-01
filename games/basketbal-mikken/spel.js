// Basketbal mikken: gooi de bal door de ring
// Basketbal mikken -- Mik vanaf steeds grotere afstand.
// Soort: arcade. De score telt als: punten.
// Besturing: muis, vegen.
// Basketbal mikken hoort bij de Speelhal en werkt alleen binnen #vlak.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 620; doek.height = 380;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  var kat = { x: 80, y: 330 }, ring, bal, richting = null, slepen = false, ballen, score, levend, raf;
  function nieuwRing() { ring = { x: 340 + Math.random() * 220, y: 100 + Math.random() * 90, r: 34 }; }
  function nieuw() {
    score = 0; ballen = 6; bal = null; slepen = false; richting = null; levend = true;
    nieuwRing(); Speelhal.bezig(0);
    klad.textContent = "Sleep vanaf de speler en laat los. " + ballen + " ballen.";
    if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(lus);
  }
  function punt(e) { var r = doek.getBoundingClientRect(); return { x: (e.clientX - r.left) * 620 / r.width, y: (e.clientY - r.top) * 380 / r.height }; }
  doek.style.cursor = "crosshair";
  doek.addEventListener("mousedown", function (e) { if (ballen > 0 && !bal) { slepen = true; richting = punt(e); } });
  doek.addEventListener("mousemove", function (e) { if (slepen) richting = punt(e); });
  doek.addEventListener("mouseup", function () {
    if (!slepen) return; slepen = false; if (!richting) return;
    var dx = kat.x - richting.x, dy = kat.y - richting.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
    var kracht = Math.min(d, 200) * 0.065;
    bal = { x: kat.x, y: kat.y, vx: dx / d * kracht * 8, vy: dy / d * kracht * 8 };
    ballen--;
  });
  function stap() {
    if (!bal) return;
    bal.vy += 0.5; bal.x += bal.vx; bal.y += bal.vy;
    var dx = bal.x - ring.x, dy = bal.y - ring.y;
    if (dx * dx + dy * dy < ring.r * ring.r) {
      score += 20; Speelhal.bezig(score); bal = null;
      if (ballen <= 0) return einde();
      nieuwRing(); klad.textContent = "Raak! Nog " + ballen + " ballen."; return;
    }
    if (bal.x > 640 || bal.y > 400 || bal.x < -30) {
      bal = null; if (ballen <= 0) return einde();
      klad.textContent = "Mis. Nog " + ballen + " ballen.";
    }
  }
  function einde() { levend = false; Speelhal.klaar({ score: score, gewonnen: score > 0, detail: score + " punten" }); }
  function lus() { if (!levend) return; stap(); teken(); raf = requestAnimationFrame(lus); }
  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, 620, 380);
    stift.fillStyle = "#e6b86a"; stift.fillRect(0, 352, 620, 28);
    stift.strokeStyle = "#e0632b"; stift.lineWidth = 6; stift.beginPath(); stift.arc(ring.x, ring.y, ring.r, 0, 6.284); stift.stroke();
    stift.strokeStyle = "#f2f2f2"; stift.lineWidth = 3; stift.beginPath(); stift.arc(ring.x, ring.y, ring.r - 6, 0, 6.284); stift.stroke();
    stift.fillStyle = "#2563eb"; stift.beginPath(); stift.arc(kat.x, kat.y, 10, 0, 6.284); stift.fill();
    if (slepen && richting) { stift.strokeStyle = "#0f9d58"; stift.lineWidth = 3; stift.beginPath(); stift.moveTo(kat.x, kat.y); stift.lineTo(richting.x, richting.y); stift.stroke(); }
    if (bal) { stift.fillStyle = "#7c3aed"; stift.beginPath(); stift.arc(bal.x, bal.y, 8, 0, 6.284); stift.fill(); }
    stift.fillStyle = "#1b1f2a"; stift.font = "700 16px system-ui"; stift.fillText("Score " + score + "   ballen " + ballen, 14, 26);
  }
  window.spelOpnieuw = nieuw; nieuw();
})();
