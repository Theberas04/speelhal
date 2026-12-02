// Gatenkikker: spring van gat naar gat en eet kleinere kikkers.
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
  klad.textContent = "Spring met de pijltjes of tik in een baan. Eet kleinere kikkers, ontwijk grotere.";
  vlak.appendChild(klad);

  var speler, kikkers, score, tempo, klaar, raf = 0, laatste = 0, wacht;

  function nieuw() {
    speler = { baan: 1, r: 14, hop: 0 };
    kikkers = []; score = 0; tempo = 2.2; klaar = false; laatste = 0; wacht = 0;
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }
  function spaw() {
    var r = 8 + Math.random() * 24;
    kikkers.push({ baan: Math.floor(Math.random() * N), y: -30, r: r, gekleurd: r > speler.r ? "#c0392b" : "#3f8f4a" });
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
    wacht -= dt;
    if (wacht <= 0) { spaw(); wacht = 26 - Math.min(16, score); }
    tempo += 0.0006 * dt;
    if (speler.hop > 0) speler.hop = Math.max(0, speler.hop - 0.08 * dt);
    for (var i = kikkers.length - 1; i >= 0; i--) {
      var k = kikkers[i];
      k.y += tempo * dt * 3;
      var d = Math.hypot(k.baan * baanB + baanB / 2 - (speler.baan * baanB + baanB / 2), k.y - (H - 70));
      if (k.baan === speler.baan && d < k.r + speler.r && k.y > H - 130) {
        if (k.r <= speler.r) { score += 5; speler.r = Math.min(30, speler.r + 0.6); Speelhal.bezig(score); kikkers.splice(i, 1); continue; }
        else { klaar = true; cancelAnimationFrame(raf); return Speelhal.klaar({ score: score, gewonnen: false, detail: "opgegeten" }); }
      }
      if (k.y > H + 40) kikkers.splice(i, 1);
    }
  }

  function teken() {
    stift.fillStyle = "#e9f7e6"; stift.fillRect(0, 0, B, H);
    for (var i = 0; i <= N; i++) { stift.strokeStyle = "#c6e2c2"; stift.beginPath(); stift.moveTo(i * baanB, 0); stift.lineTo(i * baanB, H); stift.stroke(); }
    kikkers.forEach(function (k) {
      var x = k.baan * baanB + baanB / 2, dy = k.y + (k.r <= speler.r ? 0 : 0);
      stift.fillStyle = k.gekleurd;
      stift.beginPath(); stift.ellipse(x, dy, k.r, k.r * 0.85, 0, 0, Math.PI * 2); stift.fill();
      stift.fillStyle = "#fff";
      stift.beginPath(); stift.arc(x - k.r * 0.35, dy - k.r * 0.35, k.r * 0.28, 0, Math.PI * 2); stift.fill();
      stift.beginPath(); stift.arc(x + k.r * 0.35, dy - k.r * 0.35, k.r * 0.28, 0, Math.PI * 2); stift.fill();
      stift.fillStyle = "#111";
      stift.beginPath(); stift.arc(x - k.r * 0.35, dy - k.r * 0.35, k.r * 0.12, 0, Math.PI * 2); stift.fill();
      stift.beginPath(); stift.arc(x + k.r * 0.35, dy - k.r * 0.35, k.r * 0.12, 0, Math.PI * 2); stift.fill();
    });
    var px = speler.baan * baanB + baanB / 2, py = H - 70 - speler.hop * 40;
    stift.fillStyle = "#2f8f3a";
    stift.beginPath(); stift.ellipse(px, py, speler.r, speler.r * 0.85, 0, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#fff";
    stift.beginPath(); stift.arc(px - speler.r * 0.35, py - speler.r * 0.35, speler.r * 0.3, 0, Math.PI * 2); stift.fill();
    stift.beginPath(); stift.arc(px + speler.r * 0.35, py - speler.r * 0.35, speler.r * 0.3, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#111";
    stift.beginPath(); stift.arc(px - speler.r * 0.35, py - speler.r * 0.35, speler.r * 0.13, 0, Math.PI * 2); stift.fill();
    stift.beginPath(); stift.arc(px + speler.r * 0.35, py - speler.r * 0.35, speler.r * 0.13, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Score " + score, 14, 30);
  }

  function spring(nb) {
    if (klaar) return;
    speler.baan = Math.max(0, Math.min(N - 1, nb)); speler.hop = 1;
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") spring(speler.baan - 1);
    else if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") spring(speler.baan + 1);
  });
  doek.addEventListener("pointerdown", function (e) {
    var r = doek.getBoundingClientRect();
    spring(Math.floor((e.clientX - r.left) / r.width * N));
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
