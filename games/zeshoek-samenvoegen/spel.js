// Zeshoek samenvoegen: voeg gelijke zeshoeken samen tot grotere.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KOL = 5, RIJ = 5, Z = 46, B = KOL * Z + Z, H = RIJ * (Z * 0.86) + 40;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik een zeshoek aan en daarna een buur met hetzelfde getal om samen te voegen.";
  vlak.appendChild(klad);

  var bord, gekozen, score, klaar, raf = 0, laatste = 0;

  function nieuw() {
    bord = [];
    for (var r = 0; r < RIJ; r++) { bord.push([]); for (var c = 0; c < KOL; c++) bord[r].push(Math.random() < 0.6 ? 2 : 4); }
    gekozen = null; score = 2; klaar = false; laatste = 0;
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }
  function cx(r, c) { return Z / 2 + c * Z + (r % 2 ? Z / 2 : 0); }
  function cy(r) { return 20 + Z / 2 + r * Z * 0.86; }
  function buren(r, c) {
    var even = r % 2 === 0;
    var dr = [-1, -1, 0, 0, 1, 1];
    var dcE = [-1, 0, -1, 1, -1, 0], dcO = [0, 1, -1, 1, 0, 1];
    var dc = even ? dcE : dcO, uit = [];
    for (var i = 0; i < 6; i++) { var nr = r + dr[i], nc = c + dc[i]; if (nr >= 0 && nr < RIJ && nc >= 0 && nc < KOL) uit.push({ r: nr, c: nc }); }
    return uit;
  }
  function verdubbel(r, c) {
    if (!bord[r][c]) return;
    var b = buren(r, c).filter(function (q) { return bord[q.r][q.c] === bord[r][c]; });
    if (!b.length) return;
    var q = b[Math.floor(Math.random() * b.length)];
    bord[q.r][q.c] *= 2; bord[r][c] = 0; score = Math.max(score, bord[q.r][q.c]);
    Speelhal.bezig(score);
    if (bord[q.r][q.c] >= 64) { klaar = true; cancelAnimationFrame(raf); return Speelhal.klaar({ score: score, gewonnen: true, detail: "grootste zeshoek " + score }); }
  }
  function kanNog() {
    for (var r = 0; r < RIJ; r++) for (var c = 0; c < KOL; c++) { if (!bord[r][c]) return true; }
    for (var r2 = 0; r2 < RIJ; r2++) for (var c2 = 0; c2 < KOL; c2++) { var b = buren(r2, c2); for (var i = 0; i < b.length; i++) if (bord[b[i].r][b[i].c] === bord[r2][c2]) return true; }
    return false;
  }

  function loop(ts) { if (klaar) return; laatste = ts; teken(); raf = requestAnimationFrame(loop); }

  function teken() {
    stift.fillStyle = "#eef3fb"; stift.fillRect(0, 0, B, H);
    for (var r = 0; r < RIJ; r++) for (var c = 0; c < KOL; c++) {
      var v = bord[r][c], x = cx(r, c), y = cy(r);
      stift.beginPath();
      for (var i = 0; i < 6; i++) { var a = Math.PI / 6 + i * Math.PI / 3; var px = x + Math.cos(a) * (Z / 2 - 3), py = y + Math.sin(a) * (Z / 2 - 3); if (i === 0) stift.moveTo(px, py); else stift.lineTo(px, py); }
      stift.closePath();
      stift.fillStyle = v ? "hsl(" + (200 - Math.min(120, Math.log2(v) * 18)) + ", 60%, 60%)" : "#dbe2ee";
      stift.fill();
      if (gekozen && gekozen.r === r && gekozen.c === c) { stift.strokeStyle = "#111"; stift.lineWidth = 3; stift.stroke(); }
      if (v) { stift.fillStyle = "#fff"; stift.font = "bold 16px system-ui, sans-serif"; stift.textAlign = "center"; stift.fillText(v, x, y + 5); stift.textAlign = "left"; }
    }
  }

  doek.addEventListener("pointerdown", function (e) {
    if (klaar) return;
    var rect = doek.getBoundingClientRect();
    var x = (e.clientX - rect.left) * B / rect.width, y = (e.clientY - rect.top) * H / rect.height;
    for (var r = 0; r < RIJ; r++) for (var c = 0; c < KOL; c++) {
      if (Math.hypot(cx(r, c) - x, cy(r) - y) < Z / 2 - 4) {
        if (!gekozen) { if (bord[r][c]) gekozen = { r: r, c: c }; }
        else if (gekozen.r === r && gekozen.c === c) gekozen = null;
        else if (bord[r][c] === bord[gekozen.r][gekozen.c]) { verdubbel(gekozen.r, gekozen.c); gekozen = null; if (!klaar && !kanNog()) { klaar = true; cancelAnimationFrame(raf); Speelhal.klaar({ score: score, gewonnen: false, detail: "geen zetten meer" }); } }
        else gekozen = { r: r, c: c };
        teken(); return;
      }
    }
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
