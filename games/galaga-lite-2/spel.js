// Galaga-lite
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 480, H = 360;
  var doek = document.createElement("canvas"); doek.width = B; doek.height = H; vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var speler, kogels, vijanden, vijandKogels, score, levens, gedaan, raf = 0, laatste = 0, acc = 0, valMs = 500, toetsen = {}, niveau, t = 0;

  function nieuw() {
    speler = { x: B / 2 - 16, y: H - 30, w: 32, h: 14 };
    kogels = []; vijandKogels = []; vijanden = [];
    var kols = 6, rijen = 3;
    for (var r = 0; r < rijen; r++) for (var c = 0; c < kols; c++)
      vijanden.push({ x: 100 + c * 52, y: 40 + r * 32, levend: true, duik: false, c: c, r: r });
    score = 0; levens = 3; gedaan = false; niveau = 0; acc = 0; t = 0;
    Speelhal.bezig(0); laatste = 0;
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }

  function loop(ts) {
    if (!laatste) laatste = ts;
    var dt = Math.min(50, ts - laatste) / 16.67; laatste = ts; t += dt;
    if (!gedaan) { stap(dt); }
    teken();
    raf = requestAnimationFrame(loop);
  }

  function stap(dt) {
    if (toetsen["arrowleft"] || toetsen["a"]) speler.x -= 3.2 * dt;
    if (toetsen["arrowright"] || toetsen["d"]) speler.x += 3.2 * dt;
    speler.x = Math.max(4, Math.min(B - speler.w - 4, speler.x));

    kogels.forEach(function (k) { k.y -= 7 * dt; });
    kogels = kogels.filter(function (k) { return k.y > -10; });
    kogels.forEach(function (k) {
      vijanden.forEach(function (v) {
        if (v.levend && k.x > v.x && k.x < v.x + 26 && k.y > v.y && k.y < v.y + 22) { v.levend = false; k.dood = true; score += 15; Speelhal.bezig(score); }
      });
    });
    kogels = kogels.filter(function (k) { return !k.dood; });

    var levend = vijanden.filter(function (v) { return v.levend; });
    if (!levend.length) { niveau++; zetForm(); return; }

    // duiken
    if (Math.random() < 0.012) {
      var kandidaten = levend.filter(function (v) { return !v.duik; });
      if (kandidaten.length) kandidaten[Math.floor(Math.random() * kandidaten.length)].duik = true;
    }
    vijanden.forEach(function (v) {
      if (!v.levend) return;
      if (v.duik) {
        v.y += 2.2 * dt;
        v.x += (speler.x - v.x) * 0.01 * dt;
        if (v.y > H + 20) { v.duik = false; v.x = 100 + v.c * 52; v.y = 20; }
      } else {
        v.x += Math.sin(t * 0.02 + levelOffset(v)) * 0.6 * dt;
      }
      if (Math.abs(v.y - speler.y) < 16 && v.x < speler.x + speler.w && v.x + 26 > speler.x) verlies();
    });

    vijandKogels.forEach(function (k) { k.y += 4 * dt; k.x += k.dx * dt; });
    vijandKogels = vijandKogels.filter(function (k) {
      if (k.y > H + 10) return false;
      if (k.y > speler.y && k.y < speler.y + speler.h && k.x > speler.x && k.x < speler.x + speler.w) { verlies(); return false; }
      return true;
    });
    if (Math.random() < 0.6) { var s = levend[Math.floor(Math.random() * levend.length)]; if (s) vijandKogels.push({ x: s.x + 13, y: s.y + 22, dx: (Math.random() - 0.5) * 1.2 }); }
  }

  function levelOffset(v) { return v.c * 0.7 + v.r; }

  function zetForm() {
    vijanden = [];
    for (var r = 0; r < 3; r++) for (var c = 0; c < 6; c++)
      vijanden.push({ x: 100 + c * 52, y: 40 + r * 32, levend: true, duik: false, c: c, r: r });
  }

  function verlies() {
    levens--; Speelhal.bezig(score);
    speler.x = B / 2 - 16;
    vijandKogels = [];
    if (levens <= 0) einde(false);
  }

  function schiet() { if (gedaan) return; kogels.push({ x: speler.x + speler.w / 2, y: speler.y - 6 }); }
  function einde(gewonnen) { gedaan = true; Speelhal.klaar({ score: score, gewonnen: gewonnen, detail: "golf " + (niveau + 1) }); }

  function teken() {
    stift.fillStyle = "#05070d"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#fff";
    for (var i = 0; i < 30; i++) stift.fillRect((i * 89) % B, (i * 61) % H, 2, 2);
    vijanden.forEach(function (v) {
      if (!v.levend) return;
      stift.fillStyle = v.duik ? "#f43f5e" : "#a855f7";
      stift.beginPath(); stift.moveTo(v.x + 13, v.y); stift.lineTo(v.x + 26, v.y + 22); stift.lineTo(v.x, v.y + 22); stift.closePath(); stift.fill();
    });
    stift.fillStyle = "#38bdf8"; stift.fillRect(speler.x, speler.y, speler.w, speler.h);
    stift.fillStyle = "#fbbf24"; kogels.forEach(function (k) { stift.fillRect(k.x - 2, k.y, 4, 12); });
    stift.fillStyle = "#f87171"; vijandKogels.forEach(function (k) { stift.fillRect(k.x - 2, k.y, 4, 10); });
    stift.fillStyle = "#94a3b8"; stift.font = "14px system-ui, sans-serif";
    stift.fillText("Score " + score + "  Levens " + levens, 10, H - 8);
  }

  document.addEventListener("keydown", function (e) { var k = e.key.toLowerCase(); toetsen[k] = true; if (k === " ") { e.preventDefault(); schiet(); } });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
