// Vissen naar de bodem: laat je haakje zakken en vang de vissen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 400, H = 520, WATER = 130;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Houd ingedrukt om te laten zakken, laat los om op te halen. Vang de vissen.";
  vlak.appendChild(klad);

  var haak, vissen, score, naarBeneden, klaar, raf = 0, laatste = 0, spawTijd;

  function nieuw() {
    haak = { y: WATER + 10 };
    vissen = []; score = 0; naarBeneden = false; klaar = false; laatste = 0; spawTijd = 0;
    for (var i = 0; i < 6; i++) nieuweVis();
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }
  function nieuweVis() {
    var dir = Math.random() < 0.5 ? 1 : -1;
    vissen.push({
      x: dir > 0 ? -20 : B + 20, y: WATER + 40 + Math.random() * (H - WATER - 80),
      r: 12 + Math.random() * 10, v: dir * (0.8 + Math.random() * 1), kleur: ["#f4a51c", "#e23b3b", "#3fa34d", "#2f9de0"][Math.floor(Math.random() * 4)]
    });
  }

  function loop(ts) {
    if (klaar) return;
    if (!laatste) laatste = ts;
    var dt = Math.min(40, ts - laatste) / 16.67; laatste = ts;
    stap(dt);
    if (klaar) return;
    teken();
    raf = requestAnimationFrame(loop);
  }

  function stap(dt) {
    if (naarBeneden) haak.y = Math.min(H - 30, haak.y + 4 * dt);
    else haak.y = Math.max(WATER + 10, haak.y - 5 * dt);
    vissen.forEach(function (v) {
      v.x += v.v * dt;
      if (Math.hypot(v.x - B / 2, v.y - haak.y) < v.r + 10 && naarBeneden) { score += 10; Speelhal.bezig(score); v.x = v.v > 0 ? -30 : B + 30; }
    });
    vissen = vissen.filter(function (v) { return v.x > -40 && v.x < B + 40; });
    spawTijd -= dt;
    if (vissen.length < 7 && spawTijd <= 0) { nieuweVis(); spawTijd = 40; }
  }

  function teken() {
    stift.fillStyle = "#bfe3ff"; stift.fillRect(0, 0, B, WATER);
    stift.fillStyle = "#1f6fb0"; stift.fillRect(0, WATER, B, H - WATER);
    stift.fillStyle = "#3fa34d"; stift.fillRect(0, WATER - 6, B, 6);
    stift.fillStyle = "#7a4a1b"; stift.fillRect(B / 2 - 46, WATER - 40, 92, 34);
    stift.strokeStyle = "#e8e8e8"; stift.lineWidth = 2; stift.beginPath(); stift.moveTo(B / 2, WATER - 6); stift.lineTo(B / 2, haak.y); stift.stroke();
    stift.strokeStyle = "#c9c9c9"; stift.lineWidth = 3; stift.beginPath(); stift.arc(B / 2, haak.y + 6, 7, Math.PI * 0.1, Math.PI * 0.9); stift.stroke();
    vissen.forEach(function (v) {
      stift.fillStyle = v.kleur;
      stift.beginPath(); stift.ellipse(v.x, v.y, v.r, v.r * 0.7, 0, 0, Math.PI * 2); stift.fill();
      stift.beginPath(); stift.moveTo(v.x + (v.v > 0 ? -v.r : v.r), v.y); stift.lineTo(v.x + (v.v > 0 ? -v.r - 8 : v.r + 8), v.y - 7);
      stift.lineTo(v.x + (v.v > 0 ? -v.r - 8 : v.r + 8), v.y + 7); stift.closePath(); stift.fill();
      stift.fillStyle = "#fff"; stift.beginPath(); stift.arc(v.x + (v.v > 0 ? v.r * 0.4 : -v.r * 0.4), v.y - 2, 3, 0, Math.PI * 2); stift.fill();
    });
    stift.fillStyle = "#fff"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Score " + score, 14, 30);
  }

  function omlaag() { if (!klaar) naarBeneden = true; }
  function omhoog() { naarBeneden = false; }
  document.addEventListener("keydown", function (e) { if (e.key === " ") omlaag(); });
  document.addEventListener("keyup", function (e) { if (e.key === " ") omhoog(); });
  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); omlaag(); });
  doek.addEventListener("pointerup", omhoog);
  doek.addEventListener("pointercancel", omhoog);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
