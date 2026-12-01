// space-invaders-met-snelle-golven: elke golf een tandje sneller.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 480, H = 360, doek = document.createElement("canvas"), stift;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  stift = doek.getContext("2d");
  var golf, vijanden, spelerX, kogel, vijandkogels, richting, snelheid, score, levens, gedaan, raf, laatste, toetsen = {};

  function zetGolf(n) {
    golf = n; vijanden = [];
    for (var r = 0; r < 4; r++) for (var c = 0; c < 7; c++) vijanden.push({ x: 54 + c * 52, y: 34 + r * 30, levend: true });
    snelheid = 36 + golf * 14; richting = 1;
    kogel = null; vijandkogels = [];
  }

  function nieuw() {
    score = 0; levens = 3; gedaan = false; spelerX = B / 2;
    zetGolf(1); Speelhal.bezig(0); laatste = 0;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);
  }

  function loop(ts) {
    if (!laatste) laatste = ts;
    var dt = Math.min(40, ts - laatste) / 1000; laatste = ts;
    stap(dt); teken();
    if (!gedaan) raf = requestAnimationFrame(loop);
  }

  function stap(dt) {
    if (toetsen["arrowleft"] || toetsen["a"]) spelerX -= 240 * dt;
    if (toetsen["arrowright"] || toetsen["d"]) spelerX += 240 * dt;
    spelerX = Math.max(20, Math.min(B - 20, spelerX));

    var levend = vijanden.filter(function (v) { return v.levend; });
    if (!levend.length) { zetGolf(golf + 1); Speelhal.bezig(score); return; }
    var dx = richting * (snelheid + (28 - levend.length) * 3) * dt;
    var om = false;
    levend.forEach(function (v) { v.x += dx; if (v.x < 10 || v.x > B - 34) om = true; });
    if (om) { richting *= -1; levend.forEach(function (v) { v.y += 14; if (v.y > H - 44) gedaan = true; }); }
    if (gedaan) return einde(false);

    if (kogel) { kogel.y -= 420 * dt; if (kogel.y < -8) kogel = null; }
    if (kogel) {
      levend.forEach(function (v) {
        if (kogel && kogel.x > v.x && kogel.x < v.x + 26 && kogel.y < v.y + 20 && kogel.y > v.y) { v.levend = false; kogel = null; score += 10; Speelhal.bezig(score); }
      });
    }
    if (Math.random() < 0.5 * golf * dt) {
      var s = levend[Math.floor(Math.random() * levend.length)];
      vijandkogels.push({ x: s.x + 12, y: s.y + 18 });
    }
    vijandkogels.forEach(function (k) { k.y += 170 * dt; });
    vijandkogels = vijandkogels.filter(function (k) {
      if (k.y > H - 26 && Math.abs(k.x - spelerX) < 18) { levens--; return false; }
      return k.y < H + 8;
    });
    if (levens <= 0) return einde(false);
  }

  function einde(gewonnen) {
    gedaan = true;
    Speelhal.klaar({ score: score, gewonnen: gewonnen, detail: "golf " + golf });
  }

  function teken() {
    stift.fillStyle = "#0b0f1a"; stift.fillRect(0, 0, B, H);
    vijanden.forEach(function (v) {
      if (!v.levend) return;
      stift.fillStyle = "#34c37a"; stift.fillRect(v.x, v.y, 26, 16);
      stift.fillStyle = "#0b0f1a"; stift.fillRect(v.x + 6, v.y + 5, 4, 4); stift.fillRect(v.x + 16, v.y + 5, 4, 4);
    });
    stift.fillStyle = "#2563eb"; stift.fillRect(spelerX - 16, H - 24, 32, 14);
    stift.fillRect(spelerX - 3, H - 32, 6, 8);
    vijandkogels.forEach(function (k) { stift.fillStyle = "#e03b3b"; stift.fillRect(k.x - 2, k.y, 4, 10); });
    if (kogel) { stift.fillStyle = "#fff"; stift.fillRect(kogel.x - 2, kogel.y, 4, 12); }
    stift.fillStyle = "#94a3b8"; stift.font = "14px system-ui, sans-serif";
    stift.fillText("Golf " + golf + "  Levens " + levens + "  Score " + score, 12, 20);
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase(); toetsen[k] = true;
    if (k === " " && !kogel && !gedaan) kogel = { x: spelerX, y: H - 34 };
  });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
