// Gouddelver: graaf naar beneden naar goud en ontwijk de rotsen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var K = 12, R = 12, C = 34;
  var doek = document.createElement("canvas");
  doek.width = C * K; doek.height = C * R;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);
  var vakken, delver, score, gegraven, klaar, beginTijd, doel = 6;

  function nieuw() {
    vakken = [];
    for (var y = 0; y < R; y++) {
      var rij = [];
      for (var x = 0; x < K; x++) {
        var soort = "aarde";
        if (y > 0 && Math.random() < 0.12) soort = "rots";
        else if (y > 2 && Math.random() < 0.16) soort = "goud";
        rij.push({ soort: soort, open: false });
      }
      vakken.push(rij);
    }
    delver = { x: 6, y: 0 };
    vakken[0][6].open = true;
    score = 0; gegraven = 0; klaar = false; beginTijd = Date.now();
    Speelhal.bezig(0); teken();
  }

  function graaf(dx, dy) {
    if (klaar) return;
    var nx = delver.x + dx, ny = delver.y + dy;
    if (nx < 0 || ny < 0 || nx >= K || ny >= R) return;
    var v = vakken[ny][nx];
    if (v.open || v.soort === "rots") return;
    v.open = true; delver.x = nx; delver.y = ny; gegraven++;
    if (v.soort === "goud") { score++; Speelhal.bezig(score); }
    if (score >= doel) return stop(true, "genoeg goud gevonden");
    teken();
  }

  function stop(gewonnen, detail) {
    if (klaar) return; klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, zetten: gegraven,
      gewonnen: gewonnen, detail: detail });
  }

  function teken() {
    ctx.fillStyle = "#3a2a16"; ctx.fillRect(0, 0, C * K, C * R);
    for (var y = 0; y < R; y++) for (var x = 0; x < K; x++) {
      var v = vakken[y][x], px = x * C, py = y * C;
      if (!v.open) {
        if (v.soort === "rots") { ctx.fillStyle = "#6b7089"; ctx.fillRect(px + 1, py + 1, C - 2, C - 2); }
        else if (v.soort === "goud") { ctx.fillStyle = "#b07a2a"; ctx.fillRect(px + 1, py + 1, C - 2, C - 2);
          ctx.fillStyle = "#f6c445"; ctx.beginPath(); ctx.arc(px + C / 2, py + C / 2, 6, 0, Math.PI * 2); ctx.fill(); }
        else { ctx.fillStyle = "#6b4a2a"; ctx.fillRect(px + 1, py + 1, C - 2, C - 2);
          ctx.fillStyle = "#5a3d22"; ctx.fillRect(px + 4, py + 5, 5, 5); ctx.fillRect(px + C - 12, py + C - 12, 5, 5); }
      } else {
        ctx.fillStyle = "#241708"; ctx.fillRect(px + 1, py + 1, C - 2, C - 2);
      }
    }
    var dx0 = delver.x * C + C / 2, dy0 = delver.y * C + C / 2;
    ctx.fillStyle = "#f2c14e"; ctx.beginPath(); ctx.arc(dx0, dy0, C * 0.35, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#111";
    ctx.beginPath(); ctx.arc(dx0 - 4, dy0 - 2, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(dx0 + 4, dy0 - 2, 2, 0, Math.PI * 2); ctx.fill();
    klad.textContent = "goud " + score + "/" + doel + "  -  pijltjes of veeg om te graven (rotsen kun je niet door)";
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowUp") graaf(0, -1);
    else if (e.key === "ArrowDown") graaf(0, 1);
    else if (e.key === "ArrowLeft") graaf(-1, 0);
    else if (e.key === "ArrowRight") graaf(1, 0);
  });
  var begin = null;
  doek.addEventListener("pointerdown", function (e) { begin = e; });
  doek.addEventListener("pointerup", function (e) {
    if (!begin) return;
    var dx = e.clientX - begin.clientX, dy = e.clientY - begin.clientY;
    if (Math.abs(dx) > Math.abs(dy)) graaf(dx > 0 ? 1 : -1, 0); else graaf(0, dy > 0 ? 1 : -1);
    begin = null;
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
