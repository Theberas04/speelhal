(function () {
  "use strict";
  // Doolhofrace: vind de uitgang het snelst.
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Pijltjes of WASD lopen. Zoek de uitgang rechtsonder.";
  vlak.appendChild(klad);

  var KOL = 16, RIJ = 11, muur, px, py, klaar, raf, tik, begin;

  function nieuw() {
    muur = [];
    for (var r = 0; r < RIJ * 2 + 1; r++) { muur.push([]); for (var k = 0; k < KOL * 2 + 1; k++) muur[r].push(1); }
    // iteratief doolhof met stapbudget
    var stapels = [[0, 0]], gezien = {}, budget = KOL * RIJ * 8;
    gezien["0,0"] = true;
    while (stapels.length && budget > 0) {
      budget--;
      var top = stapels[stapels.length - 1];
      muur[top[1] * 2 + 1][top[0] * 2 + 1] = 0;
      var buren = [];
      var dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
      for (var i = 0; i < dirs.length; i++) {
        var nk = top[0] + dirs[i][0], nr = top[1] + dirs[i][1];
        if (nk >= 0 && nr >= 0 && nk < KOL && nr < RIJ && !gezien[nk + "," + nr]) buren.push([nk, nr]);
      }
      if (buren.length) {
        var keuze = buren[Math.floor(Math.random() * buren.length)];
        gezien[keuze[0] + "," + keuze[1]] = true;
        muur[top[1] * 2 + 1 + (keuze[1] - top[1])][top[0] * 2 + 1 + (keuze[0] - top[0])] = 0;
        stapels.push(keuze);
      } else stapels.pop();
    }
    muur[1][0] = 0;
    muur[RIJ * 2 - 1][KOL * 2] = 0;
    px = 0; py = 1; klaar = false; tik = 0; begin = Date.now();
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  document.addEventListener("keydown", function (e) {
    if (klaar) return;
    var k = e.key.toLowerCase();
    var dx = 0, dy = 0;
    if (k === "arrowleft" || k === "a") dx = -1;
    else if (k === "arrowright" || k === "d") dx = 1;
    else if (k === "arrowup" || k === "w") dy = -1;
    else if (k === "arrowdown" || k === "s") dy = 1;
    else return;
    if (muur[py + dy] && muur[py + dy][px + dx] === 0) { px += dx; py += dy; tik++; Speelhal.bezig(tik); }
  });

  function lus() {
    if (klaar) return;
    var CW = Math.min(B / (KOL * 2 + 1), H / (RIJ * 2 + 1));
    var OX = (B - CW * (KOL * 2 + 1)) / 2, OY = (H - CW * (RIJ * 2 + 1)) / 2;
    ctx.fillStyle = "#eaf4ff"; ctx.fillRect(0, 0, B, H);
    for (var r = 0; r < RIJ * 2 + 1; r++) for (var k = 0; k < KOL * 2 + 1; k++) {
      if (muur[r][k] === 1) { ctx.fillStyle = "#334155"; ctx.fillRect(OX + k * CW, OY + r * CW, CW, CW); }
    }
    ctx.fillStyle = "#22c55e"; ctx.fillRect(OX + (KOL * 2) * CW, OY + (RIJ * 2 - 1) * CW, CW, CW);
    ctx.fillStyle = "#f97316"; ctx.beginPath(); ctx.arc(OX + px * CW + CW / 2, OY + py * CW + CW / 2, CW * 0.35, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#1b1f2a"; ctx.font = "bold 16px system-ui, sans-serif";
    ctx.fillText("Zetten " + tik + "   Tijd " + ((Date.now() - begin) / 1000).toFixed(1) + " s", 16, 20);
    if (px === KOL * 2 && py === RIJ * 2 - 1) {
      klaar = true; var t = Date.now() - begin;
      Speelhal.klaar({ score: t, tijdMs: t, zetten: tik, gewonnen: true, detail: "uitgang gevonden" });
      return;
    }
    raf = requestAnimationFrame(lus);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();