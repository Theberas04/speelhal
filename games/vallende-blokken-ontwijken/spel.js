// Vallende blokken ontwijken: blijf zo lang mogelijk staan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 460, Ho = 420;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = Ho;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var speler, blokken, score, loop, klaar, tick, links, rechts;

  var DOEL = 1200;

  function nieuw() {
    speler = { x: W / 2, y: Ho - 40, r: 14 };
    blokken = []; score = 0; tick = 0; klaar = false;
    links = false; rechts = false;
    Speelhal.bezig(0);
    teken();
    clearInterval(loop);
    loop = setInterval(stap, 33);
  }

  function stap() {
    if (klaar) return;
    tick++;
    if (links) speler.x -= 7;
    if (rechts) speler.x += 7;
    if (speler.x < 20) speler.x = 20;
    if (speler.x > W - 20) speler.x = W - 20;
    var kans = 0.02 + Math.min(0.06, tick / 12000);
    if (Math.random() < kans) {
      var b = { x: 20 + Math.random() * (W - 40), y: -20, s: 26 + Math.random() * 22, v: 2.6 + Math.random() * 2 };
      blokken.push(b);
    }
    blokken.forEach(function (b) { b.y += b.v; });
    for (var i = 0; i < blokken.length; i++) {
      var b = blokken[i];
      if (b.y + b.s / 2 > speler.y - speler.r && b.y < speler.y + speler.r &&
          Math.abs(b.x - speler.x) < b.s / 2 + speler.r) {
        return einde(false);
      }
    }
    blokken = blokken.filter(function (b) { return b.y < Ho + 30; });
    score = Math.floor(tick / 2);
    Speelhal.bezig(score);
    if (tick >= DOEL) return einde(true);
    teken();
  }

  function einde(gewonnen) {
    klaar = true;
    clearInterval(loop);
    Speelhal.klaar({ score: score, gewonnen: gewonnen, detail: gewonnen ? "je hield het vol" : "geraakt op tik " + tick });
  }

  function teken() {
    var lucht = stift.createLinearGradient(0, 0, 0, Ho);
    lucht.addColorStop(0, "#111827");
    lucht.addColorStop(1, "#374151");
    stift.fillStyle = lucht;
    stift.fillRect(0, 0, W, Ho);
    blokken.forEach(function (b) {
      stift.fillStyle = "#94a3b8";
      stift.fillRect(b.x - b.s / 2, b.y - b.s / 2, b.s, b.s);
    });
    stift.fillStyle = "#38bdf8";
    stift.beginPath(); stift.arc(speler.x, speler.y, speler.r, 0, Math.PI * 2); stift.fill();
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
