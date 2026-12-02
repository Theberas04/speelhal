// Kleurenwissel: wissel van kleur en ontwijk de blokken.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 360, H = 560;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik of druk op de spatie om van kleur te wisselen. Raak dezelfde kleur om erdoor te glippen.";
  vlak.appendChild(klad);

  var KLEUREN = ["#e23b3b", "#2f6ed4", "#4caf50", "#f4a51c"];
  var NAMEN = ["rood", "blauw", "groen", "geel"];
  var bal, hindernissen, score, klaar, raf = 0, laatste = 0;

  function nieuw() {
    bal = { x: B / 2, y: 60, kleur: 0 };
    hindernissen = [];
    for (var i = 0; i < 8; i++) hindernissen.push({ y: 200 + i * 160, shift: Math.random() * 4, geraakt: false });
    score = 0; klaar = false; laatste = 0;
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

  function kleurOp(h, x) {
    var idx = Math.floor(((x / B) * 4 + h.shift) % 4 + 4) % 4;
    return idx;
  }

  function stap(dt) {
    var vorig = bal.y;
    bal.y += 2.4 * dt;
    hindernissen.forEach(function (h) {
      h.shift += 0.012 * dt;
      if (!h.geraakt && vorig < h.y && bal.y >= h.y) {
        h.geraakt = true;
        if (kleurOp(h, bal.x) === bal.kleur) { score += 10; Speelhal.bezig(score); }
        else { klaar = true; cancelAnimationFrame(raf); return Speelhal.klaar({ score: score, gewonnen: false, detail: "verkeerde kleur geraakt" }); }
      }
    });
    if (bal.y > H) {
      score += 20; Speelhal.bezig(score);
      bal.y = 40; hindernissen.forEach(function (h) { h.y -= H; h.geraakt = false; h.shift = Math.random() * 4; });
    }
  }

  function wissel() { if (!klaar) bal.kleur = (bal.kleur + 1) % 4; }

  function teken() {
    stift.fillStyle = "#101826"; stift.fillRect(0, 0, B, H);
    hindernissen.forEach(function (h) {
      for (var i = 0; i < 4; i++) {
        var idx = Math.floor((((i + h.shift) % 4) + 4) % 4);
        stift.fillStyle = KLEUREN[idx];
        stift.fillRect(i * (B / 4), h.y - 10, B / 4, 20);
      }
    });
    stift.fillStyle = KLEUREN[bal.kleur];
    stift.beginPath(); stift.arc(bal.x, bal.y, 16, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "rgba(255,255,255,0.5)"; stift.beginPath(); stift.arc(bal.x - 5, bal.y - 5, 5, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#fff"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Score " + score + "   Kleur: " + NAMEN[bal.kleur], 14, 30);
  }

  document.addEventListener("keydown", function (e) { if (e.key === " ") wissel(); });
  doek.addEventListener("pointerdown", wissel);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
