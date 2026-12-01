// frogger-met-vlot: steek de weg en de rivier over.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KOL = 13, CEL = 34, RIJ = 10;
  var B = KOL * CEL, H = RIJ * CEL;
  var doek = document.createElement("canvas"), stift;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  stift = doek.getContext("2d");
  var fx, fy, auto, vlot, score, levens, gedaan, raf, laatste, toetsen = {};
  var WEG = [8, 7, 6], RIVIER = [4, 3, 2, 1];

  function bouwVerkeer() {
    auto = []; vlot = [];
    WEG.forEach(function (rij, i) {
      var n = 2 + (i % 2);
      for (var k = 0; k < n; k++) auto.push({ x: (k * (B / n) + i * 30) % B, rij: rij, w: 50, s: (i % 2 ? 2.2 : -2.6) * (1 + i * 0.1) });
    });
    RIVIER.forEach(function (rij, i) {
      var n = 2 + (i % 2);
      for (var k = 0; k < n; k++) vlot.push({ x: (k * (B / n)) % B, rij: rij, w: 90, s: (i % 2 ? 1.6 : -1.9) });
    });
  }

  function nieuw() {
    fx = Math.floor(KOL / 2); fy = RIJ - 1;
    score = 0; levens = 3; gedaan = false;
    bouwVerkeer(); Speelhal.bezig(0); laatste = 0;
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
    auto.forEach(function (a) { a.x += a.s * dt * 40; if (a.x > B) a.x = -a.w; if (a.x < -a.w) a.x = B; });
    vlot.forEach(function (v) { v.x += v.s * dt * 40; if (v.x > B) v.x = -v.w; if (v.x < -v.w) v.x = B; });
    var px = fx * CEL + CEL / 2;
    if (WEG.indexOf(fy) >= 0) {
      auto.forEach(function (a) { if (a.rij === fy && px > a.x && px < a.x + a.w) herstart(); });
    } else if (RIVIER.indexOf(fy) >= 0) {
      var opVlot = null;
      vlot.forEach(function (v) { if (v.rij === fy && fx * CEL + CEL / 2 > v.x && fx * CEL + CEL / 2 < v.x + v.w) opVlot = v; });
      if (opVlot) { fx += opVlot.s * dt * 40 / CEL; fx = Math.max(-0.5, Math.min(KOL - 0.5, fx)); }
      else if (fx * CEL + CEL / 2 < 0 || fx * CEL + CEL / 2 > B) herstart();
      else herstart();
    }
  }

  function herstart() {
    levens--;
    if (levens <= 0) return einde(false);
    fx = Math.floor(KOL / 2); fy = RIJ - 1; Speelhal.bezig(score);
  }

  function einde(gewonnen) {
    gedaan = true;
    Speelhal.klaar({ score: score, gewonnen: gewonnen, detail: score + " overtochten" });
  }

  function teken() {
    stift.fillStyle = "#0b0f1a"; stift.fillRect(0, 0, B, H);
    RIJ * 0; // rijen van boven naar beneden tekenen
    for (var r = 0; r < RIJ; r++) {
      var y = r * CEL;
      if (r === 0) stift.fillStyle = "#3b2a5a";
      else if (RIVIER.indexOf(r) >= 0) stift.fillStyle = "#1d4ed8";
      else if (WEG.indexOf(r) >= 0) stift.fillStyle = "#334155";
      else stift.fillStyle = "#14532d";
      stift.fillRect(0, y, B, CEL);
      if (WEG.indexOf(r) >= 0) { stift.fillStyle = "#64748b"; stift.fillRect(0, y + CEL / 2 - 2, B, 4); }
    }
    auto.forEach(function (a) { stift.fillStyle = "#e03b3b"; stift.fillRect(a.x, a.rij * CEL + 6, a.w, CEL - 12); });
    vlot.forEach(function (v) { stift.fillStyle = "#a16207"; stift.fillRect(v.x, v.rij * CEL + 5, v.w, CEL - 10); });
    stift.fillStyle = "#22c55e";
    stift.beginPath(); stift.arc(fx * CEL + CEL / 2, fy * CEL + CEL / 2, CEL * 0.32, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#94a3b8"; stift.font = "13px system-ui, sans-serif";
    stift.fillText("Levens " + levens + "  Score " + score, 8, H - 6);
  }

  function beweeg(dx, dy) {
    if (gedaan) return;
    var nx = Math.round(fx) + dx, ny = fy + dy;
    if (nx < 0 || nx >= KOL || ny < 0 || ny >= RIJ) return;
    fx = nx; fy = ny;
    if (ny === 0) { score += 10; Speelhal.bezig(score); if (score >= 30) return einde(true); fx = Math.floor(KOL / 2); fy = RIJ - 1; }
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowup" || k === "w") beweeg(0, -1);
    else if (k === "arrowdown" || k === "s") beweeg(0, 1);
    else if (k === "arrowleft" || k === "a") beweeg(-1, 0);
    else if (k === "arrowright" || k === "d") beweeg(1, 0);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
