// Fladderen: flap en glijd tussen de buizen door.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 400, H = 560;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik op het scherm of druk op de spatie om te fladderen.";
  vlak.appendChild(klad);

  var vogel, buizen, score, klaar, raf = 0, laatste = 0, teller;

  function nieuw() {
    vogel = { y: H / 2, vy: 0 };
    buizen = []; score = 0; klaar = false; laatste = 0; teller = 0;
    for (var i = 0; i < 3; i++) nieuweBuis(B + i * 170);
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }
  function nieuweBuis(x) {
    var gat = 150;
    var bovenkant = 60 + Math.random() * (H - gat - 160);
    buizen.push({ x: x, gat: bovenkant });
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
    vogel.vy += 0.5 * dt;
    vogel.y += vogel.vy * dt;
    buizen.forEach(function (b) { b.x -= 2.4 * dt; });
    buizen.forEach(function (b) {
      if (!b.geteld && b.x + 52 < 120) { b.geteld = true; score += 10; Speelhal.bezig(score); }
    });
    if (buizen[0].x < -60) { buizen.shift(); nieuweBuis(buizen[buizen.length - 1].x + 170); }
    if (vogel.y < 0 || vogel.y > H) return einde();
    buizen.forEach(function (b) {
      if (120 + 16 > b.x && 120 - 16 < b.x + 52) {
        if (vogel.y < b.gat || vogel.y > b.gat + 150) einde(); 
      }
    });
  }
  function einde() {
    if (klaar) return;
    klaar = true; cancelAnimationFrame(raf);
    Speelhal.klaar({ score: score, gewonnen: false, detail: "door " + Math.floor(score / 10) + " buizen" });
  }

  function teken() {
    stift.fillStyle = "#78c8e8"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#9bd6a0"; stift.fillRect(0, H - 26, B, 26);
    stift.fillStyle = "#3fae4b";
    buizen.forEach(function (b) {
      stift.fillRect(b.x, 0, 52, b.gat);
      stift.fillRect(b.x, b.gat + 150, 52, H - b.gat - 150);
    });
    stift.fillStyle = "#f4c020";
    stift.beginPath(); stift.arc(120, vogel.y, 15, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#e8552b";
    stift.beginPath(); stift.moveTo(131, vogel.y); stift.lineTo(144, vogel.y + 4); stift.lineTo(131, vogel.y + 8); stift.closePath(); stift.fill();
    stift.fillStyle = "#fff";
    stift.beginPath(); stift.arc(126, vogel.y - 4, 5, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#111";
    stift.beginPath(); stift.arc(127, vogel.y - 4, 2.4, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#fff"; stift.font = "bold 22px system-ui, sans-serif";
    stift.fillText(score, 16, 34);
  }
  function flap() { if (!klaar) vogel.vy = -7.5; }
  document.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "ArrowUp") flap(); });
  doek.addEventListener("pointerdown", flap);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
