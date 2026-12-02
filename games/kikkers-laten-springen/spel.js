// Kikkers laten springen: tik om van blad naar blad te springen.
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

  var PADW = 66, GAT = 62, YV = 360, score, snelheid, pads, kikker, gesprongen;
  function nieuw() {
    pads = []; score = 0; snelheid = 70; kikker = null; gesprongen = false; klaar = false; lopend = false;
    var x = -30;
    for (var i = 0; i < 9; i++) { pads.push({ x: x }); x += PADW + GAT; }
    kikker = pads[1];
    klad.textContent = "Tik om naar het volgende blad te springen.";
    Speelhal.bezig(0); teken(); start();
  }
  function stap(dt) {
    if (klaar) return;
    var d = snelheid * dt / 1000;
    for (var i = 0; i < pads.length; i++) pads[i].x -= d;
    var laatstePad = pads[pads.length - 1];
    while (laatstePad.x < doek.width + 40) { pads.push({ x: laatstePad.x + PADW + GAT }); laatstePad = pads[pads.length - 1]; }
    for (var j = pads.length - 1; j >= 0; j--) {
      if (pads[j].x + PADW < -10) {
        if (pads[j] === kikker) { verdronken(); return; }
        pads.splice(j, 1);
      }
    }
  }
  function spring() {
    if (klaar || !kikker) return;
    var volgende = null;
    for (var i = 0; i < pads.length; i++) {
      if (pads[i].x > kikker.x + 5 && (!volgende || pads[i].x < volgende.x)) volgende = pads[i];
    }
    if (!volgende) return;
    kikker = volgende; score++; gesprongen = true;
    snelheid = Math.min(210, snelheid + 6);
    Speelhal.bezig(score);
  }
  function verdronken() {
    if (klaar) return;
    klaar = true; stop(); teken();
    Speelhal.klaar({ score: score, gewonnen: score >= 10, detail: score + " bladeren ver gesprongen" });
  }
  function teken() {
    ctx.fillStyle = "#bfe3f5"; ctx.fillRect(0, 0, doek.width, doek.height);
    ctx.fillStyle = "#7fc4e8";
    for (var w = 0; w < doek.height; w += 40) {
      ctx.fillRect(0, w + ((w / 40) % 2 ? 14 : 0), doek.width, 3);
    }
    for (var i = 0; i < pads.length; i++) {
      var p = pads[i];
      ctx.beginPath();
      ctx.ellipse(p.x + PADW / 2, YV + 4, PADW / 2, 14, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#3fae5a"; ctx.fill();
      ctx.beginPath();
      ctx.ellipse(p.x + PADW / 2, YV, PADW / 2 - 4, 10, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#5cc46f"; ctx.fill();
    }
    if (kikker) {
      var kx = kikker.x + PADW / 2, ky = YV - 14;
      schijf(kx, ky, 13, "#2e8b3d");
      schijf(kx - 6, ky - 10, 6, "#2e8b3d");
      schijf(kx + 6, ky - 10, 6, "#2e8b3d");
      schijf(kx - 6, ky - 11, 3, "#fff");
      schijf(kx + 6, ky - 11, 3, "#fff");
      schijf(kx - 6, ky - 11, 1.6, "#111");
      schijf(kx + 6, ky - 11, 1.6, "#111");
    }
    ctx.fillStyle = "#0d3b52"; ctx.font = "bold 18px sans-serif"; ctx.textAlign = "left";
    ctx.fillText("Bladeren: " + score, 10, 26);
  }
  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); spring(); });
  document.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "ArrowUp") spring(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
