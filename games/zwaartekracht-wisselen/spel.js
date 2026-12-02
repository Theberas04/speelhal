// Zwaartekracht wisselen: draai de zwaartekracht om en glip door de gaten.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 380, H = 560, GAT = 155, MAAT = 22;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = H;
  doek.style.cssText = "display:block;margin:0 auto;max-width:100%;height:auto;border-radius:12px;background:#0b1020;touch-action:none;";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad";
  klad.textContent = "Tik op het scherm of druk op de spatie om de zwaartekracht om te draaien.";
  vlak.appendChild(klad);

  var px, py, vy, richting, staven, score, afgelopen, loopt, laatste;

  function nieuweStaaf() { return { x: W + 60, gat: 55 + Math.random() * (H - 110 - GAT), gepasseerd: false }; }
  function reset() {
    px = 70; py = H / 2; vy = 0; richting = 1; staven = [nieuweStaaf()];
    score = 0; afgelopen = false; laatste = performance.now();
    Speelhal.bezig(0);
  }
  function tik() { if (!afgelopen) richting = -richting; }
  function einde() {
    if (afgelopen) return;
    afgelopen = true;
    Speelhal.klaar({ score: score, tijdMs: 0, zetten: score, gewonnen: false, detail: score + " gaten gehaald" });
  }
  function stap(dt) {
    vy += richting * 1700 * dt;
    py += vy * dt;
    if (py < 0) { py = 0; vy = 0; }
    if (py > H - MAAT) { py = H - MAAT; vy = 0; }
    var vorige = staven[staven.length - 1];
    if (vorige.x < W - 190) staven.push(nieuweStaaf());
    for (var i = staven.length - 1; i >= 0; i--) {
      var s = staven[i];
      s.x -= 165 * dt;
      if (s.x + 26 < 0) { staven.splice(i, 1); continue; }
      if (!s.gepasseerd && s.x + 26 < px) { s.gepasseerd = true; score += 1; Speelhal.bezig(score); }
      if (px + MAAT > s.x && px < s.x + 26 && (py < s.gat || py + MAAT > s.gat + GAT)) { einde(); return; }
    }
  }
  function teken() {
    ctx.fillStyle = "#0b1020"; ctx.fillRect(0, 0, W, H);
    staven.forEach(function (s) {
      ctx.fillStyle = "#2563eb";
      ctx.fillRect(s.x, 0, 26, s.gat);
      ctx.fillRect(s.x, s.gat + GAT, 26, H - (s.gat + GAT));
    });
    ctx.fillStyle = "#f59e0b";
    ctx.fillRect(px, py, MAAT, MAAT);
    ctx.fillStyle = "#f59e0b";
    var pijl = richting > 0 ? py + MAAT + 6 : py - 6;
    ctx.beginPath(); ctx.arc(px + MAAT / 2, pijl, 3, 0, 6.283); ctx.fill();
  }
  function lus() {
    if (!loopt) return;
    var nu = performance.now(), dt = Math.min(0.033, (nu - laatste) / 1000); laatste = nu;
    if (!afgelopen) stap(dt);
    teken();
    requestAnimationFrame(lus);
  }
  function start() { if (loopt) return; loopt = true; laatste = performance.now(); requestAnimationFrame(lus); }
  doek.addEventListener("pointerdown", function () { tik(); });
  document.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "ArrowUp" || e.key === "ArrowDown") tik(); });
  window.spelOpnieuw = function () { reset(); start(); };
  reset(); start();
})();
