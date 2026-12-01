// Zweefvliegen: blijf in de lucht met de stijgende thermiek.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 520, Ho = 420, GROND = Ho - 30;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = Ho;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var vlieger, thermiek, score, loop, klaar, tick, links, rechts;

  function nieuw() {
    vlieger = { x: W / 2, y: 90, vy: 1 };
    thermiek = [];
    for (var i = 0; i < 4; i++) {
      thermiek.push({ x: 70 + i * 120, y: 120 + Math.random() * (GROND - 200), breedte: 76, hoogte: 130 });
    }
    score = 0; tick = 0; klaar = false; links = false; rechts = false;
    Speelhal.bezig(0);
    teken();
    clearInterval(loop);
    loop = setInterval(stap, 33);
  }

  function stap() {
    if (klaar) return;
    tick++;
    if (links) vlieger.x -= 4;
    if (rechts) vlieger.x += 4;
    if (vlieger.x < 28) vlieger.x = 28;
    if (vlieger.x > W - 28) vlieger.x = W - 28;
    vlieger.vy += 0.09;
    var inThermiek = thermiek.some(function (t) {
      return vlieger.x > t.x - t.breedte / 2 && vlieger.x < t.x + t.breedte / 2 &&
        vlieger.y > t.y && vlieger.y < t.y + t.hoogte;
    });
    if (inThermiek) vlieger.vy -= 0.24;
    if (vlieger.vy < -3) vlieger.vy = -3;
    if (vlieger.vy > 4) vlieger.vy = 4;
    vlieger.y += vlieger.vy;
    if (vlieger.y < 20) { vlieger.y = 20; vlieger.vy = 0; }
    if (vlieger.y > GROND) return einde();
    if (tick % 20 === 0) {
      thermiek.forEach(function (t) {
        t.y -= 1.6;
        if (t.y + t.hoogte < 0) { t.y = GROND; t.x = 70 + Math.random() * (W - 140); }
      });
    }
    score = Math.max(score, Math.floor((GROND - vlieger.y) / 4));
    Speelhal.bezig(score);
    teken();
  }

  function einde() {
    klaar = true;
    clearInterval(loop);
    Speelhal.klaar({ score: score, gewonnen: score >= 100, detail: "hoogte " + score });
  }

  function teken() {
    var lucht = stift.createLinearGradient(0, 0, 0, Ho);
    lucht.addColorStop(0, "#38bdf8");
    lucht.addColorStop(1, "#bfdbfe");
    stift.fillStyle = lucht;
    stift.fillRect(0, 0, W, Ho);
    thermiek.forEach(function (t) {
      stift.fillStyle = "rgba(34,197,94,0.35)";
      stift.fillRect(t.x - t.breedte / 2, t.y, t.breedte, t.hoogte);
    });
    stift.fillStyle = "#15803d";
    stift.fillRect(0, GROND, W, Ho - GROND);
    stift.fillStyle = "#f8fafc";
    stift.beginPath();
    stift.moveTo(vlieger.x, vlieger.y);
    stift.lineTo(vlieger.x - 16, vlieger.y + 16);
    stift.lineTo(vlieger.x + 16, vlieger.y + 16);
    stift.closePath(); stift.fill();
    stift.fillStyle = "#0ea5e9";
    stift.fillRect(vlieger.x - 2, vlieger.y + 14, 4, 10);
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowleft" || k === "a") links = true;
    if (k === "arrowright" || k === "d") rechts = true;
  });
  document.addEventListener("keyup", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowleft" || k === "a") links = false;
    if (k === "arrowright" || k === "d") rechts = false;
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
