// Wormenloopgraaf: graaf met de worm en ontwijk de bommen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var T = 20, KOL = 24, RIJ = 16;
  var B = KOL * T, H = RIJ * T;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Stuur de worm met de pijltjes of door te vegen. Eet de aarde op en ontwijk de bommen.";
  vlak.appendChild(klad);

  var grond, worm, richting, volgende, bommen, score, klaar, raf = 0, laatste = 0, timer;

  function nieuw() {
    grond = []; bommen = [];
    for (var r = 0; r < RIJ; r++) { grond.push([]); for (var c = 0; c < KOL; c++) grond[r].push(true); }
    for (var i = 0; i < 12; i++) bommen.push({ c: 2 + Math.floor(Math.random() * (KOL - 4)), r: 2 + Math.floor(Math.random() * (RIJ - 4)) });
    worm = { c: 3, r: 8 };
    richting = { c: 1, r: 0 }; volgende = richting;
    score = 0; klaar = false; laatste = 0; timer = 0;
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }

  function loop(ts) {
    if (klaar) return;
    if (!laatste) laatste = ts;
    laatste = ts;
    timer -= 1;
    if (timer <= 0) { stap(); timer = 6; }
    teken();
    raf = requestAnimationFrame(loop);
  }

  function stap() {
    richting = volgende;
    worm = { c: worm.c + richting.c, r: worm.r + richting.r };
    if (worm.c < 0 || worm.r < 0 || worm.c >= KOL || worm.r >= RIJ) return eindig();
    if (bommen.some(function (b) { return b.c === worm.c && b.r === worm.r; })) return eindig();
    if (grond[worm.r][worm.c]) { grond[worm.r][worm.c] = false; score += 2; Speelhal.bezig(score); }
    else { score = Math.max(0, score - 1); }
  }
  function eindig() { klaar = true; cancelAnimationFrame(raf); Speelhal.klaar({ score: score, gewonnen: false, detail: "op een bom" }); }

  function teken() {
    stift.fillStyle = "#5a3d22"; stift.fillRect(0, 0, B, H);
    for (var r = 0; r < RIJ; r++) for (var c = 0; c < KOL; c++) {
      if (grond[r][c]) { stift.fillStyle = ((r + c) % 2) ? "#6b4a2a" : "#744f2c"; stift.fillRect(c * T, r * T, T, T); }
      else { stift.fillStyle = "#2a1c10"; stift.fillRect(c * T, r * T, T, T); }
    }
    bommen.forEach(function (b) {
      stift.fillStyle = "#1b1b1b"; stift.beginPath(); stift.arc(b.c * T + T / 2, b.r * T + T / 2, T * 0.36, 0, Math.PI * 2); stift.fill();
      stift.strokeStyle = "#f4a51c"; stift.lineWidth = 2; stift.beginPath(); stift.moveTo(b.c * T + T / 2, b.r * T + T / 2 - T * 0.36); stift.lineTo(b.c * T + T / 2 + 4, b.r * T + T / 2 - T * 0.7); stift.stroke();
    });
    stift.fillStyle = "#e8988f";
    for (var i = 0; i < 4; i++) {
      stift.beginPath(); stift.arc(worm.c * T + T / 2 - richting.c * i * T * 0.7, worm.r * T + T / 2 - richting.r * i * T * 0.7, T * (0.42 - i * 0.06), 0, Math.PI * 2); stift.fill();
    }
    stift.fillStyle = "#111";
    stift.beginPath(); stift.arc(worm.c * T + T * 0.6, worm.r * T + T * 0.42, 1.6, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#fff"; stift.font = "bold 16px system-ui, sans-serif";
    stift.fillText("Score " + score, 12, 22);
  }

  function zet(dc, dr) { if (!(dc === -richting.c && dr === -richting.r)) volgende = { c: dc, r: dr }; }
  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowleft" || k === "a") zet(-1, 0);
    else if (k === "arrowright" || k === "d") zet(1, 0);
    else if (k === "arrowup" || k === "w") zet(0, -1);
    else if (k === "arrowdown" || k === "s") zet(0, 1);
  });
  var start = null;
  doek.addEventListener("pointerdown", function (e) { start = e.touches ? e.touches[0] : e; });
  doek.addEventListener("pointerup", function (e) {
    if (!start) return;
    var t = e.changedTouches ? e.changedTouches[0] : e;
    var dx = t.clientX - start.clientX, dy = t.clientY - start.clientY;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 16) { start = null; return; }
    if (Math.abs(dx) > Math.abs(dy)) zet(dx > 0 ? 1 : -1, 0); else zet(0, dy > 0 ? 1 : -1);
    start = null;
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
