// Tetris met twee spelers
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var K = 18, KOL = 10, RIJ = 18, GAT = 26;
  var doek = document.createElement("canvas");
  doek.width = 2 * KOL * K + GAT; doek.height = RIJ * K;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Speler 1: A/D schuiven, W draaien, S zakken. Speler 2: pijltjes.";
  vlak.appendChild(klad);
  var VORMEN = [
    { m: [[1, 1, 1, 1]], c: "#22d3ee" }, { m: [[1, 0, 0], [1, 1, 1]], c: "#2563eb" },
    { m: [[0, 0, 1], [1, 1, 1]], c: "#f59e0b" }, { m: [[1, 1], [1, 1]], c: "#facc15" },
    { m: [[0, 1, 1], [1, 1, 0]], c: "#10b981" }, { m: [[0, 1, 0], [1, 1, 1]], c: "#a855f7" },
    { m: [[1, 1, 0], [0, 1, 1]], c: "#ef4444" }
  ];
  var borden, gedaan, raf = 0, laatste = 0, acc = 0, valMs = 600;

  function leeg() { var b = []; for (var i = 0; i < RIJ * KOL; i++) b.push(0); return b; }
  function nieuwBord() { return { bord: leeg(), stuk: null, volgend: maakStuk(), rijen: 0, dood: false }; }

  function nieuw() {
    borden = [nieuwBord(), nieuwBord()];
    gedaan = false; acc = 0;
    Speelhal.bezig(0); laatste = 0;
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }
  function maakStuk() { var v = VORMEN[Math.floor(Math.random() * VORMEN.length)]; return { m: v.m.map(function (r) { return r.slice(); }), c: v.c, x: Math.floor((KOL - v.m[0].length) / 2), y: 0 }; }
  function draai(m) { var n = m.length, o = m[0].length, r = []; for (var y = 0; y < o; y++) { r.push([]); for (var x = 0; x < n; x++) r[y].push(m[n - 1 - x][y]); } return r; }
  function past(b, m, px, py) {
    for (var y = 0; y < m.length; y++) for (var x = 0; x < m[y].length; x++) {
      if (!m[y][x]) continue;
      var bx = px + x, by = py + y;
      if (bx < 0 || bx >= KOL || by >= RIJ) return false;
      if (by >= 0 && b.bord[by * KOL + bx]) return false;
    }
    return true;
  }

  function loop(ts) {
    if (!laatste) laatste = ts;
    var dt = Math.min(90, ts - laatste); laatste = ts; acc += dt;
    if (!gedaan && acc >= valMs) { acc = 0; borden.forEach(val); }
    teken();
    raf = requestAnimationFrame(loop);
  }
  function val(b) {
    if (b.dood) return;
    if (!b.stuk) { b.stuk = b.volgend; b.volgend = maakStuk(); }
    if (!past(b, b.stuk.m, b.stuk.x, b.stuk.y + 1)) vast(b); else b.stuk.y++;
  }
  function vast(b) {
    for (var yy = 0; yy < b.stuk.m.length; yy++) for (var xx = 0; xx < b.stuk.m[yy].length; xx++) {
      if (!b.stuk.m[yy][xx]) continue;
      var by = b.stuk.y + yy, bx = b.stuk.x + xx;
      if (by < 0) { b.dood = true; b.stuk = null; return beoordeel(); }
      b.bord[by * KOL + bx] = b.stuk.c;
    }
    for (var r = RIJ - 1; r >= 0; r--) {
      var vol = true;
      for (var x2 = 0; x2 < KOL; x2++) if (!b.bord[r * KOL + x2]) { vol = false; break; }
      if (vol) {
        for (var q = r; q > 0; q--) for (var x3 = 0; x3 < KOL; x3++) b.bord[q * KOL + x3] = b.bord[(q - 1) * KOL + x3];
        for (var x4 = 0; x4 < KOL; x4++) b.bord[x4] = 0;
        b.rijen++; r++;
      }
    }
    Speelhal.bezig(Math.max(borden[0].rijen, borden[1].rijen));
    b.stuk = null; acc = 0;
  }
  function beoordeel() {
    var d0 = borden[0].dood, d1 = borden[1].dood;
    if (!d0 && !d1) return;
    if (gedaan) return;
    gedaan = true;
    var winnaar = d0 && d1 ? 0 : (d0 ? 2 : 1);
    Speelhal.klaar({ score: winnaar === 1 ? 1 : 0, gewonnen: winnaar === 1,
      detail: winnaar === 0 ? "gelijkspel" : "speler " + winnaar + " wint (" + borden[0].rijen + " - " + borden[1].rijen + " rijen)" });
  }

  function teken() {
    stift.fillStyle = "#0e1117"; stift.fillRect(0, 0, doek.width, doek.height);
    borden.forEach(function (b, i) {
      var ox = i === 0 ? 0 : KOL * K + GAT;
      stift.strokeStyle = "#334155"; stift.strokeRect(ox + 0.5, 0.5, KOL * K - 1, RIJ * K - 1);
      for (var y = 0; y < RIJ; y++) for (var x = 0; x < KOL; x++) {
        var c = b.bord[y * KOL + x];
        if (c) { stift.fillStyle = c; stift.fillRect(ox + x * K + 1, y * K + 1, K - 2, K - 2); }
      }
      if (b.stuk) {
        stift.fillStyle = b.stuk.c;
        for (var sy = 0; sy < b.stuk.m.length; sy++) for (var sx = 0; sx < b.stuk.m[sy].length; sx++)
          if (b.stuk.m[sy][sx]) stift.fillRect(ox + (b.stuk.x + sx) * K + 1, (b.stuk.y + sy) * K + 1, K - 2, K - 2);
      }
      stift.fillStyle = "#94a3b8"; stift.font = "13px system-ui, sans-serif";
      stift.fillText("Speler " + (i + 1) + ": " + b.rijen + " rijen", ox + 4, RIJ * K - 6);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (gedaan) return;
    var k = e.key.toLowerCase(), b;
    if (k === "a" || k === "d" || k === "w" || k === "s") {
      b = borden[0];
      if (b.dood) return;
      if (!b.stuk) return;
      if (k === "a" && past(b, b.stuk.m, b.stuk.x - 1, b.stuk.y)) b.stuk.x--;
      else if (k === "d" && past(b, b.stuk.m, b.stuk.x + 1, b.stuk.y)) b.stuk.x++;
      else if (k === "w") { var dd = draai(b.stuk.m); if (past(b, dd, b.stuk.x, b.stuk.y)) b.stuk.m = dd; }
      else if (k === "s") { if (past(b, b.stuk.m, b.stuk.x, b.stuk.y + 1)) b.stuk.y++; else vast(b); }
    } else if (k.indexOf("arrow") === 0) {
      b = borden[1];
      if (b.dood || !b.stuk) return;
      if (k === "arrowleft" && past(b, b.stuk.m, b.stuk.x - 1, b.stuk.y)) b.stuk.x--;
      else if (k === "arrowright" && past(b, b.stuk.m, b.stuk.x + 1, b.stuk.y)) b.stuk.x++;
      else if (k === "arrowup") { var d2 = draai(b.stuk.m); if (past(b, d2, b.stuk.x, b.stuk.y)) b.stuk.m = d2; }
      else if (k === "arrowdown") { if (past(b, b.stuk.m, b.stuk.x, b.stuk.y + 1)) b.stuk.y++; else vast(b); }
    }
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
