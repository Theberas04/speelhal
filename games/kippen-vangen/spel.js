// Kippen vangen: tik de kippen voordat ze ontsnappen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 320; doek.height = 440;
  doek.style.touchAction = "none";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(doek);
  vlak.appendChild(klad);
  var ctx = doek.getContext("2d");
  var lopend = false, laatste = 0, klaar = false;
  function start() { if (lopend) return; lopend = true; laatste = 0; requestAnimationFrame(lus); }
  function lus(t) {
    if (!lopend) return;
    if (!laatste) laatste = t;
    var dt = Math.min(48, t - laatste); laatste = t;
    stap(dt);
    teken();
    if (lopend) requestAnimationFrame(lus);
  }
  function stop() { lopend = false; }
  function punt(e) {
    var r = doek.getBoundingClientRect();
    return { x: (e.clientX - r.left) * doek.width / r.width, y: (e.clientY - r.top) * doek.height / r.height };
  }
  function schijf(x, y, r, kleur) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = kleur; ctx.fill(); }

  var kippen, score, tijd, spawn, doel = 25;
  function nieuw() {
    kippen = []; score = 0; tijd = 0; spawn = 0; klaar = false; lopend = false;
    klad.textContent = "Tik de kippen voordat ze weg zijn. Je hebt 25 seconden.";
    Speelhal.bezig(0); teken(); start();
  }
  function nieuweKip() {
    var van = Math.random() < 0.5 ? 1 : -1;
    kippen.push({ x: van > 0 ? -20 : doek.width + 20, y: 60 + Math.random() * 320,
      vx: van * (40 + Math.random() * 60), leven: 3.4 });
  }
  function stap(dt) {
    if (klaar) return;
    tijd += dt;
    if (tijd >= doel * 1000) { einde(); return; }
    spawn -= dt;
    if (spawn <= 0) { spawn = 700; nieuweKip(); }
    for (var i = kippen.length - 1; i >= 0; i--) {
      var k = kippen[i];
      k.x += k.vx * dt / 1000;
      k.leven -= dt / 1000;
      if (k.leven <= 0 || k.x < -30 || k.x > doek.width + 30) kippen.splice(i, 1);
    }
  }
  function tik(x, y) {
    if (klaar) return;
    for (var i = 0; i < kippen.length; i++) {
      var k = kippen[i];
      if (Math.hypot(x - k.x, y - k.y) < 26) {
        kippen.splice(i, 1); score++; Speelhal.bezig(score); return;
      }
    }
  }
  function einde() {
    if (klaar) return;
    klaar = true; stop(); teken();
    Speelhal.klaar({ score: score, gewonnen: score >= 8, detail: score + " kippen gevangen" });
  }
  function teken() {
    ctx.fillStyle = "#dff3d8"; ctx.fillRect(0, 0, doek.width, doek.height);
    ctx.fillStyle = "#b9e3a4"; ctx.fillRect(0, 380, doek.width, doek.height - 380);
    for (var i = 0; i < kippen.length; i++) {
      var k = kippen[i];
      ctx.beginPath(); ctx.ellipse(k.x, k.y, 18, 13, 0, 0, Math.PI * 2); ctx.fillStyle = "#fff"; ctx.fill();
      ctx.beginPath(); ctx.arc(k.x + 14, k.y - 8, 8, 0, Math.PI * 2); ctx.fillStyle = "#fff"; ctx.fill();
      ctx.beginPath(); ctx.moveTo(k.x + 22, k.y - 8); ctx.lineTo(k.x + 30, k.y - 5); ctx.lineTo(k.x + 22, k.y - 2);
      ctx.fillStyle = "#f2a71b"; ctx.fill();
      ctx.fillStyle = "#c0272d"; ctx.beginPath(); ctx.arc(k.x + 12, k.y - 15, 4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#111"; ctx.beginPath(); ctx.arc(k.x + 16, k.y - 9, 2, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#f2a71b"; ctx.beginPath(); ctx.moveTo(k.x - 4, k.y + 13); ctx.lineTo(k.x - 4, k.y + 22);
      ctx.moveTo(k.x + 6, k.y + 13); ctx.lineTo(k.x + 6, k.y + 22); ctx.stroke();
    }
    ctx.fillStyle = "#134a1c"; ctx.font = "bold 16px sans-serif"; ctx.textAlign = "left";
    ctx.fillText("Kippen: " + score + "   Tijd: " + Math.max(0, doel - Math.floor(tijd / 1000)) + "s", 10, 24);
  }
  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); var p = punt(e); tik(p.x, p.y); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
