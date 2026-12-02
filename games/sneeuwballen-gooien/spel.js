// Sneeuwballen gooien: raak de bewegende tegenstanders.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 380, H = 560, DOELTIJD = 45;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = H;
  doek.style.cssText = "display:block;margin:0 auto;max-width:100%;height:auto;border-radius:12px;background:#0e2233;touch-action:none;";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad";
  klad.textContent = "Tik op een sneeuwpop om een sneeuwbal te gooien.";
  vlak.appendChild(klad);

  var doelen, score, tijd, afgelopen, loopt, laatste, ballen;
  var KLEUREN = ["#93c5fd", "#a7f3d0", "#fca5a5", "#fcd34d"];

  function nieuwDoel() {
    return { x: 40 + Math.random() * (W - 80), y: 60 + Math.random() * (H - 200),
      r: 20 + Math.random() * 14, vx: (Math.random() < 0.5 ? -1 : 1) * (40 + Math.random() * 70), kleur: KLEUREN[Math.floor(Math.random() * 4)] };
  }
  function reset() {
    doelen = []; for (var i = 0; i < 4; i++) doelen.push(nieuwDoel());
    ballen = []; score = 0; tijd = 0; afgelopen = false; laatste = performance.now(); Speelhal.bezig(0);
  }
  function punt(e) { var r = doek.getBoundingClientRect(); return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) }; }
  function gooi(p) {
    if (afgelopen) return;
    ballen.push({ x: W / 2, y: H - 20, tx: p.x, ty: p.y, t: 0 });
    for (var i = 0; i < doelen.length; i++) {
      var d = doelen[i];
      if (Math.hypot(d.x - p.x, d.y - p.y) < d.r + 6) {
        score += 10; Speelhal.bezig(score);
        doelen[i] = nieuwDoel(); doelen[i].r = Math.max(16, d.r - 2);
        return;
      }
    }
  }
  function stap(dt) {
    tijd += dt;
    doelen.forEach(function (d) { d.x += d.vx * dt; if (d.x < d.r || d.x > W - d.r) { d.vx *= -1; d.x = Math.max(d.r, Math.min(W - d.r, d.x)); } });
    ballen.forEach(function (b) { b.t += dt * 4; });
    ballen = ballen.filter(function (b) { return b.t < 1; });
    if (tijd >= DOELTIJD) einde();
  }
  function einde() {
    if (afgelopen) return;
    afgelopen = true;
    Speelhal.klaar({ score: score, tijdMs: Math.round(tijd * 1000), zetten: score / 10, gewonnen: true, detail: (score / 10) + " keer geraakt" });
  }
  function teken() {
    ctx.fillStyle = "#0e2233"; ctx.fillRect(0, 0, W, H);
    doelen.forEach(function (d) {
      ctx.fillStyle = d.kleur; ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.283); ctx.fill();
      ctx.fillStyle = "#0e2233";
      ctx.beginPath(); ctx.arc(d.x - d.r * 0.35, d.y - d.r * 0.2, d.r * 0.16, 0, 6.283); ctx.fill();
      ctx.beginPath(); ctx.arc(d.x + d.r * 0.35, d.y - d.r * 0.2, d.r * 0.16, 0, 6.283); ctx.fill();
    });
    ballen.forEach(function (b) {
      var t = Math.min(1, b.t);
      var x = W / 2 + (b.tx - W / 2) * t, y = H - 20 + (b.ty - (H - 20)) * t;
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(x, y, 6, 0, 6.283); ctx.fill();
    });
  }
  function lus() {
    if (!loopt) return;
    var nu = performance.now(), dt = Math.min(0.033, (nu - laatste) / 1000); laatste = nu;
    if (!afgelopen) stap(dt);
    teken();
    requestAnimationFrame(lus);
  }
  function start() { if (loopt) return; loopt = true; laatste = performance.now(); requestAnimationFrame(lus); }
  doek.addEventListener("pointerdown", function (e) { gooi(punt(e)); });
  window.spelOpnieuw = function () { reset(); start(); };
  reset(); start();
})();
