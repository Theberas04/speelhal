// Treinontwijker: ontwijk de treinen en verzamel munten.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 360, H = 560, N = 3, baanB = B / N;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Wissel van spoor met de pijltjes of door te vegen. Ontwijk treinen, pak munten.";
  vlak.appendChild(klad);

  var spoor, treinen, munten, score, tempo, klaar, raf = 0, laatste = 0, wacht;

  function nieuw() {
    spoor = 1; treinen = []; munten = []; score = 0; tempo = 3.2; klaar = false; laatste = 0; wacht = 40;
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
    tempo += 0.002 * dt;
    wacht -= dt;
    if (wacht <= 0) {
      var baan = Math.floor(Math.random() * N);
      if (Math.random() < 0.62) treinen.push({ baan: baan, y: -120, h: 110 });
      else for (var i = 0; i < 2; i++) munten.push({ baan: Math.floor(Math.random() * N), y: -30 - i * 40 });
      wacht = 34 - Math.min(14, tempo);
    }
    treinen.forEach(function (t) { t.y += tempo * dt; });
    munten.forEach(function (m) { m.y += tempo * dt; });
    var px = spoor * baanB + baanB / 2;
    treinen.forEach(function (t) {
      var tx = t.baan * baanB + 12;
      if (t.y + t.h > H - 110 && t.y < H - 30 && Math.abs(px - (tx + baanB / 2 - 12)) < baanB / 2 - 4) {
        klaar = true; cancelAnimationFrame(raf); Speelhal.klaar({ score: score, gewonnen: false, detail: "tegen een trein" });
      }
    });
    for (var i = munten.length - 1; i >= 0; i--) {
      var m = munten[i];
      if (m.baan === spoor && Math.abs(m.y - (H - 70)) < 26) { score += 5; Speelhal.bezig(score); munten.splice(i, 1); }
    }
    treinen = treinen.filter(function (t) { return t.y < H + 40; });
    munten = munten.filter(function (m) { return m.y < H + 40; });
  }

  function teken() {
    stift.fillStyle = "#4a4f57"; stift.fillRect(0, 0, B, H);
    for (var i = 1; i < N; i++) { stift.strokeStyle = "#e8e8e8"; stift.setLineDash([12, 12]); stift.beginPath(); stift.moveTo(i * baanB, 0); stift.lineTo(i * baanB, H); stift.stroke(); stift.setLineDash([]); }
    treinen.forEach(function (t) {
      stift.fillStyle = "#c0392b"; stift.fillRect(t.baan * baanB + 12, t.y, baanB - 24, t.h);
      stift.fillStyle = "#f4d03f"; stift.fillRect(t.baan * baanB + 18, t.y + 12, baanB - 36, 14);
    });
    munten.forEach(function (m) {
      stift.fillStyle = "#f4c020"; stift.beginPath(); stift.arc(m.baan * baanB + baanB / 2, m.y, 10, 0, Math.PI * 2); stift.fill();
      stift.fillStyle = "#c99a10"; stift.beginPath(); stift.arc(m.baan * baanB + baanB / 2, m.y, 5, 0, Math.PI * 2); stift.fill();
    });
    var px = spoor * baanB + baanB / 2;
    stift.fillStyle = "#2f6ed4"; stift.beginPath(); stift.arc(px, H - 90, 13, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#f1c27d"; stift.beginPath(); stift.arc(px, H - 106, 11, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#fff"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Score " + score, 14, 30);
  }

  function naar(nb) { if (!klaar) spoor = Math.max(0, Math.min(N - 1, nb)); }
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") naar(spoor - 1);
    else if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") naar(spoor + 1);
  });
  var sx = null;
  doek.addEventListener("pointerdown", function (e) { sx = e.clientX; });
  doek.addEventListener("pointerup", function (e) {
    if (sx !== null && Math.abs(e.clientX - sx) > 24) naar(spoor + (e.clientX > sx ? 1 : -1));
    sx = null;
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
