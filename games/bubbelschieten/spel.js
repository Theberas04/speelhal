// Bubbelschieten: schiet bubbels en knal drie of meer dezelfde weg.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var R = 18, KOL = 9, RIJ = 9;
  var B = 2 * R * KOL + R, H = 470;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Beweeg om te mikken, klik of tik om te schieten. Drie dezelfde kleuren naast elkaar knallen weg.";
  vlak.appendChild(klad);

  var KLEUREN = ["#e23b3b", "#2f6ed4", "#4caf50", "#f4a51c", "#8e44ad"];
  var grid, schutter, kogel, hoek, score, klaar, raf = 0, laatste = 0;

  function celX(r, c) { return R + c * 2 * R + (r % 2 ? R : 0); }
  function celY(r) { return R + r * 2 * R * 0.88; }

  function nieuw() {
    grid = [];
    for (var r = 0; r < RIJ; r++) {
      grid.push([]);
      for (var c = 0; c < KOL; c++) grid[r].push(r < 4 ? Math.floor(Math.random() * KLEUREN.length) : -1);
    }
    schutter = { x: B / 2, y: H - 26 };
    kogel = null; hoek = -Math.PI / 2; score = 0; klaar = false; laatste = 0;
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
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

  function kleurOnder() {
    var telling = KLEUREN.map(function () { return 0; });
    for (var r = 0; r < RIJ; r++) for (var c = 0; c < KOL; c++) if (grid[r][c] >= 0) telling[grid[r][c]]++;
    var beste = 0; for (var i = 1; i < telling.length; i++) if (telling[i] > telling[beste]) beste = i;
    return beste;
  }

  function stap(dt) {
    if (!kogel) return;
    var stappen = 6;
    for (var s = 0; s < stappen && kogel; s++) {
      kogel.x += kogel.vx; kogel.y += kogel.vy;
      if (kogel.x < R) { kogel.x = R; kogel.vx *= -1; }
      if (kogel.x > B - R) { kogel.x = B - R; kogel.vx *= -1; }
      if (kogel.y < R) { plaats(); return; }
      for (var r = 0; r < RIJ; r++) for (var c = 0; c < KOL; c++) {
        if (grid[r][c] < 0) continue;
        var dx = kogel.x - celX(r, c), dy = kogel.y - celY(r);
        if (dx * dx + dy * dy < (2 * R - 3) * (2 * R - 3)) { plaats(); return; }
      }
    }
  }

  function dichtstbij(x, y) {
    var beste = null, bd = 1e9;
    for (var r = 0; r < RIJ; r++) for (var c = 0; c < KOL; c++) {
      if (grid[r][c] >= 0) continue;
      var dx = x - celX(r, c), dy = y - celY(r);
      var d = dx * dx + dy * dy;
      if (d < bd) { bd = d; beste = { r: r, c: c }; }
    }
    return beste;
  }

  function plaats() {
    var doel = dichtstbij(kogel.x, kogel.y);
    var kleur = kogel.kleur;
    kogel = null;
    if (!doel) { return einde(); }
    grid[doel.r][doel.c] = kleur;
    var groep = zelfdeGroep(doel.r, doel.c);
    if (groep.length >= 3) {
      groep.forEach(function (p) { grid[p.r][p.c] = -1; });
      score += groep.length * 10; Speelhal.bezig(score);
    }
    for (var c = 0; c < KOL; c++) if (grid[RIJ - 1][c] >= 0) return einde();
    if (!burenVrij()) einde();
  }

  function buren(r, c) {
    var uit = [];
    var even = r % 2 === 0;
    var dr = [-1, -1, 1, 1, 0, 0];
    var dcEven = [-1, 0, -1, 0, -1, 1];
    var dcOngelijk = [0, 1, 0, 1, -1, 1];
    var dc = even ? dcEven : dcOngelijk;
    for (var i = 0; i < 6; i++) {
      var nr = r + dr[i], nc = c + dc[i];
      if (nr >= 0 && nr < RIJ && nc >= 0 && nc < KOL) uit.push({ r: nr, c: nc });
    }
    return uit;
  }
  function zelfdeGroep(r, c) {
    var kleur = grid[r][c], gezien = {}, stapel = [{ r: r, c: c }], uit = [];
    gezien[r + "," + c] = true;
    var budget = 0;
    while (stapel.length && budget++ < 1000) {
      var p = stapel.pop(); uit.push(p);
      buren(p.r, p.c).forEach(function (q) {
        if (!gezien[q.r + "," + q.c] && grid[q.r][q.c] === kleur) { gezien[q.r + "," + q.c] = true; stapel.push(q); }
      });
    }
    return uit;
  }
  function burenVrij() { return true; }
  function einde() {
    klaar = true; cancelAnimationFrame(raf);
    Speelhal.klaar({ score: score, gewonnen: false, detail: "bubbels geknald" });
  }

  function teken() {
    stift.fillStyle = "#eef4ff"; stift.fillRect(0, 0, B, H);
    for (var r = 0; r < RIJ; r++) for (var c = 0; c < KOL; c++) {
      if (grid[r][c] < 0) continue;
      stift.fillStyle = KLEUREN[grid[r][c]];
      stift.beginPath(); stift.arc(celX(r, c), celY(r), R - 1, 0, Math.PI * 2); stift.fill();
      stift.fillStyle = "rgba(255,255,255,0.45)";
      stift.beginPath(); stift.arc(celX(r, c) - 5, celY(r) - 5, 5, 0, Math.PI * 2); stift.fill();
    }
    if (kogel) { stift.fillStyle = KLEUREN[kogel.kleur]; stift.beginPath(); stift.arc(kogel.x, kogel.y, R - 1, 0, Math.PI * 2); stift.fill(); }
    stift.strokeStyle = "rgba(60,80,120,0.5)"; stift.setLineDash([6, 6]); stift.beginPath();
    stift.moveTo(schutter.x, schutter.y); stift.lineTo(schutter.x + Math.cos(hoek) * 120, schutter.y + Math.sin(hoek) * 120); stift.stroke(); stift.setLineDash([]);
    stift.fillStyle = KLEUREN[kleurOnder()]; stift.beginPath(); stift.arc(schutter.x, schutter.y, R - 1, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#33414f"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Score " + score, 12, H - 50);
  }

  function punt(e) {
    var rr = doek.getBoundingClientRect();
    var p = e.touches ? e.touches[0] : e;
    return { x: (p.clientX - rr.left) * B / rr.width, y: (p.clientY - rr.top) * H / rr.height };
  }
  doek.addEventListener("pointermove", function (e) {
    var q = punt(e);
    var a = Math.atan2(q.y - schutter.y, q.x - schutter.x);
    hoek = Math.max(-Math.PI + 0.25, Math.min(-0.25, a));
  });
  doek.addEventListener("pointerdown", function (e) {
    if (klaar || kogel) return;
    kogel = { x: schutter.x, y: schutter.y, vx: Math.cos(hoek) * 7, vy: Math.sin(hoek) * 7, kleur: kleurOnder() };
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
