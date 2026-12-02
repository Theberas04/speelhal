// Ninjasprong: spring van muur naar muur als ninja.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 360, H = 560, LINKS = 70, RECHTS = B - 70;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik of spring om naar de andere muur te gaan. Ontwijk de spijkers.";
  vlak.appendChild(klad);

  var kant, spijkers, score, afstand, klaar, raf = 0, laatste = 0, wacht;

  function nieuw() {
    kant = 0; spijkers = []; score = 0; afstand = 0; klaar = false; laatste = 0; wacht = 0;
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
  function PY() { return H - 120; }
  function spaw() { spijkers.push({ zijde: Math.random() < 0.5 ? 0 : 1, y: -30 }); }

  function stap(dt) {
    var tempo = 2.6 + afstand * 0.002;
    afstand += tempo * dt;
    score = Math.floor(afstand / 8);
    Speelhal.bezig(score);
    wacht -= dt;
    if (wacht <= 0) { spaw(); wacht = 46 - Math.min(20, afstand / 40); }
    for (var i = spijkers.length - 1; i >= 0; i--) {
      var s = spijkers[i];
      s.y += tempo * dt * 2.4;
      if (s.zijde === kant && Math.abs(s.y - PY()) < 26) { klaar = true; cancelAnimationFrame(raf); return Speelhal.klaar({ score: score, gewonnen: false, detail: "geraakt door spijkers" }); }
      if (s.y > H + 40) spijkers.splice(i, 1);
    }
  }

  function spring() { if (!klaar) kant = kant === 0 ? 1 : 0; }

  function teken() {
    stift.fillStyle = "#1a2333"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#2c3a52";
    stift.fillRect(0, 0, 30, H); stift.fillRect(B - 30, 0, 30, H);
    spijkers.forEach(function (s) {
      var x = s.zijde === 0 ? 30 : B - 30;
      stift.fillStyle = "#c9ced6";
      stift.beginPath();
      if (s.zijde === 0) { stift.moveTo(30, s.y - 16); stift.lineTo(52, s.y); stift.lineTo(30, s.y + 16); }
      else { stift.moveTo(B - 30, s.y - 16); stift.lineTo(B - 52, s.y); stift.lineTo(B - 30, s.y + 16); }
      stift.closePath(); stift.fill();
    });
    var px = kant === 0 ? LINKS : RECHTS;
    stift.fillStyle = "#222";
    stift.beginPath(); stift.arc(px, PY() - 16, 10, 0, Math.PI * 2); stift.fill();
    stift.fillRect(px - 8, PY() - 8, 16, 26);
    stift.strokeStyle = "#888"; stift.lineWidth = 3; stift.beginPath(); stift.moveTo(px, PY()); stift.lineTo(px + (kant === 0 ? 10 : -10), PY() + 16); stift.stroke();
    stift.fillStyle = "#fff"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Hoogte " + score, 14, 30);
  }

  document.addEventListener("keydown", function (e) { if (e.key === " " || e.key.startsWith("Arrow")) spring(); });
  doek.addEventListener("pointerdown", spring);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
