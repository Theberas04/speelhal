// Maanlandschap rijden: rijd met de maanwagen over de heuvels zonder te kantelen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 380, H = 400, WIEL = 14;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = H;
  doek.style.cssText = "display:block;margin:0 auto;max-width:100%;height:auto;border-radius:12px;background:#0b1020;touch-action:none;";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad";
  klad.textContent = "Houd vast om gas te geven. Rij niet te hard over een steile helling.";
  vlak.appendChild(klad);

  var x, snelheid, gas, score, afgelopen, loopt, laatste;

  function hoogte(w) { return 280 + 50 * Math.sin(w / 60) + 30 * Math.sin(w / 35 + 1.5); }
  function helling(w) { return (50 / 60) * Math.cos(w / 60) + (30 / 35) * Math.cos(w / 35 + 1.5); }
  function reset() { x = 0; snelheid = 0; gas = false; score = 0; afgelopen = false; laatste = performance.now(); Speelhal.bezig(0); }
  function einde() {
    if (afgelopen) return;
    afgelopen = true;
    Speelhal.klaar({ score: score, tijdMs: 0, zetten: 0, gewonnen: false, detail: score + " meter gereden" });
  }
  function stap(dt) {
    if (gas) snelheid += 120 * dt; else snelheid -= 60 * dt;
    snelheid = Math.max(0, Math.min(240, snelheid));
    x += snelheid * dt;
    var hoek = Math.atan(helling(x));
    if (snelheid > 150 && Math.abs(hoek) > 0.72) return einde();
    score = Math.floor(x / 12);
    Speelhal.bezig(score);
  }
  function teken() {
    ctx.fillStyle = "#0b1020"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#1f2937";
    ctx.beginPath(); ctx.moveTo(0, H);
    for (var sx = 0; sx <= W; sx += 6) { ctx.lineTo(sx, hoogte(x + sx - 120)); }
    ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
    var y = hoogte(x) - WIEL;
    var hoek = Math.atan(helling(x));
    ctx.save(); ctx.translate(120, y); ctx.rotate(hoek);
    ctx.fillStyle = "#f59e0b"; ctx.fillRect(-16, -12, 32, 16);
    ctx.fillStyle = "#94a3b8";
    ctx.beginPath(); ctx.arc(-10, 6, 5, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.arc(10, 6, 5, 0, 6.283); ctx.fill();
    ctx.restore();
  }
  function lus() {
    if (!loopt) return;
    var nu = performance.now(), dt = Math.min(0.033, (nu - laatste) / 1000); laatste = nu;
    if (!afgelopen) stap(dt);
    teken();
    requestAnimationFrame(lus);
  }
  function start() { if (loopt) return; loopt = true; laatste = performance.now(); requestAnimationFrame(lus); }
  doek.addEventListener("pointerdown", function () { gas = true; });
  doek.addEventListener("pointerup", function () { gas = false; });
  doek.addEventListener("pointerleave", function () { gas = false; });
  document.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "ArrowUp") gas = true; });
  document.addEventListener("keyup", function (e) { if (e.key === " " || e.key === "ArrowUp") gas = false; });
  window.spelOpnieuw = function () { reset(); start(); };
  reset(); start();
})();
