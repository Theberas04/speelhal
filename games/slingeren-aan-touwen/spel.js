// Slingeren aan touwen: laat los, vlieg en pak het volgende touw.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 420, H = 520, L = 90, G = 1450, RUIMTE = 150, AY = 80;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = H;
  doek.style.cssText = "display:block;margin:0 auto;max-width:100%;height:auto;border-radius:12px;background:#0b1020;touch-action:none;";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad";
  klad.textContent = "Tik om los te laten. Vlieg je dicht bij een volgende haak, dan pak je hem vast.";
  vlak.appendChild(klad);

  var ankers, spel, theta, omega, modus, laatstLos, maxX, score, afgelopen, loopt, laatste, camX;

  function ankerBij(i) { return { x: 120 + i * RUIMTE, y: AY }; }
  function zorgVoorAnkers(x) {
    while (ankers[ankers.length - 1].x < x + W + 300) ankers.push(ankerBij(ankers.length));
  }
  function reset() {
    ankers = [ankerBij(0), ankerBij(1)];
    theta = 0.6; omega = 0; modus = "hang"; laatstLos = 0; spel = { x: 0, y: 0, vx: 0, vy: 0 };
    maxX = ankers[0].x; score = 0; afgelopen = false; camX = 0; laatste = performance.now();
    Speelhal.bezig(0);
  }
  function tik() {
    if (afgelopen || modus !== "hang") return;
    var a = ankers[laatstLos];
    spel.x = a.x + L * Math.sin(theta); spel.y = a.y + L * Math.cos(theta);
    spel.vx = L * Math.cos(theta) * omega; spel.vy = -L * Math.sin(theta) * omega;
    modus = "vlieg";
  }
  function pakVast(i) {
    var a = ankers[i];
    theta = Math.atan2(spel.x - a.x, spel.y - a.y);
    var ct = Math.cos(theta), st = Math.sin(theta);
    omega = (spel.vx * ct - spel.vy * st) / L;
    if (omega > 6) omega = 6; if (omega < -6) omega = -6;
    laatstLos = i; modus = "hang";
  }
  function stap(dt) {
    if (modus === "hang") {
      var a = ankers[laatstLos];
      omega += -(G / L) * Math.sin(theta) * dt;
      omega *= 0.999;
      theta += omega * dt;
      spel.x = a.x + L * Math.sin(theta); spel.y = a.y + L * Math.cos(theta);
    } else {
      spel.vy += G * dt; spel.vx *= 0.999;
      spel.x += spel.vx * dt; spel.y += spel.vy * dt;
      for (var i = laatstLos; i < ankers.length; i++) {
        if (i === laatstLos) continue;
        var an = ankers[i];
        if (Math.hypot(spel.x - an.x, spel.y - an.y) < 46) { pakVast(i); break; }
      }
      if (spel.y > H + 60) return val();
    }
    if (spel.x > maxX) { maxX = spel.x; score = Math.floor(maxX / 10); Speelhal.bezig(score); }
    zorgVoorAnkers(spel.x);
    camX = spel.x - 120;
  }
  function val() {
    if (afgelopen) return;
    afgelopen = true;
    Speelhal.klaar({ score: score, tijdMs: 0, zetten: 0, gewonnen: false, detail: "tot " + score + " meter gezwaaid" });
  }
  function teken() {
    ctx.fillStyle = "#0b1020"; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(-camX, 0);
    ankers.forEach(function (a) {
      ctx.fillStyle = "#475569";
      ctx.fillRect(a.x - 4, a.y - 26, 8, 26);
      ctx.beginPath(); ctx.arc(a.x, a.y, 6, 0, 6.283); ctx.fill();
    });
    if (modus === "hang") {
      var a2 = ankers[laatstLos];
      ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(a2.x, a2.y); ctx.lineTo(spel.x, spel.y); ctx.stroke();
    }
    ctx.fillStyle = "#f59e0b";
    ctx.beginPath(); ctx.arc(spel.x, spel.y, 13, 0, 6.283); ctx.fill();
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
  doek.addEventListener("pointerdown", function () { tik(); });
  document.addEventListener("keydown", function (e) { if (e.key === " ") tik(); });
  window.spelOpnieuw = function () { reset(); start(); };
  reset(); start();
})();
