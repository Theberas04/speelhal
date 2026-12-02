// Estafette: geef het stokje door op het goede moment.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 360; doek.height = 420;
  doek.style.cssText = "max-width:100%;background:#e6f7e0;border-radius:12px;touch-action:manipulation;display:block;margin:0 auto;";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klein";
  klad.textContent = "Tik als de loper in het groene vak is. Elk goed moment levert punten op.";
  vlak.appendChild(klad);
  var x = 0, richting = 1, goed = 0, poging = 0, max = 8, raf = null, klaar = false, zoneStart = 200, zoneBreed = 60;

  function teken() {
    ctx.clearRect(0, 0, 360, 420);
    ctx.fillStyle = "#1f2937"; ctx.font = "18px sans-serif";
    ctx.fillText("Goed: " + goed + " van " + max, 16, 34);
    ctx.fillStyle = "#eef1f9"; ctx.fillRect(40, 180, 280, 60);
    ctx.fillStyle = "#8fd6a4"; ctx.fillRect(40 + zoneStart, 180, zoneBreed, 60);
    ctx.fillStyle = "#2563eb"; ctx.beginPath(); ctx.arc(40 + x, 210, 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#1f2937"; ctx.font = "14px sans-serif"; ctx.fillText("Geef het stokje door (tik)", 40, 300);
  }

  function lis() {
    if (klaar) return;
    x += richting * 4;
    if (x > 280) { x = 280; richting = -1; }
    if (x < 0) { x = 0; richting = 1; }
    teken();
    raf = requestAnimationFrame(lis);
  }

  function tik() {
    if (klaar) return;
    if (x >= zoneStart && x <= zoneStart + zoneBreed) {
      goed++;
      zoneStart = 40 + Math.floor(Math.random() * 190);
      Speelhal.bezig(goed * 100);
    }
    poging++;
    teken();
    if (poging >= max) { klaar = true; Speelhal.klaar({ score: goed * 100, gewonnen: goed >= 5, detail: goed + " van " + max + " goed" }); }
  }

  function nieuw() {
    if (raf) cancelAnimationFrame(raf);
    x = 0; richting = 1; goed = 0; poging = 0; klaar = false; zoneStart = 200;
    Speelhal.bezig(0); teken(); raf = requestAnimationFrame(lis);
  }

  doek.addEventListener("click", tik);
  document.addEventListener("keydown", function (e) { if (e.key === " ") tik(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
