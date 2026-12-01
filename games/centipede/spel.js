// centipede: duizendpoot in een paddenstoelenveld.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KOL = 24, RIJ = 20, CEL = 20;
  var B = KOL * CEL, H = RIJ * CEL;
  var doek = document.createElement("canvas"), stift;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  stift = doek.getContext("2d");
  var paddenstoelen, poten, spelerX, kogels, score, levens, tik, gedaan, raf, laatste, toetsen = {};

  function nieuw() {
    paddenstoelen = [];
    for (var i = 0; i < 28; i++) {
      paddenstoelen.push({ x: Math.floor(Math.random() * KOL), y: 3 + Math.floor(Math.random() * (RIJ - 6)) });
    }
    poten = [];
    for (var s = 0; s < 8; s++) poten.push({ x: 10 - s, y: 0 });
    spelerX = Math.floor(KOL / 2);
    kogels = []; score = 0; levens = 3; tik = 0; gedaan = false;
    Speelhal.bezig(0); laatste = 0;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);
  }

  function isPad(x, y) { return paddenstoelen.some(function (p) { return p.x === x && p.y === y; }); }

  function loop(ts) {
    if (!laatste) laatste = ts;
    var dt = Math.min(40, ts - laatste) / 1000; laatste = ts;
    stap(dt); teken();
    if (!gedaan) raf = requestAnimationFrame(loop);
  }

  function stap(dt) {
    if (toetsen["arrowleft"] || toetsen["a"]) spelerX -= 9 * dt;
    if (toetsen["arrowright"] || toetsen["d"]) spelerX += 9 * dt;
    spelerX = Math.max(0, Math.min(KOL - 1, spelerX));

    tik += dt;
    if (tik > Math.max(0.05, 0.18 - score * 0.002)) {
      tik = 0;
      var kop = poten[0];
      var dx = 1;
      if (poten.length > 1) dx = Math.sign(kop.x - poten[1].x) || 1;
      var nx = kop.x + dx, ny = kop.y;
      if (nx < 0 || nx >= KOL || isPad(nx, ny)) { ny = kop.y + 1; nx = kop.x; }
      if (ny >= RIJ) { poten.forEach(function (p) { p.x = 12 - p.y; p.y = 0; }); }
      else {
        poten.unshift({ x: nx, y: ny });
        poten.pop();
      }
    }
    poten = poten.filter(function (p) { return true; });
    kogels.forEach(function (k) { k.y -= 22 * dt; });
    kogels = kogels.filter(function (k) {
      if (k.y < 0) return false;
      var cx = Math.floor(k.x / CEL), cy = Math.floor(k.y / CEL);
      var raak = false;
      poten.forEach(function (p) { if (p.x === cx && p.y === cy) raak = true; });
      if (raak) { paddenstoelen.push({ x: cx, y: cy }); score += 10; return false; }
      var pi = paddenstoelen.findIndex(function (p) { return p.x === cx && p.y === cy; });
      if (pi >= 0) { paddenstoelen.splice(pi, 1); score += 1; return false; }
      return true;
    });
    if (!poten.length) return einde(true);
    poten.forEach(function (p) { if (p.y >= RIJ - 1 && Math.abs(p.x - spelerX) < 1.5) { levens--; } });
    if (levens <= 0) return einde(false);
    Speelhal.bezig(score);
  }

  function einde(gewonnen) {
    gedaan = true;
    Speelhal.klaar({ score: score, gewonnen: gewonnen, detail: gewonnen ? "duizendpoot verslagen" : "poten over" });
  }

  function teken() {
    stift.fillStyle = "#0b0f1a"; stift.fillRect(0, 0, B, H);
    paddenstoelen.forEach(function (p) { stift.fillStyle = "#a855f7"; stift.beginPath(); stift.arc(p.x * CEL + CEL / 2, p.y * CEL + CEL / 2, CEL * 0.32, 0, Math.PI * 2); stift.fill(); });
    poten.forEach(function (p, i) { stift.fillStyle = i === 0 ? "#f59e0b" : "#34c37a"; stift.fillRect(p.x * CEL + 2, p.y * CEL + 2, CEL - 4, CEL - 4); });
    stift.fillStyle = "#2563eb"; stift.fillRect(Math.round(spelerX) * CEL + 2, (RIJ - 1) * CEL + 2, CEL - 4, CEL - 4);
    stift.fillStyle = "#fff"; kogels.forEach(function (k) { stift.fillRect(k.x - 2, k.y, 4, 8); });
    stift.fillStyle = "#94a3b8"; stift.font = "13px system-ui, sans-serif";
    stift.fillText("Score " + score + "  Levens " + levens, 8, H - 6);
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase(); toetsen[k] = true;
    if (k === " " && !gedaan) kogels.push({ x: Math.round(spelerX) * CEL + CEL / 2, y: (RIJ - 2) * CEL });
  });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
