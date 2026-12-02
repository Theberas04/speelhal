// Motorrace: race tegen de klok en ontwijk het verkeer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 420, Ho = 460;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = Ho;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var px, autos, score, loop, klaar, begin, links, rechts, tick, tem;

  var EIND = 2500;

  function nieuw() {
    px = W / 2; autos = []; score = 0; klaar = false; begin = Date.now();
    links = false; rechts = false; tick = 0; tem = 5;
    Speelhal.bezig(0);
    teken();
    clearInterval(loop);
    loop = setInterval(stap, 33);
  }

  function stap() {
    if (klaar) return;
    tick++;
    if (links) px -= 6;
    if (rechts) px += 6;
    if (px < 50) px = 50;
    if (px > W - 50) px = W - 50;
    if (Math.random() < 0.03 + tick / 60000) {
      autos.push({ x: 60 + Math.random() * (W - 120), y: -40, v: tem });
    }
    autos.forEach(function (a) { a.y += a.v; });
    autos = autos.filter(function (a) { return a.y < Ho + 40; });
    for (var i = 0; i < autos.length; i++) {
      var a = autos[i];
      if (Math.abs(a.x - px) < 30 && a.y > Ho - 120 && a.y < Ho - 20) return einde(false);
    }
    score = Math.floor(tick * tem / 2);
    Speelhal.bezig(score);
    if (tick % 120 === 0 && tem < 9) tem += 0.5;
    if (score >= EIND) return einde(true);
    teken();
  }

  function einde(gewonnen) {
    klaar = true;
    clearInterval(loop);
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: gewonnen,
      detail: gewonnen ? "de eindstreep gehaald" : "gecrashd" });
  }

  function teken() {
    stift.fillStyle = "#166534";
    stift.fillRect(0, 0, W, Ho);
    stift.fillStyle = "#334155";
    stift.fillRect(35, 0, W - 70, Ho);
    stift.fillStyle = "#f8fafc";
    for (var y = (tick * tem * 2) % 60 - 60; y < Ho; y += 60) {
      stift.fillRect(W / 2 - 3, y, 6, 34);
    }
    autos.forEach(function (a) {
      stift.fillStyle = "#ef4444";
      stift.fillRect(a.x - 18, a.y - 26, 36, 52);
      stift.fillStyle = "#fca5a5";
      stift.fillRect(a.x - 12, a.y - 18, 24, 16);
    });
    stift.fillStyle = "#38bdf8";
    stift.fillRect(px - 18, Ho - 90, 36, 52);
    stift.fillStyle = "#bae6fd";
    stift.fillRect(px - 12, Ho - 82, 24, 16);
    stift.fillStyle = "#facc15";
    stift.fillRect(px - 22, Ho - 96, 8, 6);
    stift.fillRect(px + 14, Ho - 96, 8, 6);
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
