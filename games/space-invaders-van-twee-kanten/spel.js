// Space Invaders van twee kanten
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 480, H = 360;
  var TWEE = true, SCHILD = false;
  var doek = document.createElement("canvas"); doek.width = B; doek.height = H; vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var speler, kogels, vijanden, vijandKogels, schilden, richting, score, levens, gedaan, raf = 0, laatste = 0, acc = 0, valMs = 560, niveau, toetsen = {};
  var BREEDTE = 8, HOOGTE = 3;

  function nieuw() {
    score = 0; levens = 3; gedaan = false; niveau = 0;
    speler = { x: B / 2 - 18, y: TWEE ? H * 0.56 : H - 34, w: 36, h: 14 };
    kogels = []; vijandKogels = []; schilden = maakSchilden();
    richting = 1; acc = 0;
    zetVijanden();
    Speelhal.bezig(0); laatste = 0;
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }

  function maakSchilden() {
    if (!SCHILD) return [];
    var blokken = [], defs = [B / 2 - 150, B / 2 - 25, B / 2 + 100];
    defs.forEach(function (ox) {
      for (var r = 0; r < 2; r++) for (var c = 0; c < 5; c++)
        blokken.push({ x: ox + c * 12, y: H - 74 + r * 10, levend: true });
    });
    return blokken;
  }

  function zetVijanden() {
    vijanden = [];
    for (var r = 0; r < HOOGTE; r++) for (var c = 0; c < BREEDTE; c++)
      vijanden.push({ x: 54 + c * 44, y: 30 + r * 30, levend: true, kant: 1 });
    if (TWEE) for (var r2 = 0; r2 < HOOGTE; r2++) for (var c2 = 0; c2 < BREEDTE; c2++)
      vijanden.push({ x: 54 + c2 * 44, y: H - 50 - r2 * 30, levend: true, kant: -1 });
    valMs = Math.max(240, 620 - niveau * 60);
  }

  function loop(ts) {
    if (!laatste) laatste = ts;
    var dt = Math.min(60, ts - laatste); laatste = ts; acc += dt;
    if (!gedaan && acc >= valMs) { acc = 0; stap(); }
    if (!gedaan) { stapSpeler(dt); }
    teken();
    raf = requestAnimationFrame(loop);
  }

  function stapSpeler(dt) {
    var s = 0.32 * dt;
    var y = speler.y;
    if (toetsen["arrowleft"] || toetsen["a"]) speler.x -= s;
    if (toetsen["arrowright"] || toetsen["d"]) speler.x += s;
    speler.x = Math.max(6, Math.min(B - speler.w - 6, speler.x));
    if (TWEE) {
      if (toetsen["w"] || toetsen["arrowup"]) speler.y -= s;
      if (toetsen["s"]) speler.y += s;
      speler.y = Math.max(H * 0.3, Math.min(H - 30, speler.y));
    }
    // spelerkogels
    kogels.forEach(function (k) { k.y += k.vy * dt; });
    kogels = kogels.filter(function (k) { return k.y > -10 && k.y < H + 10; });
    kogels.forEach(function (k) {
      vijanden.forEach(function (v) {
        if (v.levend && k.x > v.x && k.x < v.x + 28 && k.y > v.y && k.y < v.y + 18) { v.levend = false; k.dood = true; score += 10; Speelhal.bezig(score); }
      });
    });
    kogels = kogels.filter(function (k) { return !k.dood; });

    // vijandkogels
    vijandKogels.forEach(function (k) { k.y += k.vy * dt; });
    vijandKogels = vijandKogels.filter(function (k) {
      if (k.y < -10 || k.y > H + 10) return false;
      if (k.x > speler.x && k.x < speler.x + speler.w && k.y > speler.y && k.y < speler.y + speler.h) { return "raak"; }
      for (var i = 0; i < schilden.length; i++) { var s2 = schilden[i]; if (s2.levend && k.x > s2.x && k.x < s2.x + 12 && k.y > s2.y && k.y < s2.y + 10) { s2.levend = false; return false; } }
      return true;
    });
    var raak = vijandKogels.indexOf("raak") >= 0;
    vijandKogels = vijandKogels.filter(function (k) { return k !== "raak"; });
    if (raak) { levens--; Speelhal.bezig(score); if (levens <= 0) return einde(false); resetSpeler(); }
  }

  function resetSpeler() {
    speler.x = B / 2 - 18; speler.y = TWEE ? H * 0.56 : H - 34;
  }

  function stap() {
    var levend = vijanden.filter(function (v) { return v.levend; });
    if (!levend.length) { niveau++; zetVijanden(); return; }
    var dx = 6 * richting, rand = false;
    levend.forEach(function (v) { if (v.x + dx < 8 || v.x + dx + 28 > B - 8) rand = true; });
    if (rand) {
      richting *= -1;
      levend.forEach(function (v) { v.y += v.kant > 0 ? 8 : -8; });
    } else {
      levend.forEach(function (v) { v.x += dx; });
    }
    // vijanden naderen speler?
    levend.forEach(function (v) {
      if (v.y > speler.y - 6 && v.y < speler.y + 20) { /* geraakt */ }
    });
    if (levend.some(function (v) { return Math.abs(v.y - speler.y) < 16; })) { levens--; Speelhal.bezig(score); if (levens <= 0) return einde(false); resetSpeler(); }
    // vijand schiet
    if (Math.random() < 0.5) {
      var schutter = levend[Math.floor(Math.random() * levend.length)];
      vijandKogels.push({ x: schutter.x + 14, y: schutter.y + (schutter.kant > 0 ? 18 : 0), vy: schutter.kant > 0 ? 0.16 : -0.16 });
    }
  }

  function schiet() {
    if (gedaan) return;
    if (TWEE) {
      kogels.push({ x: speler.x + speler.w / 2, y: speler.y - 4, vy: -0.5 });
      kogels.push({ x: speler.x + speler.w / 2, y: speler.y + speler.h + 4, vy: 0.5 });
    } else {
      kogels.push({ x: speler.x + speler.w / 2, y: speler.y - 4, vy: -0.5 });
    }
  }

  function einde(gewonnen) {
    gedaan = true;
    Speelhal.klaar({ score: score, gewonnen: gewonnen, detail: "golf " + (niveau + 1) });
  }

  function teken() {
    stift.fillStyle = "#0e1117"; stift.fillRect(0, 0, B, H);
    schilden.forEach(function (s) { if (s.levend) { stift.fillStyle = "#22c55e"; stift.fillRect(s.x, s.y, 12, 10); } });
    vijanden.forEach(function (v) {
      if (!v.levend) return;
      stift.fillStyle = v.kant > 0 ? "#ef4444" : "#a855f7";
      stift.beginPath(); stift.arc(v.x + 14, v.y + 9, 9, 0, Math.PI * 2); stift.fill();
      stift.fillStyle = "#0e1117";
      stift.fillRect(v.x + 8, v.y + 5, 3, 3); stift.fillRect(v.x + 18, v.y + 5, 3, 3);
    });
    stift.fillStyle = "#38bdf8"; stift.fillRect(speler.x, speler.y, speler.w, speler.h);
    stift.fillStyle = "#fbbf24"; kogels.forEach(function (k) { stift.fillRect(k.x - 2, k.y, 4, 12); });
    stift.fillStyle = "#f87171"; vijandKogels.forEach(function (k) { stift.fillRect(k.x - 2, k.y, 4, 10); });
    stift.fillStyle = "#94a3b8"; stift.font = "14px system-ui, sans-serif";
    stift.fillText("Score " + score + "  Levens " + levens, 10, H - 8);
  }

  document.addEventListener("keydown", function (e) { var k = e.key.toLowerCase(); toetsen[k] = true; if (k === " " || k === "z") { e.preventDefault(); schiet(); } });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
