// Breakout met onverwoestbare blokken
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 480, H = 360;
  var TWEEDE = false, ONVERWOESTBAAR = true, BAAS = false, POWERUPS = false;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var PET = { x: B / 2 - 45, breed: 90, hoog: 10, y: H - 18 };
  var ballen, stenen, powerups, kogels, baas, laser, niveau, levens, score, gedaan, raf = 0, laatste = 0, kleuren = ["#2563eb", "#7c3aed", "#0f9d58", "#f59e0b", "#ef4444"];
  var MAXLEVEL = 5;

  function nieuw() {
    niveau = 0; levens = 3; score = 0; gedaan = false; laser = 0;
    zetLevel();
    Speelhal.bezig(0);
    laatste = 0;
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }

  function zetLevel() {
    stenen = [];
    var rijen = 3 + niveau;
    for (var r = 0; r < rijen; r++) for (var c = 0; c < 10; c++) {
      stenen.push({ x: 18 + c * 45, y: 42 + r * 17, levend: true, hard: false, hp: 1, kleur: kleuren[r % kleuren.length] });
    }
    if (ONVERWOESTBAAR) {
      var telling = 2 + niveau;
      for (var i = 0; i < telling; i++) {
        var s = stenen[Math.floor(Math.random() * stenen.length)];
        s.hard = true; s.kleur = "#64748b";
      }
    }
    baas = null;
    if (BAAS && (niveau + 1) % 3 === 0) baas = { x: B / 2 - 40, y: 18, w: 80, h: 22, hp: 6 + niveau * 2, dx: 1.6 };
    herzet();
  }

  function herzet() {
    ballen = [];
    var aantal = TWEEDE ? 2 : 1;
    for (var i = 0; i < aantal; i++) {
      var sp = 3.4 + niveau * 0.3;
      ballen.push({ x: B / 2 + (i ? 14 : -14), y: H - 60, dx: sp * (i ? 1 : -1), dy: -sp, r: 6 });
    }
    powerups = []; kogels = [];
    PET.breed = 90; PET.x = B / 2 - PET.breed / 2;
  }

  function loop(ts) {
    if (!laatste) laatste = ts;
    var dt = Math.min(40, ts - laatste) / 16.67; laatste = ts;
    if (!gedaan) stap(dt);
    teken();
    raf = requestAnimationFrame(loop);
  }

  function stap(dt) {
    var s = 6 * dt;
    if (toetsen["arrowleft"] || toetsen["a"]) PET.x -= s;
    if (toetsen["arrowright"] || toetsen["d"]) PET.x += s;
    PET.x = Math.max(0, Math.min(B - PET.breed, PET.x));

    kogels.forEach(function (k) { k.y -= 7 * dt; });
    kogels = kogels.filter(function (k) {
      if (k.y < 0) return false;
      for (var i = 0; i < stenen.length; i++) { var b = stenen[i]; if (b.levend && !b.hard && k.x > b.x && k.x < b.x + 42 && k.y < b.y + 15 && k.y > b.y) { b.levend = false; score += 5; return false; } }
      if (baas && k.x > baas.x && k.x < baas.x + baas.w && k.y > baas.y && k.y < baas.y + baas.h) { baas.hp--; score += 5; if (baas.hp <= 0) { score += 100; baas = null; } return false; }
      return true;
    });

    ballen.forEach(function (bal) {
      bal.x += bal.dx * dt; bal.y += bal.dy * dt;
      if (bal.x < 4 || bal.x > B - 4) bal.dx *= -1;
      if (bal.y < 4) bal.dy *= -1;
      if (bal.y > H - 24 && bal.y < H - 8 && bal.x > PET.x && bal.x < PET.x + PET.breed && bal.dy > 0) {
        bal.dy *= -1; bal.y = H - 24;
        bal.dx += ((bal.x - (PET.x + PET.breed / 2)) / (PET.breed / 2)) * 1.4;
      }
      stenen.forEach(function (b) {
        if (!b.levend) return;
        if (bal.x > b.x && bal.x < b.x + 42 && bal.y > b.y && bal.y < b.y + 15 && bal.dy < 0) {
          bal.dy *= -1;
          if (!b.hard) { b.levend = false; score += 5; if (POWERUPS && Math.random() < 0.22) powerups.push({ x: b.x + 20, y: b.y, soort: ["breed", "splits", "laser"][Math.floor(Math.random() * 3)] }); }
        }
      });
      if (baas && bal.dy < 0 && bal.x > baas.x && bal.x < baas.x + baas.w && bal.y > baas.y && bal.y < baas.y + baas.h) { bal.dy *= -1; baas.hp--; if (baas.hp <= 0) { score += 100; baas = null; } }
    });
    if (baas) { baas.x += baas.dx * dt; if (baas.x < 10 || baas.x + baas.w > B - 10) baas.dx *= -1; }

    ballen = ballen.filter(function (b) { return b.y <= H + 10; });
    if (!ballen.length) {
      levens--; Speelhal.bezig(score);
      if (levens <= 0) return einde(false);
      herzet();
    }

    powerups.forEach(function (p) { p.y += 2.2 * dt; });
    powerups = powerups.filter(function (p) {
      if (p.y > H - 24 && p.y < H && p.x > PET.x && p.x < PET.x + PET.breed) {
        if (p.soort === "breed") PET.breed = Math.min(150, PET.breed + 34);
        else if (p.soort === "splits" && ballen.length < 6 && ballen[0]) { var b0 = ballen[0]; ballen.push({ x: b0.x, y: b0.y, dx: -b0.dx, dy: b0.dy, r: 6 }); }
        else if (p.soort === "laser") laser += 12;
        score += 10; return false;
      }
      return p.y <= H + 10;
    });

    var nog = stenen.some(function (b) { return b.levend && !b.hard; });
    if (!nog && !baas) {
      niveau++;
      if (niveau >= MAXLEVEL) return einde(true);
      zetLevel(); Speelhal.bezig(score);
    }
    Speelhal.bezig(score);
  }

  function einde(gewonnen) {
    gedaan = true;
    Speelhal.klaar({ score: score, gewonnen: gewonnen, detail: gewonnen ? "alle niveaus uitgespeeld" : "niveau " + (niveau + 1) });
  }

  function teken() {
    stift.fillStyle = "#0e1117"; stift.fillRect(0, 0, B, H);
    stenen.forEach(function (b) { if (b.levend) { stift.fillStyle = b.kleur; stift.fillRect(b.x, b.y, 42, 15); if (b.hard) { stift.fillStyle = "rgba(255,255,255,0.25)"; stift.fillRect(b.x + 4, b.y + 3, 34, 3); } } });
    if (baas) { stift.fillStyle = "#dc2626"; stift.fillRect(baas.x, baas.y, baas.w, baas.h); stift.fillStyle = "#111827"; stift.font = "bold 12px system-ui, sans-serif"; stift.fillText("BAAS " + baas.hp, baas.x + 8, baas.y + 15); }
    powerups.forEach(function (p) { stift.fillStyle = p.soort === "breed" ? "#22c55e" : p.soort === "splits" ? "#3b82f6" : "#f59e0b"; stift.fillRect(p.x - 7, p.y, 14, 10); });
    kogels.forEach(function (k) { stift.fillStyle = "#fbbf24"; stift.fillRect(k.x - 2, k.y, 4, 10); });
    stift.fillStyle = "#e2e8f0"; stift.fillRect(PET.x, PET.y, PET.breed, PET.hoog);
    ballen.forEach(function (b) { stift.fillStyle = "#fff"; stift.beginPath(); stift.arc(b.x, b.y, b.r, 0, Math.PI * 2); stift.fill(); });
    stift.fillStyle = "#94a3b8"; stift.font = "14px system-ui, sans-serif";
    stift.fillText("Niveau " + (niveau + 1) + "  Levens " + levens + "  Score " + score + (laser ? "  Laser " + laser : ""), 12, H - 4);
  }

  var toetsen = {};
  document.addEventListener("keydown", function (e) { toetsen[e.key.toLowerCase()] = true; if (e.key === " " && laser > 0) { kogels.push({ x: PET.x + 6, y: PET.y }); kogels.push({ x: PET.x + PET.breed - 6, y: PET.y }); laser--; } });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });

  function naarMuis(e) {
    var r = doek.getBoundingClientRect();
    var x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
    PET.x = Math.max(0, Math.min(B - PET.breed, x / r.width * B - PET.breed / 2));
  }
  doek.addEventListener("mousemove", naarMuis);
  doek.addEventListener("touchmove", function (e) { e.preventDefault(); naarMuis(e); }, { passive: false });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
