// Zwaartekracht-torens: stapel zo hoog als de zwaartekracht toelaat.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 360; doek.height = 420;
  doek.style.cssText = "max-width:100%;background:#f7f8fc;border-radius:12px;touch-action:manipulation;display:block;margin:0 auto;";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klein";
  klad.textContent = "Tik om het blok te laten vallen. Leg het zo recht mogelijk op de toren.";
  vlak.appendChild(klad);
  var blok, stapel, raf = null, klaar = false, richting, val = false, valY;

  function nieuwBlok() { return { x: 60 + Math.random() * 200, breedte: 90, hoogte: 26 }; }

  function teken() {
    ctx.clearRect(0, 0, 360, 420);
    ctx.fillStyle = "#f7f8fc"; ctx.fillRect(0, 0, 360, 420);
    stapel.forEach(function (s) { ctx.fillStyle = "#7f9dd6"; ctx.fillRect(s.x, s.y, s.breedte, s.hoogte); });
    if (blok) { ctx.fillStyle = "#2563eb"; ctx.fillRect(blok.x, val ? valY : 40, blok.breedte, blok.hoogte); }
    ctx.fillStyle = "#1f2937"; ctx.font = "16px sans-serif";
    ctx.fillText("Hoogte: " + stapel.length, 12, 26);
  }

  function lis() {
    if (klaar) return;
    if (val) {
      valY += 9;
      var top = stapel[stapel.length - 1];
      if (valY >= top.y - blok.hoogte) {
        var links = Math.max(blok.x, top.x), rechts = Math.min(blok.x + blok.breedte, top.x + top.breedte);
        var overlap = rechts - links;
        if (overlap <= 0) { eindig(); return; }
        var nieuwX = links, nieuwB = overlap;
        stapel.push({ x: nieuwX, y: top.y - blok.hoogte, breedte: nieuwB, hoogte: blok.hoogte });
        Speelhal.bezig(stapel.length * 10);
        val = false;
        blok = nieuwBlok();
        valY = 40;
      }
    } else if (blok) {
      blok.x += richting * 3;
      if (blok.x < 10) { blok.x = 10; richting = 1; }
      if (blok.x + blok.breedte > 350) { blok.x = 350 - blok.breedte; richting = -1; }
    }
    teken();
    raf = requestAnimationFrame(lis);
  }

  function tik() { if (!klaar && !val) { val = true; valY = 40; } }
  function eindig() { klaar = true; if (raf) cancelAnimationFrame(raf); Speelhal.klaar({ score: stapel.length * 10, gewonnen: stapel.length >= 5, detail: "toren van " + stapel.length + " blokken" }); }
  function nieuw() {
    if (raf) cancelAnimationFrame(raf);
    stapel = [{ x: 135, y: 380, breedte: 90, hoogte: 26 }];
    blok = nieuwBlok(); richting = 1; val = false; valY = 40; klaar = false;
    Speelhal.bezig(0); teken(); raf = requestAnimationFrame(lis);
  }

  doek.addEventListener("click", tik);
  document.addEventListener("keydown", function (e) { if (e.key === " ") tik(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
