// Platformloper: loop en spring over de vijanden naar de eindstreep.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 480, H = 320, WERELD = 2000;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Links en rechts lopen, omhoog of tik om te springen. Spring op de vijanden.";
  vlak.appendChild(klad);

  var platformen, vijanden, vlag, speler, levens, score, klaar, raf = 0, laatste = 0, links, rechts, linksVast;

  function nieuw() {
    platformen = [
      { x: 0, y: H - 30, w: 500, h: 30 }, { x: 560, y: H - 80, w: 140, h: 20 },
      { x: 740, y: H - 130, w: 140, h: 20 }, { x: 920, y: H - 90, w: 200, h: 20 },
      { x: 1180, y: H - 140, w: 160, h: 20 }, { x: 1400, y: H - 80, w: 600, h: 30 }
    ];
    vijanden = [{ x: 900, y: H - 120, min: 920, max: 1100, v: 1.2 }, { x: 1500, y: H - 110, min: 1400, max: 1950, v: 1.5 }];
    vlag = { x: 1880, y: H - 80 };
    speler = { x: 60, y: H - 60, vx: 0, vy: 0, op: false };
    levens = 3; score = 0; klaar = false; laatste = 0; links = false; rechts = false; linksVast = false;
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

  function stap(dt) {
    speler.vx = (rechts ? 3.2 : 0) - (links ? 3.2 : 0);
    speler.x = Math.max(0, Math.min(WERELD - 24, speler.x + speler.vx * dt));
    speler.vy += 0.6 * dt;
    speler.y += speler.vy * dt;
    speler.op = false;
    platformen.forEach(function (p) {
      if (speler.x + 18 > p.x && speler.x - 18 < p.x + p.w && speler.vy >= 0 &&
          speler.y + 22 > p.y && speler.y + 22 < p.y + p.h + 20) { speler.y = p.y - 22; speler.vy = 0; speler.op = true; }
    });
    vijanden.forEach(function (v) {
      v.x += v.v * dt;
      if (v.x < v.min) { v.x = v.min; v.v = Math.abs(v.v); }
      if (v.x > v.max) { v.x = v.max; v.v = -Math.abs(v.v); }
      if (Math.abs(speler.x - v.x) < 22 && Math.abs(speler.y - v.y) < 30) {
        if (speler.vy > 0 && speler.y < v.y - 6) { speler.vy = -9; score += 20; Speelhal.bezig(score); v.x = 1e9; }
        else if (!v.dood) { v.dood = true; v.x = 1e9; levens--; score = Math.max(0, score - 10); if (levens <= 0) { klaar = true; cancelAnimationFrame(raf); return Speelhal.klaar({ score: score, gewonnen: false, detail: "gegrepen door een vijand" }); } }
      }
    });
    if (speler.y > H + 40) { levens--; speler.x = 60; speler.y = H - 60; speler.vy = 0; if (levens <= 0) { klaar = true; cancelAnimationFrame(raf); return Speelhal.klaar({ score: score, gewonnen: false, detail: "in een gat gevallen" }); } }
    if (speler.x > vlag.x) { klaar = true; cancelAnimationFrame(raf); return Speelhal.klaar({ score: score + levens * 20, gewonnen: true, detail: "de eindstreep gehaald" }); }
  }

  function teken() {
    var cam = Math.max(0, Math.min(WERELD - B, speler.x - B / 2));
    stift.fillStyle = "#bfe3ff"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#5a9e4a";
    platformen.forEach(function (p) { stift.fillRect(p.x - cam, p.y, p.w, p.h); stift.fillStyle = "#3f7d34"; stift.fillRect(p.x - cam, p.y, p.w, 6); stift.fillStyle = "#5a9e4a"; });
    stift.fillStyle = "#8a5a2b"; stift.fillRect(vlag.x - cam, vlag.y - 60, 4, 60);
    stift.fillStyle = "#e23b3b"; stift.beginPath(); stift.moveTo(vlag.x - cam + 4, vlag.y - 60); stift.lineTo(vlag.x - cam + 44, vlag.y - 46); stift.lineTo(vlag.x - cam + 4, vlag.y - 32); stift.closePath(); stift.fill();
    vijanden.forEach(function (v) { if (v.x > 1e8) return; stift.fillStyle = "#c0392b"; stift.beginPath(); stift.arc(v.x - cam, v.y - 14, 14, 0, Math.PI * 2); stift.fill(); stift.fillStyle = "#fff"; stift.beginPath(); stift.arc(v.x - cam - 5, v.y - 18, 4, 0, Math.PI * 2); stift.fill(); stift.beginPath(); stift.arc(v.x - cam + 5, v.y - 18, 4, 0, Math.PI * 2); stift.fill(); });
    stift.fillStyle = "#2f6ed4"; stift.fillRect(speler.x - cam - 12, speler.y - 20, 24, 42);
    stift.fillStyle = "#f1c27d"; stift.beginPath(); stift.arc(speler.x - cam, speler.y - 30, 11, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 16px system-ui, sans-serif";
    stift.fillText("Score " + score + "   Levens " + levens, 12, 24);
  }

  document.addEventListener("keydown", function (e) { var k = e.key.toLowerCase(); if (k === "arrowleft" || k === "a") links = true; if (k === "arrowright" || k === "d") rechts = true; if (k === "arrowup" || k === "w" || k === " ") spring(); });
  document.addEventListener("keyup", function (e) { var k = e.key.toLowerCase(); if (k === "arrowleft" || k === "a") links = false; if (k === "arrowright" || k === "d") rechts = false; });
  function spring() { if (speler.op) speler.vy = -11; }
  doek.addEventListener("pointerdown", function (e) { var r = doek.getBoundingClientRect(); var x = e.clientX - r.left; if (x < r.width / 2) links = true; else rechts = true; });
  doek.addEventListener("pointerup", function () { links = false; rechts = false; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
