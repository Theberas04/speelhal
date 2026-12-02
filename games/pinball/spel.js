// Pinball: flipper met de batjes en raak de knoppen.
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

  var bal, flippers, knoppen, score, ballen, links, rechts;
  function nieuw() {
    bal = { x: 60, y: 100, vx: 60, vy: 20, r: 9 };
    flippers = { l: { x: 70, y: 400, a: 0.5, act: false }, r: { x: 250, y: 400, a: -0.5, act: false } };
    knoppen = [{ x: 110, y: 150, r: 16 }, { x: 210, y: 210, r: 16 }, { x: 160, y: 290, r: 16 }];
    score = 0; ballen = 3; links = false; rechts = false; klaar = false; lopend = false;
    klad.textContent = "Tik links of rechts onderin om de batjes te flipperen.";
    Speelhal.bezig(0); teken(); start();
  }
  function reset() { bal = { x: 60 + Math.random() * 200, y: 90, vx: (Math.random() < 0.5 ? -1 : 1) * 70, vy: 30, r: 9 }; }
  function stap(dt) {
    if (klaar) return;
    var d = dt / 1000;
    bal.vy += 220 * d;
    bal.x += bal.vx * d; bal.y += bal.vy * d;
    if (bal.x < bal.r) { bal.x = bal.r; bal.vx = Math.abs(bal.vx); }
    if (bal.x > doek.width - bal.r) { bal.x = doek.width - bal.r; bal.vx = -Math.abs(bal.vx); }
    if (bal.y < bal.r) { bal.y = bal.r; bal.vy = Math.abs(bal.vy); }
    for (var i = 0; i < knoppen.length; i++) {
      var k = knoppen[i];
      if (Math.hypot(bal.x - k.x, bal.y - k.y) < k.r + bal.r) {
        var hoek = Math.atan2(bal.y - k.y, bal.x - k.x);
        var sp = Math.max(120, Math.hypot(bal.vx, bal.vy));
        bal.vx = Math.cos(hoek) * sp; bal.vy = Math.sin(hoek) * sp;
        bal.x = k.x + Math.cos(hoek) * (k.r + bal.r); bal.y = k.y + Math.sin(hoek) * (k.r + bal.r);
        score += 25; Speelhal.bezig(score);
      }
    }
    // batjes
    var fb = links ? flippers.l : null;
    if (flippers.l.act && bal.y > 380 && bal.x < 160 && bal.vy > 0) {
      bal.vy = -Math.abs(bal.vy) - 120; bal.vx -= 90; flippers.l.act = false;
    }
    if (flippers.r.act && bal.y > 380 && bal.x >= 160 && bal.vy > 0) {
      bal.vy = -Math.abs(bal.vy) - 120; bal.vx += 90; flippers.r.act = false;
    }
    if (bal.y > doek.height + 10 || (bal.y > 430 && bal.x > 150 && bal.x < 170)) {
      ballen--; if (ballen <= 0) { einde(); return; } reset();
    }
  }
  function einde() { if (klaar) return; klaar = true; stop(); teken(); Speelhal.klaar({ score: score, gewonnen: score >= 150, detail: score + " punten op de kast" }); }
  function teken() {
    ctx.fillStyle = "#101a34"; ctx.fillRect(0, 0, doek.width, doek.height);
    ctx.strokeStyle = "#2a3a6a"; ctx.lineWidth = 3; ctx.strokeRect(4, 4, doek.width - 8, doek.height - 8); ctx.lineWidth = 1;
    for (var i = 0; i < knoppen.length; i++) {
      var k = knoppen[i];
      ctx.beginPath(); ctx.arc(k.x, k.y, k.r, 0, Math.PI * 2); ctx.fillStyle = "#7c3aed"; ctx.fill();
      ctx.beginPath(); ctx.arc(k.x, k.y, k.r * 0.5, 0, Math.PI * 2); ctx.fillStyle = "#c4b5fd"; ctx.fill();
    }
    ctx.strokeStyle = "#e6e8f0"; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(70, 400); ctx.lineTo(120, 400 - (flippers.l.act || links ? 34 : 6)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(250, 400); ctx.lineTo(200, 400 - (flippers.r.act || rechts ? 34 : 6)); ctx.stroke();
    ctx.lineWidth = 1;
    schijf(bal.x, bal.y, bal.r, "#ffd34d");
    ctx.fillStyle = "#9fd0ff"; ctx.font = "bold 16px sans-serif"; ctx.textAlign = "left";
    ctx.fillText("Punten: " + score + "   Ballen: " + ballen, 10, 26);
  }
  doek.addEventListener("pointerdown", function (e) {
    e.preventDefault(); var p = punt(e);
    if (p.x < doek.width / 2) { links = true; flippers.l.act = true; }
    else { rechts = true; flippers.r.act = true; }
  });
  doek.addEventListener("pointerup", function (e) { links = false; rechts = false; });
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") { links = true; flippers.l.act = true; }
    if (e.key === "ArrowRight") { rechts = true; flippers.r.act = true; }
  });
  document.addEventListener("keyup", function (e) {
    if (e.key === "ArrowLeft") links = false;
    if (e.key === "ArrowRight") rechts = false;
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
