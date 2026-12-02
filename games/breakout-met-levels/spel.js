// Breakout met niveaus: Elk niveau een andere opstelling.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 480, H = 360, doek = document.createElement("canvas"), stift;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  stift = doek.getContext("2d");
  var PU = false;
  var LEVELS = [
    { rijen: 3, kleur: "#2563eb", snelheid: 3.0 },
    { rijen: 4, kleur: "#7c3aed", snelheid: 3.6 },
    { rijen: 5, kleur: "#0f9d58", snelheid: 4.2 }
  ];
  var niveau, paletX, paletBreed, bal, stenen, powerups, levens, score, gedaan, raf, laatste, toetsen = {};

  function nieuw() {
    niveau = 0; levens = 3; score = 0; gedaan = false;
    paletBreed = 80;
    zetLevel();
    herzet();
    Speelhal.bezig(0);
    laatste = 0;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);
  }

  function zetLevel() {
    var L = LEVELS[niveau];
    stenen = [];
    for (var r = 0; r < L.rijen; r++) for (var c = 0; c < 10; c++) {
      stenen.push({ x: 12 + c * 45, y: 40 + r * 20, levend: true, kleur: L.kleur });
    }
  }

  function herzet() {
    paletX = B / 2 - paletBreed / 2;
    var sp = LEVELS[niveau].snelheid;
    bal = { x: B / 2, y: H - 60, dx: sp * (Math.random() < 0.5 ? 1 : -1), dy: -sp };
    powerups = [];
  }

  function loop(ts) {
    if (!laatste) laatste = ts;
    var dt = Math.min(40, ts - laatste) / 16.67; laatste = ts;
    stap(dt); teken();
    if (!gedaan) raf = requestAnimationFrame(loop);
  }

  function stap(dt) {
    var s = 6 * dt;
    if (toetsen["arrowleft"] || toetsen["a"]) paletX -= s;
    if (toetsen["arrowright"] || toetsen["d"]) paletX += s;
    paletX = Math.max(0, Math.min(B - paletBreed, paletX));

    bal.x += bal.dx * dt; bal.y += bal.dy * dt;
    if (bal.x < 4 || bal.x > B - 4) bal.dx *= -1;
    if (bal.y < 4) bal.dy *= -1;

    if (bal.y > H - 24 && bal.y < H - 10 && bal.x > paletX && bal.x < paletX + paletBreed && bal.dy > 0) {
      bal.dy *= -1; bal.y = H - 24;
      bal.dx += ((bal.x - (paletX + paletBreed / 2)) / (paletBreed / 2)) * 1.5;
    }
    if (bal.y > H) { levens--; if (levens <= 0) return einde(false); herzet(); Speelhal.bezig(score); }

    stenen.forEach(function (b) {
      if (!b.levend) return;
      if (bal.x > b.x && bal.x < b.x + 41 && bal.y > b.y && bal.y < b.y + 16 && bal.dy < 0) {
        b.levend = false; bal.dy *= -1; score += 5;
        if (PU && Math.random() < 0.25) powerups.push({ x: b.x + 20, y: b.y, val: true });
      }
    });
    if (stenen.every(function (b) { return !b.levend; })) {
      niveau++;
      if (niveau >= LEVELS.length) return einde(true);
      zetLevel(); herzet(); Speelhal.bezig(score);
    }

    powerups.forEach(function (p) { p.y += 2.2 * dt; });
    powerups = powerups.filter(function (p) {
      if (p.y > H - 26 && p.x > paletX && p.x < paletX + paletBreed) {
        paletBreed = Math.min(140, paletBreed + 30); score += 15; return false;
      }
      return p.y <= H + 10;
    });
    if (puTeller()) paletBreed = Math.max(80, paletBreed - 0.05);
    Speelhal.bezig(score);
  }

  function puTeller() { return PU && powerups.length === 0 && paletBreed > 80; }

  function einde(gewonnen) {
    gedaan = true;
    Speelhal.klaar({ score: score, gewonnen: gewonnen, detail: gewonnen ? "niveaus uitgespeeld" : "niveau " + (niveau + 1) });
  }

  function teken() {
    stift.fillStyle = "#0e1117"; stift.fillRect(0, 0, B, H);
    stenen.forEach(function (b) { if (b.levend) { stift.fillStyle = b.kleur; stift.fillRect(b.x, b.y, 41, 16); } });
    powerups.forEach(function (p) { stift.fillStyle = "#f59e0b"; stift.fillRect(p.x - 6, p.y, 12, 12); });
    stift.fillStyle = "#e2e8f0"; stift.fillRect(paletX, H - 14, paletBreed, 8);
    stift.fillStyle = "#fff"; stift.beginPath(); stift.arc(bal.x, bal.y, 6, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#94a3b8"; stift.font = "14px system-ui, sans-serif";
    stift.fillText("Niveau " + (niveau + 1) + "  Levens " + levens + "  Score " + score, 12, H - 20);
  }

  document.addEventListener("keydown", function (e) { toetsen[e.key.toLowerCase()] = true; });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
