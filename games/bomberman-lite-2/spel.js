// Bomberman-lite
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var K = 36, KOL = 13, RIJ = 11;
  var doek = document.createElement("canvas"); doek.width = KOL * K; doek.height = RIJ * K; vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var grid, speler, vijanden, bommen, vlammen, score, niveau, gedaan, raf = 0, laatste = 0, acc = 0, vAcc = 0, bereik = 2;
  var S = 0, B = 1, L = 2; // S=solide, B=breekbaar, L=leeg

  function nieuw() {
    grid = [];
    for (var r = 0; r < RIJ; r++) {
      grid.push([]);
      for (var c = 0; c < KOL; c++) {
        if (r === 0 || c === 0 || r === RIJ - 1 || c === KOL - 1) grid[r].push(S);
        else if (r % 2 === 0 && c % 2 === 0) grid[r].push(S);
        else grid[r].push(Math.random() < 0.4 ? B : L);
      }
    }
    grid[1][1] = L; grid[1][2] = L; grid[2][1] = L;
    speler = { c: 1, r: 1 };
    vijanden = [];
    for (var i = 0; i < 3; i++) {
      var vc, vr;
      do { vc = 1 + Math.floor(Math.random() * (KOL - 2)); vr = 1 + Math.floor(Math.random() * (RIJ - 2)); } while (grid[vr][vc] !== L || (vr <= 2 && vc <= 2));
      vijanden.push({ c: vc, r: vr });
    }
    bommen = []; vlammen = []; bereik = 2;
    score = 0; niveau = 0; gedaan = false; acc = 0; vAcc = 0;
    Speelhal.bezig(0); laatste = 0;
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }

  function loop(ts) {
    if (!laatste) laatste = ts;
    var dt = Math.min(80, ts - laatste); laatste = ts;
    if (!gedaan) {
      acc += dt;
      if (acc >= 100) { acc = 0; tikBommen(); }
      vAcc += dt;
      if (vAcc >= 340) { vAcc = 0; stapVijanden(); }
    }
    teken();
    raf = requestAnimationFrame(loop);
  }

  function tikBommen() {
    bommen.forEach(function (b) { b.tijd--; if (b.tijd <= 0) ontplof(b); });
    bommen = bommen.filter(function (b) { return b.tijd > 0; });
    vlammen = vlammen.filter(function (v) { v.tijd--; return v.tijd > 0; });
  }

  function ontplof(b) {
    vlammen.push({ c: b.c, r: b.r, tijd: 6 });
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
      for (var i = 1; i <= b.bereik; i++) {
        var c = b.c + d[0] * i, r = b.r + d[1] * i;
        if (grid[r][c] === S) break;
        if (grid[r][c] === B) { grid[r][c] = L; score += 10; Speelhal.bezig(score); vlammen.push({ c: c, r: r, tijd: 6 }); break; }
        vlammen.push({ c: c, r: r, tijd: 6 });
      }
    });
    checkDood();
  }

  function checkDood() {
    vijanden = vijanden.filter(function (v) {
      if (vlammen.some(function (f) { return f.c === v.c && f.r === v.r; })) { score += 25; Speelhal.bezig(score); return false; }
      return true;
    });
    if (vlammen.some(function (f) { return f.c === speler.c && f.r === speler.r; })) { verlies(); }
    if (!vijanden.length) { niveau++; if (niveau >= 3) return einde(true); herstart(); }
  }

  function herstart() {
    // nieuw niveau: breekbare muurtjes terug
    for (var r = 1; r < RIJ - 1; r++) for (var c = 1; c < KOL - 1; c++)
      if (grid[r][c] === L && !(r % 2 === 0 && c % 2 === 0) && Math.random() < 0.3) grid[r][c] = B;
    grid[1][1] = L; grid[1][2] = L; grid[2][1] = L;
    speler = { c: 1, r: 1 }; bommen = []; vlammen = [];
    for (var i = 0; i < 3 + niveau; i++) {
      var vc, vr;
      do { vc = 1 + Math.floor(Math.random() * (KOL - 2)); vr = 1 + Math.floor(Math.random() * (RIJ - 2)); } while (grid[vr][vc] !== L || (vr <= 2 && vc <= 2));
      vijanden.push({ c: vc, r: vr });
    }
  }

  function stapVijanden() {
    vijanden.forEach(function (v) {
      var opties = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(function (d) { return grid[v.r + d[1]][v.c + d[0]] === L && !bommen.some(function (b) { return b.c === v.c + d[0] && b.r === v.r + d[1]; }); });
      if (opties.length) { var d = opties[Math.floor(Math.random() * opties.length)]; v.c += d[0]; v.r += d[1]; }
    });
    if (vijanden.some(function (v) { return v.c === speler.c && v.r === speler.r; })) verlies();
  }

  function verlies() { score = Math.max(0, score - 15); Speelhal.bezig(score); speler = { c: 1, r: 1 }; }

  function plaats() {
    if (gedaan) return;
    if (bommen.some(function (b) { return b.c === speler.c && b.r === speler.r; })) return;
    bommen.push({ c: speler.c, r: speler.r, tijd: 26, bereik: bereik });
  }

  function beweeg(dc, dr) {
    if (gedaan) return;
    var nc = speler.c + dc, nr = speler.r + dr;
    if (grid[nr][nc] === L && !bommen.some(function (b) { return b.c === nc && b.r === nr; })) { speler.c = nc; speler.r = nr; }
  }

  function einde(gewonnen) { gedaan = true; Speelhal.klaar({ score: score, gewonnen: gewonnen, detail: gewonnen ? "alle golven schoon" : "afgelopen" }); }

  function teken() {
    stift.fillStyle = "#0e1117"; stift.fillRect(0, 0, KOL * K, RIJ * K);
    for (var r = 0; r < RIJ; r++) for (var c = 0; c < KOL; c++) {
      if (grid[r][c] === S) { stift.fillStyle = "#475569"; stift.fillRect(c * K, r * K, K, K); }
      else if (grid[r][c] === B) { stift.fillStyle = "#b45309"; stift.fillRect(c * K, r * K, K, K); stift.fillStyle = "rgba(0,0,0,0.2)"; stift.fillRect(c * K + 3, r * K + 3, K - 6, K - 6); }
      else { stift.fillStyle = "#111827"; stift.fillRect(c * K, r * K, K, K); }
    }
    vlammen.forEach(function (f) { stift.fillStyle = "#f97316"; stift.fillRect(f.c * K + 4, f.r * K + 4, K - 8, K - 8); });
    bommen.forEach(function (b) { stift.fillStyle = "#111827"; stift.beginPath(); stift.arc(b.c * K + K / 2, b.r * K + K / 2, K * 0.32, 0, Math.PI * 2); stift.fill(); stift.fillStyle = "#f43f5e"; stift.beginPath(); stift.arc(b.c * K + K / 2, b.r * K + K / 2, K * 0.18, 0, Math.PI * 2); stift.fill(); });
    vijanden.forEach(function (v) { stift.fillStyle = "#a855f7"; stift.fillRect(v.c * K + 7, v.r * K + 7, K - 14, K - 14); });
    stift.fillStyle = "#38bdf8"; stift.fillRect(speler.c * K + 6, speler.r * K + 6, K - 12, K - 12);
    stift.fillStyle = "#94a3b8"; stift.font = "13px system-ui, sans-serif";
    stift.fillText("Score " + score + "  Vijanden " + vijanden.length, 8, 16);
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowleft" || k === "a") beweeg(-1, 0);
    else if (k === "arrowright" || k === "d") beweeg(1, 0);
    else if (k === "arrowup" || k === "w") beweeg(0, -1);
    else if (k === "arrowdown" || k === "s") beweeg(0, 1);
    else if (k === " ") { e.preventDefault(); plaats(); }
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
