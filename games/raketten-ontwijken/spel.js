// Raketten ontwijken: overal kogels, blijf zo lang mogelijk in leven.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 460, Ho = 460;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = Ho;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var px, py, raketten, score, loop, klaar, tick, links, rechts, op, neer;

  function nieuw() {
    px = W / 2; py = Ho / 2; raketten = []; score = 0; tick = 0; klaar = false;
    links = false; rechts = false; op = false; neer = false;
    Speelhal.bezig(0);
    teken();
    clearInterval(loop);
    loop = setInterval(stap, 33);
  }

  function stap() {
    if (klaar) return;
    tick++;
    if (links) px -= 5;
    if (rechts) px += 5;
    if (op) py -= 5;
    if (neer) py += 5;
    if (px < 16) px = 16;
    if (px > W - 16) px = W - 16;
    if (py < 16) py = 16;
    if (py > Ho - 16) py = Ho - 16;
    if (Math.random() < 0.05 + tick / 80000) spawn();
    raketten.forEach(function (r) { r.x += r.vx; r.y += r.vy; });
    raketten = raketten.filter(function (r) { return r.x > -30 && r.x < W + 30 && r.y > -30 && r.y < Ho + 30; });
    for (var i = 0; i < raketten.length; i++) {
      var r = raketten[i];
      if (Math.sqrt((r.x - px) * (r.x - px) + (r.y - py) * (r.y - py)) < 18) return einde();
    }
    score = Math.floor(tick / 4);
    Speelhal.bezig(score);
    teken();
  }

  function spawn() {
    var kant = Math.floor(Math.random() * 4);
    var s = 2.2 + Math.random() * 1.6;
    var r = { x: 0, y: 0, vx: 0, vy: 0 };
    if (kant === 0) { r.x = -10; r.y = Math.random() * Ho; }
    else if (kant === 1) { r.x = W + 10; r.y = Math.random() * Ho; }
    else if (kant === 2) { r.x = Math.random() * W; r.y = -10; }
    else { r.x = Math.random() * W; r.y = Ho + 10; }
    var dx = px - r.x, dy = py - r.y;
    var len = Math.sqrt(dx * dx + dy * dy) || 1;
    var sprei = (Math.random() - 0.5) * 0.6;
    var hoek = Math.atan2(dy, dx) + sprei;
    r.vx = Math.cos(hoek) * s;
    r.vy = Math.sin(hoek) * s;
    raketten.push(r);
  }

  function einde() {
    klaar = true;
    clearInterval(loop);
    Speelhal.klaar({ score: score, gewonnen: false, detail: "geraakt na " + score });
  }

  function teken() {
    stift.fillStyle = "#020617";
    stift.fillRect(0, 0, W, Ho);
    raketten.forEach(function (r) {
      stift.fillStyle = "#f97316";
      stift.beginPath(); stift.arc(r.x, r.y, 6, 0, Math.PI * 2); stift.fill();
      stift.fillStyle = "#fde68a";
      stift.beginPath(); stift.arc(r.x, r.y, 2.5, 0, Math.PI * 2); stift.fill();
    });
    stift.fillStyle = "#38bdf8";
    stift.beginPath(); stift.arc(px, py, 10, 0, Math.PI * 2); stift.fill();
    stift.strokeStyle = "#7dd3fc";
    stift.beginPath(); stift.arc(px, py, 15, 0, Math.PI * 2); stift.stroke();
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowleft" || k === "a") links = true;
    if (k === "arrowright" || k === "d") rechts = true;
    if (k === "arrowup" || k === "w") op = true;
    if (k === "arrowdown" || k === "s") neer = true;
  });
  document.addEventListener("keyup", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowleft" || k === "a") links = false;
    if (k === "arrowright" || k === "d") rechts = false;
    if (k === "arrowup" || k === "w") op = false;
    if (k === "arrowdown" || k === "s") neer = false;
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
