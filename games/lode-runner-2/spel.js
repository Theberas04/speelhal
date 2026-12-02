(function () {
  "use strict";
  // Lode Runner: graaf gaten in de stenen, vang achtervolgers en pak al het goud.
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Pijltjes/WASD lopen, spatie graaft het vakje links of rechts van je.";
  vlak.appendChild(klad);

  var K = 20, VAK = 22, KOL = Math.floor(B / VAK), RIJ = Math.floor(H / VAK);
  var rooster, px, py, vijanden, goud, klaar, raf, tik, gat;

  function nieuw() {
    rooster = [];
    for (var y = 0; y < RIJ; y++) {
      var regel = [];
      for (var x = 0; x < KOL; x++) regel.push((x === 0 || y === 0 || x === KOL - 1 || y === RIJ - 1) ? 1 : 0);
      rooster.push(regel);
    }
    // wat platforms
    for (var p = 3; p < KOL - 3; p += 1) { if (p % 4 !== 0) { rooster[5][p] = 1; rooster[10][p] = 1; } }
    goud = [];
    var gelegd = 0, vijandenAantal = 2;
    while (gelegd < 8) {
      var gx = 2 + Math.floor(Math.random() * (KOL - 4));
      var gy = 2 + Math.floor(Math.random() * (RIJ - 4));
      if (!rooster[gy][gx] && !(gx === 1 && gy === 1)) { goud.push([gx, gy]); gelegd++; }
    }
    // goud mag niet in steen: open steen bij goud is niet nodig, goud ligt op vrije plek
    px = 1; py = RIJ - 2; tik = 0; klaar = false; gat = [];
    vijanden = [];
    for (var v = 0; v < vijandenAantal; v++) vijanden.push({ x: KOL - 2 - v, y: 2 + v, gat: 0 });
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }

  var toetsen = {};
  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    toetsen[k] = true;
    if (k === " ") graaf();
    else if (k === "arrowup" || k === "w") stap(0, -1);
    else if (k === "arrowdown" || k === "s") stap(0, 1);
    else if (k === "arrowleft" || k === "a") stap(-1, 0);
    else if (k === "arrowright" || k === "d") stap(1, 0);
  });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });

  function vrij(x, y) { return y >= 0 && y < RIJ && x >= 0 && x < KOL && rooster[y][x] === 0; }
  function stap(dx, dy) {
    if (klaar) return;
    var nx = px + dx, ny = py + dy;
    if (vrij(nx, ny)) { px = nx; py = ny; }
    eet();
  }
  function graaf() {
    if (klaar) return;
    var t = toetsen["arrowleft"] || toetsen["a"] ? [px - 1, py] : toetsen["arrowright"] || toetsen["d"] ? [px + 1, py] : null;
    var doelX = t ? t[0] : px, doelY = t ? t[1] : py;
    if (doelY > 0 && doelY < RIJ - 1 && doelX > 0 && doelX < KOL - 1 && rooster[doelY][doelX] === 1) {
      rooster[doelY][doelX] = 0;
      gat.push({ x: doelX, y: doelY, t: 180 });
      tik++;
    }
  }
  function eet() {
    for (var i = 0; i < goud.length; i++) if (goud[i][0] === px && goud[i][1] === py) { goud.splice(i, 1); Speelhal.bezig((8 - goud.length) * 100); break; }
  }

  function dichtbij(g, dx, dy, v) {
    // simpele jacht: kies de richting die afstand verkleint als die vrij is
    if (Math.abs(g.x - v.x) > Math.abs(g.y - v.y)) {
      var s = g.x > v.x ? 1 : -1;
      if (vrij(v.x + s, v.y)) return [s, 0];
      var sy = g.y > v.y ? 1 : -1;
      if (vrij(v.x, v.y + sy)) return [0, sy];
    } else {
      var s2 = g.y > v.y ? 1 : -1;
      if (vrij(v.x, v.y + s2)) return [0, s2];
      var sx = g.x > v.x ? 1 : -1;
      if (vrij(v.x + sx, v.y)) return [sx, 0];
    }
    return [0, 0];
  }

  function lus() {
    if (klaar) return;
    tik++;
    for (var i = gat.length - 1; i >= 0; i--) { gat[i].t--; if (gat[i].t <= 0) { rooster[gat[i].y][gat[i].x] = 1; gat.splice(i, 1); } }
    for (var v = 0; v < vijanden.length; v++) {
      var vi = vijanden[v];
      if (vi.gat > 0) { vi.gat--; continue; }
      var y = Math.floor(Math.random() * 2) ? Math.floor(Math.random() * 2) : 0;
      if (y === 0) {
        var r = dichtbij({ x: px, y: py }, 0, 0, vi);
        vi.x += r[0]; vi.y += r[1];
      } else {
        vi.net = true;
      }
      for (var q = 0; q < gat.length; q++) {
        var gt = gat[q];
        if (gt.x === vi.x && gt.y === vi.y) { rooster[gt.y][gt.x] = 0; gat.splice(q, 1); vi.gat = 60; break; }
      }
      if (vi.gat > 0) continue;
      if (vi.x === px && vi.y === py) { klaar = true; Speelhal.klaar({ score: (8 - goud.length) * 100, zetten: tik, gewonnen: false, detail: "gepakt door een achtervolger" }); return; }
    }
    teken();
    if (goud.length === 0) { klaar = true; Speelhal.klaar({ score: 1000, zetten: tik, gewonnen: true, detail: "al het goud gepakt" }); return; }
    raf = requestAnimationFrame(lus);
  }

  function teken() {
    ctx.fillStyle = "#101726"; ctx.fillRect(0, 0, B, H);
    for (var y = 0; y < RIJ; y++) for (var x = 0; x < KOL; x++) {
      if (rooster[y][x] === 1) {
        var open = false;
        for (var q = 0; q < gat.length; q++) if (gat[q].x === x && gat[q].y === y) open = true;
        if (!open) { ctx.fillStyle = "#3b4a6b"; ctx.fillRect(x * VAK + 1, y * VAK + 1, VAK - 2, VAK - 2); }
      }
    }
    ctx.fillStyle = "#f6c453";
    for (var g = 0; g < goud.length; g++) { ctx.beginPath(); ctx.arc(goud[g][0] * VAK + VAK / 2, goud[g][1] * VAK + VAK / 2, 6, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = "#c0272d";
    for (var v = 0; v < vijanden.length; v++) { ctx.beginPath(); ctx.arc(vijanden[v].x * VAK + VAK / 2, vijanden[v].y * VAK + VAK / 2, 8, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = "#5eead4";
    ctx.beginPath(); ctx.arc(px * VAK + VAK / 2, py * VAK + VAK / 2, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#eaf4ff"; ctx.font = "bold 16px system-ui, sans-serif";
    ctx.fillText("Goud: " + (8 - goud.length) + " / 8", 16, 18);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();