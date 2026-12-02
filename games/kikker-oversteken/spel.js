// Kikker oversteken: steek de weg en de rivier over naar de overkant.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CEL = 40, KOL = 12, RIJ = 10;
  var B = CEL * KOL, H = CEL * RIJ;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Pijltjestoetsen of veeg om te springen. Ontwijk de auto's en blijf op de stammen.";
  vlak.appendChild(klad);

  var WEG = [5, 6, 7, 8], RIVIER = [1, 2, 3], VEILIG = [0, 4, 9];
  var auto, stam, kikker, levens, score, klaar, raf = 0, laatste = 0, richting;

  function nieuw() {
    auto = {}; stam = {};
    WEG.forEach(function (r, i) {
      auto[r] = [];
      var n = 2 + i % 2, richt = i % 2 ? -1 : 1;
      for (var j = 0; j < n; j++) auto[r].push({ x: (j * B / n + i * 30) % B, w: 58, s: (1.4 + i * 0.3) * richt });
    });
    RIVIER.forEach(function (r, i) {
      stam[r] = [];
      var n = 2 + i % 2, richt = i % 2 ? 1 : -1;
      for (var j = 0; j < n; j++) stam[r].push({ x: (j * B / n + i * 40) % B, w: 96, s: (0.9 + i * 0.4) * richt });
    });
    kikker = { x: 6 * CEL + CEL / 2, y: 9 * CEL + CEL / 2 };
    levens = 3; score = 0; klaar = false; laatste = 0; richting = null;
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }
  function rijVan(y) { return Math.floor(y / CEL); }

  function loop(ts) {
    if (klaar) return;
    if (!laatste) laatste = ts;
    var dt = Math.min(40, ts - laatste) / 16.67; laatste = ts;
    stap(dt);
    if (klaar) return;
    teken();
    raf = requestAnimationFrame(loop);
  }

  function stap(dt) {
    Object.keys(auto).forEach(function (r) {
      auto[r].forEach(function (a) { a.x += a.s * dt; if (a.x > B) a.x = -a.w; if (a.x < -a.w) a.x = B; });
    });
    Object.keys(stam).forEach(function (r) {
      stam[r].forEach(function (s) { s.x += s.s * dt; if (s.x > B) s.x = -s.w; if (s.x < -s.w) s.x = B; });
    });
    var rij = rijVan(kikker.y);
    if (WEG.indexOf(rij) >= 0) {
      var botst = auto[rij].some(function (a) { return kikker.x > a.x - 12 && kikker.x < a.x + a.w + 12; });
      if (botst) return geraakt();
    } else if (RIVIER.indexOf(rij) >= 0) {
      var op = stam[rij].filter(function (s) { return kikker.x > s.x && kikker.x < s.x + s.w; })[0];
      if (!op) return geraakt();
      kikker.x += op.s * dt;
      if (kikker.x < 8) kikker.x = 8;
      if (kikker.x > B - 8) kikker.x = B - 8;
    }
  }
  function geraakt() {
    levens--;
    if (levens < 0) { klaar = true; return Speelhal.klaar({ score: score, gewonnen: false, detail: "gegrepen" }); }
    kikker.x = 6 * CEL + CEL / 2; kikker.y = 9 * CEL + CEL / 2;
  }
  function spring(dx, dy) {
    if (klaar) return;
    var nx = kikker.x + dx * CEL, ny = kikker.y + dy * CEL;
    if (nx < CEL / 2 || nx > B - CEL / 2) return;
    if (ny < CEL / 2 || ny > H - CEL / 2) return;
    kikker.x = nx; kikker.y = ny;
    if (rijVan(kikker.y) === 0) { score += 10; Speelhal.bezig(score); kikker.x = 6 * CEL + CEL / 2; kikker.y = 9 * CEL + CEL / 2; }
  }

  function teken() {
    stift.fillStyle = "#7cc47f"; stift.fillRect(0, 0, B, CEL);
    stift.fillStyle = "#c9cfd8"; stift.fillRect(0, CEL, B, 3 * CEL);
    stift.fillStyle = "#6fae6f"; stift.fillRect(0, 4 * CEL, B, CEL);
    stift.fillStyle = "#4a4f57"; stift.fillRect(0, 5 * CEL, B, 4 * CEL);
    stift.fillStyle = "#6fae6f"; stift.fillRect(0, 9 * CEL, B, CEL);
    for (var x = 0; x < B; x += 40) { stift.fillStyle = "#f0f0f0"; stift.fillRect(x + 16, 9 * CEL + 36, 10, 4); }
    Object.keys(auto).forEach(function (r) {
      auto[r].forEach(function (a) { stift.fillStyle = "#e2b53b"; stift.fillRect(a.x, r * CEL + 8, a.w, CEL - 16); });
    });
    Object.keys(stam).forEach(function (r) {
      stam[r].forEach(function (s) { stift.fillStyle = "#8a5a2b"; stift.beginPath(); if (stift.roundRect) stift.roundRect(s.x, r * CEL + 8, s.w, CEL - 16, 8); else stift.rect(s.x, r * CEL + 8, s.w, CEL - 16); stift.fill(); });
    });
    stift.fillStyle = "#2f8f3a";
    stift.beginPath(); stift.ellipse(kikker.x, kikker.y, 15, 13, 0, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#fff";
    stift.beginPath(); stift.arc(kikker.x - 5, kikker.y - 5, 4, 0, Math.PI * 2); stift.fill();
    stift.beginPath(); stift.arc(kikker.x + 5, kikker.y - 5, 4, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#111";
    stift.beginPath(); stift.arc(kikker.x - 5, kikker.y - 5, 2, 0, Math.PI * 2); stift.fill();
    stift.beginPath(); stift.arc(kikker.x + 5, kikker.y - 5, 2, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#fff"; stift.font = "bold 16px system-ui, sans-serif";
    stift.fillText("Score " + score + "   Levens " + levens, 12, CEL - 12);
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowup" || k === "w") spring(0, -1);
    else if (k === "arrowdown" || k === "s") spring(0, 1);
    else if (k === "arrowleft" || k === "a") spring(-1, 0);
    else if (k === "arrowright" || k === "d") spring(1, 0);
  });
  var start = null;
  doek.addEventListener("pointerdown", function (e) { start = e.touches ? e.touches[0] : e; });
  doek.addEventListener("pointerup", function (e) {
    if (!start) return;
    var t = e.changedTouches ? e.changedTouches[0] : e;
    var dx = t.clientX - start.clientX, dy = t.clientY - start.clientY;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 14) { start = null; return; }
    if (Math.abs(dx) > Math.abs(dy)) spring(dx > 0 ? 1 : -1, 0); else spring(0, dy > 0 ? 1 : -1);
    start = null;
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
