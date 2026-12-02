// Pianotegels: tik de zwarte tegels op de maat.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 320, H = 520, N = 4, kolB = B / N, LIJN = H - 120;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik de juiste kolom aan als de zwarte tegel de tik-lijn raakt.";
  vlak.appendChild(klad);

  var tegels, score, tempo, klaar, raf = 0, laatste = 0, wacht, timer;

  function nieuw() {
    tegels = []; score = 0; tempo = 2.6; klaar = false; laatste = 0; wacht = 0; timer = 0;
    for (var i = 0; i < 5; i++) tegels.push({ kol: Math.floor(Math.random() * N), y: -i * 130 - 40 });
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
    tempo += 0.0016 * dt;
    var hoogste = tegels.reduce(function (m, t) { return Math.max(m, t.y); }, -1e9);
    wacht -= dt;
    if (wacht <= 0) { tegels.push({ kol: Math.floor(Math.random() * N), y: hoogste - 130 }); wacht = 130 / tempo; }
    tegels.forEach(function (t) { t.y += tempo * dt; });
    tegels.forEach(function (t) { if (!t.gedaan && t.y > LIJN + 30) { einde(); } });
    tegels = tegels.filter(function (t) { return t.y < H + 40; });
  }
  function einde() {
    if (klaar) return;
    klaar = true; cancelAnimationFrame(raf);
    Speelhal.klaar({ score: score, gewonnen: false, detail: score + " tegels geraakt" });
  }

  function tik(kol) {
    if (klaar) return;
    var beste = null;
    tegels.forEach(function (t) { if (t.kol === kol && !t.gedaan && t.y + 65 > LIJN - 10) { if (!beste || t.y > beste.y) beste = t; } });
    if (beste && Math.abs(beste.y + 65 - LIJN) < 70) { beste.gedaan = true; score += 1; Speelhal.bezig(score); }
    else einde();
  }

  function teken() {
    stift.fillStyle = "#f4f6fb"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#e23b3b"; stift.fillRect(0, LIJN, B, 4);
    for (var i = 1; i < N; i++) { stift.strokeStyle = "#d5d8e0"; stift.beginPath(); stift.moveTo(i * kolB, 0); stift.lineTo(i * kolB, H); stift.stroke(); }
    tegels.forEach(function (t) {
      stift.fillStyle = t.gedaan ? "#7fd17f" : "#1b1f2a";
      stift.fillRect(t.kol * kolB + 4, t.y, kolB - 8, 130);
    });
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Score " + score, 14, 30);
  }

  doek.addEventListener("pointerdown", function (e) {
    var r = doek.getBoundingClientRect();
    tik(Math.floor((e.clientX - r.left) / r.width * N));
  });
  document.addEventListener("keydown", function (e) {
    if (e.key >= "1" && e.key <= "4") tik(Number(e.key) - 1);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
