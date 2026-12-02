// Mollenmeppen: tik de mollen die uit de gaten komen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 3, GAT = 110, B = N * GAT, H = N * GAT;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik op de mol zodra hij tevoorschijn komt. Je hebt zestig seconden.";
  vlak.appendChild(klad);

  var gaten, score, tijd, klaar, raf = 0, laatste = 0;

  function nieuw() {
    gaten = [];
    for (var i = 0; i < N * N; i++) gaten.push({ mol: 0, toon: 0 });
    score = 0; tijd = 60000; klaar = false; laatste = 0;
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }

  function loop(ts) {
    if (klaar) return;
    if (!laatste) laatste = ts;
    var dt = Math.min(60, ts - laatste); laatste = ts;
    tijd -= dt;
    if (tijd <= 0) { tijd = 0; einde(); return; }
    gaten.forEach(function (g) {
      if (g.mol > 0) { g.mol -= dt; g.toon = Math.max(0, g.toon - dt / 120); if (g.mol <= 0) g.mol = 0; }
      else if (Math.random() < 0.012 * (dt / 16.67)) { g.mol = 700 + Math.random() * 700; g.toon = 1; }
    });
    Speelhal.bezig(score);
    teken();
    raf = requestAnimationFrame(loop);
  }
  function einde() { klaar = true; cancelAnimationFrame(raf); Speelhal.klaar({ score: score, gewonnen: score >= 200, detail: score + " punten" }); }

  function teken() {
    stift.fillStyle = "#bfe3a0"; stift.fillRect(0, 0, B, H);
    for (var i = 0; i < N * N; i++) {
      var r = Math.floor(i / N), c = i % N;
      var cx = c * GAT + GAT / 2, cy = r * GAT + GAT / 2;
      stift.fillStyle = "#5a3d22"; stift.beginPath(); stift.ellipse(cx, cy + 20, 42, 20, 0, 0, Math.PI * 2); stift.fill();
      stift.fillStyle = "#2a1c10"; stift.beginPath(); stift.ellipse(cx, cy + 18, 34, 15, 0, 0, Math.PI * 2); stift.fill();
      if (gaten[i].mol > 0) {
        var hoogte = Math.min(1, gaten[i].toon) * 34;
        stift.save(); stift.beginPath(); stift.ellipse(cx, cy + 16, 34, 15, 0, 0, Math.PI * 2); stift.clip();
        var y = cy + 16 - hoogte;
        stift.fillStyle = "#8a5a34"; stift.beginPath(); stift.arc(cx, y, 22, 0, Math.PI * 2); stift.fill();
        stift.fillStyle = "#5a3d22"; stift.beginPath(); stift.arc(cx - 7, y - 4, 3, 0, Math.PI * 2); stift.fill();
        stift.beginPath(); stift.arc(cx + 7, y - 4, 3, 0, Math.PI * 2); stift.fill();
        stift.fillStyle = "#f4a51c"; stift.beginPath(); stift.arc(cx, y + 4, 4, 0, Math.PI * 2); stift.fill();
        stift.restore();
      }
    }
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Score " + score + "   Tijd " + Math.ceil(tijd / 1000) + "s", 12, 26);
  }

  doek.addEventListener("pointerdown", function (e) {
    if (klaar) return;
    var r = doek.getBoundingClientRect();
    var gx = Math.floor((e.clientX - r.left) / r.width * N), gy = Math.floor((e.clientY - r.top) / r.height * N);
    var i = gy * N + gx;
    if (i >= 0 && i < gaten.length && gaten[i].mol > 400) { score += 20; Speelhal.bezig(score); gaten[i].mol = 0; }
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
