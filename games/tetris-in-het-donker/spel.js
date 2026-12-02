// Tetris in het donker
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var K = 20, KOL = 10, RIJ = 18;
  var GATEN = false, BOMMEN = false, DONKER = true, KLOK = false, SPRINT = false;
  var DOELRIJEN = 40;
  var doek = document.createElement("canvas");
  doek.width = KOL * K; doek.height = RIJ * K;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var VORMEN = [
    { m: [[1, 1, 1, 1]], c: "#22d3ee" },
    { m: [[1, 0, 0], [1, 1, 1]], c: "#2563eb" },
    { m: [[0, 0, 1], [1, 1, 1]], c: "#f59e0b" },
    { m: [[1, 1], [1, 1]], c: "#facc15" },
    { m: [[0, 1, 1], [1, 1, 0]], c: "#10b981" },
    { m: [[0, 1, 0], [1, 1, 1]], c: "#a855f7" },
    { m: [[1, 1, 0], [0, 1, 1]], c: "#ef4444" }
  ];
  var bord, stuk, volgend, score, rijen, gedaan, beginTijd, restTijd, raf = 0, laatste = 0, acc = 0, valMs = 520, laser = 0;

  function leeg() { var b = []; for (var i = 0; i < RIJ * KOL; i++) b.push(0); return b; }

  function nieuw() {
    bord = leeg();
    if (GATEN) {
      for (var r = RIJ - 3; r < RIJ; r++) {
        for (var x = 0; x < KOL; x++) if (Math.random() < 0.55) bord[r * KOL + x] = "#475569";
        bord[r * KOL + Math.floor(Math.random() * KOL)] = 0;
      }
    }
    score = 0; rijen = 0; gedaan = false; beginTijd = Date.now(); restTijd = KLOK ? 120000 : 0; acc = 0; valMs = 520;
    stuk = null; volgend = maakStuk();
    Speelhal.bezig(0);
    laatste = 0;
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }

  function maakStuk() {
    if (BOMMEN && Math.random() < 0.18) return { m: [[1]], c: "#94a3b8", bom: true, x: Math.floor(KOL / 2), y: 0 };
    var v = VORMEN[Math.floor(Math.random() * VORMEN.length)];
    return { m: v.m.map(function (r) { return r.slice(); }), c: v.c, x: Math.floor((KOL - v.m[0].length) / 2), y: 0 };
  }
  function draai(m) { var n = m.length, o = m[0].length, r = []; for (var y = 0; y < o; y++) { r.push([]); for (var x = 0; x < n; x++) r[y].push(m[n - 1 - x][y]); } return r; }
  function past(m, px, py) {
    for (var y = 0; y < m.length; y++) for (var x = 0; x < m[y].length; x++) {
      if (!m[y][x]) continue;
      var bx = px + x, by = py + y;
      if (bx < 0 || bx >= KOL || by >= RIJ) return false;
      if (by >= 0 && bord[by * KOL + bx]) return false;
    }
    return true;
  }

  function loop(ts) {
    if (!laatste) laatste = ts;
    var dt = Math.min(90, ts - laatste); laatste = ts; acc += dt;
    if (!gedaan) {
      if (KLOK) { restTijd -= dt; if (restTijd <= 0) { restTijd = 0; return tijdEinde(); } }
      if (acc >= valMs) { acc = 0; val(); }
    }
    teken();
    raf = requestAnimationFrame(loop);
  }

  function val() {
    if (!stuk) { stuk = volgend; volgend = maakStuk(); }
    if (!past(stuk.m, stuk.x, stuk.y + 1)) vast(); else stuk.y++;
  }

  function vast() {
    if (stuk.bom) {
      var cx = stuk.x, cy = stuk.y;
      for (var y = cy - 1; y <= cy + 1; y++) for (var x = cx - 1; x <= cx + 1; x++)
        if (x >= 0 && x < KOL && y >= 0 && y < RIJ) bord[y * KOL + x] = 0;
      score += 15;
    } else {
      for (var yy = 0; yy < stuk.m.length; yy++) for (var xx = 0; xx < stuk.m[yy].length; xx++) {
        if (!stuk.m[yy][xx]) continue;
        var by = stuk.y + yy, bx = stuk.x + xx;
        if (by < 0) { return einde(false); }
        bord[by * KOL + bx] = stuk.c;
      }
      var weg = 0;
      for (var r = RIJ - 1; r >= 0; r--) {
        var vol = true;
        for (var x2 = 0; x2 < KOL; x2++) if (!bord[r * KOL + x2]) { vol = false; break; }
        if (vol) {
          weg++;
          for (var q = r; q > 0; q--) for (var x3 = 0; x3 < KOL; x3++) bord[q * KOL + x3] = bord[(q - 1) * KOL + x3];
          for (var x4 = 0; x4 < KOL; x4++) bord[x4] = 0;
          r++;
        }
      }
      if (weg) { score += [0, 100, 300, 500, 800][Math.min(weg, 4)]; rijen += weg; }
    }
    Speelhal.bezig(score);
    stuk = null; acc = 0;
    if (SPRINT && rijen >= DOELRIJEN) return einde(true);
  }

  function tijdEinde() {
    gedaan = true;
    Speelhal.klaar({ score: rijen * 10, tijdMs: 120000, zetten: rijen, gewonnen: true, detail: rijen + " rijen in twee minuten" });
  }
  function einde(gewonnen) {
    if (gedaan) return;
    gedaan = true;
    if (SPRINT) { Speelhal.klaar({ score: rijen * 10, tijdMs: Date.now() - beginTijd, zetten: rijen, gewonnen: gewonnen, detail: rijen + " van 40 rijen" }); return; }
    Speelhal.klaar({ score: score, zetten: rijen, gewonnen: false, detail: "toren vol na " + rijen + " rijen" });
  }

  function teken() {
    stift.fillStyle = "#0e1117"; stift.fillRect(0, 0, KOL * K, RIJ * K);
    var zichtbaar = DONKER ? 6 : RIJ;
    var startrij = DONKER ? RIJ - zichtbaar : 0;
    for (var y = 0; y < RIJ; y++) {
      if (DONKER && y < startrij) continue;
      for (var x = 0; x < KOL; x++) {
        var c = bord[y * KOL + x];
        if (c) { stift.fillStyle = c; stift.fillRect(x * K + 1, y * K + 1, K - 2, K - 2); }
      }
    }
    if (stuk && (!DONKER || stuk.y >= startrij)) {
      stift.fillStyle = stuk.c;
      for (var sy = 0; sy < stuk.m.length; sy++) for (var sx = 0; sx < stuk.m[sy].length; sx++)
        if (stuk.m[sy][sx]) stift.fillRect((stuk.x + sx) * K + 1, (stuk.y + sy) * K + 1, K - 2, K - 2);
    }
    if (DONKER) { stift.fillStyle = "rgba(6,8,12,0.92)"; stift.fillRect(0, 0, KOL * K, startrij * K); stift.fillStyle = "#64748b"; stift.font = "13px system-ui, sans-serif"; stift.fillText("alleen de onderste rijen", 8, 20); }
    stift.fillStyle = "#94a3b8"; stift.font = "13px system-ui, sans-serif";
    stift.fillText(KLOK ? ("Rijen " + rijen + "  Tijd " + Math.ceil(restTijd / 1000) + "s") : "Rijen " + rijen + "  Score " + score, 8, RIJ * K - 8);
  }

  document.addEventListener("keydown", function (e) {
    if (gedaan || !stuk) return;
    var k = e.key.toLowerCase();
    if (k === "arrowleft" || k === "a") { if (past(stuk.m, stuk.x - 1, stuk.y)) stuk.x--; }
    else if (k === "arrowright" || k === "d") { if (past(stuk.m, stuk.x + 1, stuk.y)) stuk.x++; }
    else if (k === "arrowdown" || k === "s") { if (past(stuk.m, stuk.x, stuk.y + 1)) { stuk.y++; score += 1; } else vast(); }
    else if (k === "arrowup" || k === "w") { var d = draai(stuk.m); if (past(d, stuk.x, stuk.y)) stuk.m = d; }
    else if (k === " ") { while (past(stuk.m, stuk.x, stuk.y + 1)) stuk.y++; vast(); }
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
