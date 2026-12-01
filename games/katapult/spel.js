// Katapult: span de katapult en raak het doel
// Katapult -- Slinger en raak.
// Soort: arcade. De score telt als: punten.
// Besturing: muis, vegen.
// Katapult hoort bij de Speelhal en werkt alleen binnen #vlak.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 600; doek.height = 380;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  var kat = { x: 70, y: 340 };
  var doel, schot, richting = null, slepen = false, munt, score, levend, raf;
  function nieuwDoel() { doel = { x: 340 + Math.random() * 220, y: 90 + Math.random() * 170, r: 26 }; }
  function nieuw() {
    score = 0; munt = 6; schot = null; slepen = false; richting = null; levend = true;
    nieuwDoel(); Speelhal.bezig(0);
    klad.textContent = "Sleep vanaf de katapult en laat los. " + munt + " schoten.";
    if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(lus);
  }
  function punt(e) { var r = doek.getBoundingClientRect(); return { x: (e.clientX - r.left) * 600 / r.width, y: (e.clientY - r.top) * 380 / r.height }; }
  doek.style.cursor = "crosshair";
  doek.addEventListener("mousedown", function (e) { if (munt > 0 && !schot) { slepen = true; richting = punt(e); } });
  doek.addEventListener("mousemove", function (e) { if (slepen) richting = punt(e); });
  doek.addEventListener("mouseup", function () {
    if (!slepen) return; slepen = false; if (!richting) return;
    var dx = kat.x - richting.x, dy = kat.y - richting.y, d = Math.sqrt(dx * dx + dy * dy) || 1;
    var kracht = Math.min(d, 230) * 0.062;
    schot = { x: kat.x, y: kat.y, vx: dx / d * kracht * 8.5, vy: dy / d * kracht * 8.5 };
    munt--;
  });
  function stap() {
    if (!schot) return;
    schot.vy += 0.55; schot.x += schot.vx; schot.y += schot.vy;
    var dx = schot.x - doel.x, dy = schot.y - doel.y;
    if (dx * dx + dy * dy < doel.r * doel.r) {
      score += 20; Speelhal.bezig(score); schot = null;
      if (munt <= 0) return einde();
      nieuwDoel(); klad.textContent = "Raak! Nog " + munt + " schoten."; return;
    }
    if (schot.x > 640 || schot.y > 400 || schot.x < -40) {
      schot = null; if (munt <= 0) return einde();
      klad.textContent = "Mis. Nog " + munt + " schoten.";
    }
  }
  function einde() { levend = false; Speelhal.klaar({ score: score, gewonnen: score > 0, detail: score + " punten" }); }
  function lus() { if (!levend) return; stap(); teken(); raf = requestAnimationFrame(lus); }
  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, 600, 380);
    stift.fillStyle = "#d7e3ff"; stift.fillRect(0, 350, 600, 30);
    stift.fillStyle = "#e03b3b"; stift.beginPath(); stift.arc(doel.x, doel.y, doel.r, 0, 6.284); stift.fill();
    stift.fillStyle = "#fff"; stift.beginPath(); stift.arc(doel.x, doel.y, doel.r * 0.5, 0, 6.284); stift.fill();
    stift.strokeStyle = "#0f9d58"; stift.lineWidth = 4; stift.beginPath(); stift.moveTo(kat.x, kat.y);
    stift.lineTo(richting ? richting.x : kat.x + 20, richting ? richting.y : kat.y - 20); stift.stroke();
    stift.fillStyle = "#7c3aed"; stift.beginPath(); stift.arc(kat.x, kat.y, 10, 0, 6.284); stift.fill();
    if (schot) { stift.fillStyle = "#1b1f2a"; stift.beginPath(); stift.arc(schot.x, schot.y, 7, 0, 6.284); stift.fill(); }
    stift.fillStyle = "#1b1f2a"; stift.font = "700 16px system-ui"; stift.fillText("Score " + score, 14, 26);
  }
  window.spelOpnieuw = nieuw; nieuw();
})();
