// Zandtetris: laat het zand zakken en vul de rij.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KOL = 10, RIJ = 16, T = 24;
  var B = KOL * T, H = RIJ * T;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Verplaats de zandstrooier met de pijltjes of door te tikken. Volle rijen verdwijnen.";
  vlak.appendChild(klad);

  var grid, strooier, score, klaar, raf = 0, laatste = 0, teller, toetsen, verval;

  function nieuw() {
    grid = [];
    for (var r = 0; r < RIJ; r++) { grid.push([]); for (var c = 0; c < KOL; c++) grid[r].push(0); }
    strooier = 4; score = 0; klaar = false; laatste = 0; teller = 0; toetsen = {}; verval = 0;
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

  function stap(dt) {
    if (toetsen["arrowleft"] || toetsen["a"]) strooier = Math.max(0, strooier - 1);
    if (toetsen["arrowright"] || toetsen["d"]) strooier = Math.min(KOL - 1, strooier + 1);
    // zand laten vallen: zakken, anders opzij rollen zodat er hopen ontstaan
    for (var r = RIJ - 2; r >= 0; r--) for (var c = 0; c < KOL; c++) {
      if (!grid[r][c]) continue;
      if (!grid[r + 1][c]) { grid[r + 1][c] = grid[r][c]; grid[r][c] = 0; continue; }
      var richting = Math.random() < 0.5 ? -1 : 1;
      var nc = c + richting;
      if (nc >= 0 && nc < KOL && !grid[r + 1][nc] && !grid[r][nc]) { grid[r + 1][nc] = grid[r][c]; grid[r][c] = 0; }
    }
    verval -= dt;
    if (verval <= 0) {
      if (grid[1][strooier]) { klaar = true; cancelAnimationFrame(raf); return Speelhal.klaar({ score: score, gewonnen: false, detail: "verstopt" }); }
      grid[0][strooier] = 1;
      verval = 3;
    }
    teller -= dt;
    if (teller <= 0) { teller = 22; ruis(); }
  }
  function ruis() {
    var volle = [];
    for (var r = 0; r < RIJ; r++) if (grid[r].every(function (v) { return v; })) volle.push(r);
    if (volle.length) {
      score += volle.length * 10; Speelhal.bezig(score);
      volle.forEach(function (r) { grid.splice(r, 1); var nieuw = []; for (var c = 0; c < KOL; c++) nieuw.push(0); grid.unshift(nieuw); });
    }
  }

  function teken() {
    stift.fillStyle = "#1a1f2b"; stift.fillRect(0, 0, B, H);
    for (var r = 0; r < RIJ; r++) for (var c = 0; c < KOL; c++) {
      if (grid[r][c]) { stift.fillStyle = "hsl(38, 70%, " + (48 + (r % 3) * 6) + "%)"; stift.fillRect(c * T + 1, r * T + 1, T - 2, T - 2); }
      else { stift.fillStyle = "rgba(255,255,255,0.03)"; stift.fillRect(c * T + 1, r * T + 1, T - 2, T - 2); }
    }
    stift.fillStyle = "#e2b53b"; stift.beginPath(); stift.moveTo(strooier * T + T / 2, -2); stift.lineTo(strooier * T + T / 2 + 8, -14); stift.lineTo(strooier * T + T / 2 - 8, -14); stift.closePath(); stift.fill();
    stift.fillStyle = "#fff"; stift.font = "bold 16px system-ui, sans-serif";
    stift.fillText("Score " + score, 8, 20);
  }

  document.addEventListener("keydown", function (e) { toetsen[e.key.toLowerCase()] = true; });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });
  doek.addEventListener("pointerdown", function (e) { var r = doek.getBoundingClientRect(); strooier = Math.max(0, Math.min(KOL - 1, Math.floor((e.clientX - r.left) / r.width * KOL))); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
