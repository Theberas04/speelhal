// Torens bouwen onder tijdsdruk: bouw hoger dan de computer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 460, Ho = 400, BREED = 64, HOOG = 20, TIJD = 30;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = Ho;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var mijn, comp, x, dx, klaar, tijd, loop, klokLoop, klaarblok, begin;

  function nieuw() {
    mijn = []; comp = []; x = 30; dx = 3.4; klaar = false; tijd = TIJD; begin = Date.now(); klaarblok = false;
    Speelhal.bezig(0); teken();
    clearInterval(loop); clearInterval(klokLoop);
    loop = setInterval(stap, 16);
    klokLoop = setInterval(function () { tijd--; if (tijd <= 0) einde(); }, 1000);
  }

  function stap() {
    if (klaar) return;
    if (!klaarblok) {
      x += dx;
      if (x < 20 || x + BREED > W / 2 - 20) { x = Math.max(20, Math.min(x, W / 2 - 20 - BREED)); dx *= -1; }
    }
    if (Math.random() < 0.02) comp.push({ y: Ho - HOOG - comp.length * HOOG });
    teken();
  }

  function bouw() {
    if (klaar || klaarblok) return;
    klaarblok = true;
    if (mijn.length >= 14) return einde();
    mijn.push({ x: x, y: Ho - HOOG - mijn.length * HOOG });
    x = 30;
    dx = 3.4 + mijn.length * 0.15;
    klaarblok = false;
    Speelhal.bezig(mijn.length);
  }

  doek.addEventListener("click", bouw);
  document.addEventListener("keydown", function (e) { if (e.key === " ") bouw(); });

  function einde() {
    if (klaar) return;
    klaar = true;
    clearInterval(loop); clearInterval(klokLoop);
    var gewonnen = mijn.length > comp.length;
    Speelhal.klaar({ score: mijn.length * 10, gewonnen: gewonnen, zetten: mijn.length,
      tijdMs: Date.now() - begin, detail: "jij " + mijn.length + " - computer " + comp.length });
  }

  function teken() {
    stift.fillStyle = "#eef2ff"; stift.fillRect(0, 0, W, Ho);
    stift.fillStyle = "#1b1f2a"; stift.font = "700 15px system-ui";
    stift.fillText("Tijd: " + tijd + "s   Jij: " + mijn.length + "   Computer: " + comp.length, 12, 22);
    stift.fillStyle = "#2563eb";
    mijn.forEach(function (b) { stift.fillRect(b.x, b.y, BREED, HOOG - 2); });
    stift.fillStyle = "#c0272d";
    comp.forEach(function (b) { stift.fillRect(W - 20 - BREED, b.y, BREED, HOOG - 2); });
    if (!klaarblok && !klaar) {
      stift.fillStyle = "#1b1f2a"; stift.globalAlpha = 0.45;
      stift.fillRect(x, Ho - HOOG - mijn.length * HOOG, BREED, HOOG - 2);
      stift.globalAlpha = 1;
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
