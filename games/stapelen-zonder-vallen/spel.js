// Stapelen zonder vallen: laat elk blok precies op de stapel vallen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 460, Ho = 400, BREED = 70, HOOG = 22;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = Ho;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var stapel, blok, x, dx, klaar, score, loop, klaarblok;

  function nieuw() {
    stapel = [{ x: W / 2 - BREED / 2, y: Ho - HOOG, w: BREED }];
    klaar = false; score = 0; startBlok();
    Speelhal.bezig(0); teken();
    clearInterval(loop);
    loop = setInterval(stap, 16);
  }

  function startBlok() {
    x = 30; dx = 3; klaarblok = false;
  }

  function stap() {
    if (klaar) return;
    if (!klaarblok) {
      x += dx;
      if (x < 20 || x + BREED > W - 20) dx *= -1;
    }
    teken();
  }

  function laatVallen() {
    if (klaar || klaarblok) return;
    klaarblok = true;
    var top = stapel[stapel.length - 1];
    var midden = x + BREED / 2, topMidden = top.x + top.w / 2;
    var raak = Math.abs(midden - topMidden) <= BREED / 2 + top.w / 2 - 6;
    var nieuweY = top.y - HOOG;
    stapel.push({ x: x, y: nieuweY, w: BREED });
    score += 10; Speelhal.bezig(score);
    if (!raak || nieuweY < 40) return einde(false);
    startBlok();
  }

  doek.addEventListener("click", laatVallen);
  document.addEventListener("keydown", function (e) { if (e.key === " ") laatVallen(); });

  function einde(gewonnen) {
    klaar = true;
    clearInterval(loop);
    Speelhal.klaar({ score: score, gewonnen: gewonnen, zetten: stapel.length, detail: (stapel.length - 1) + " blokken gestapeld" });
  }

  function teken() {
    stift.fillStyle = "#f0f4ff"; stift.fillRect(0, 0, W, Ho);
    var KLEUREN = ["#2563eb", "#7c3aed", "#0f9d58", "#ea580c", "#0e7490"];
    stapel.forEach(function (s, i) {
      stift.fillStyle = KLEUREN[i % KLEUREN.length];
      stift.fillRect(s.x, s.y, s.w, HOOG - 2);
    });
    if (!klaarblok && !klaar) {
      stift.fillStyle = "#1b1f2a"; stift.globalAlpha = 0.5;
      stift.fillRect(x, stapel[stapel.length - 1].y - HOOG, BREED, HOOG - 2);
      stift.globalAlpha = 1;
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
