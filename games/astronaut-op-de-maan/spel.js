// Astronaut op de maan: spring over de kraters.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 360; doek.height = 420;
  doek.style.cssText = "max-width:100%;background:#e9e9f2;border-radius:12px;touch-action:manipulation;display:block;margin:0 auto;";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klein";
  klad.textContent = "Tik of druk op de spatie om te springen. Ontwijk de kraters.";
  vlak.appendChild(klad);
  var y, vy, opGrond, kraters, afstand, raf = null, klaar = false, teller = 0, grond = 350;

  function teken() {
    ctx.clearRect(0, 0, 360, 420);
    ctx.fillStyle = "#e9e9f2"; ctx.fillRect(0, 0, 360, 420);
    ctx.fillStyle = "#b9b9c9"; ctx.fillRect(0, grond, 360, 70);
    ctx.fillStyle = "#7b7b8c";
    kraters.forEach(function (k) { ctx.beginPath(); ctx.ellipse(k.x, grond + 6, 20, 10, 0, Math.PI, 0); ctx.fill(); });
    ctx.fillStyle = "#2563eb"; ctx.beginPath(); ctx.arc(60, y, 14, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(52, y + 12, 16, 20);
    ctx.fillStyle = "#1f2937"; ctx.font = "16px sans-serif";
    ctx.fillText("Afstand: " + Math.floor(afstand) + " m", 12, 26);
  }

  function lis() {
    if (klaar) return;
    teller++;
    vy += 0.9;
    y += vy;
    if (y >= grond - 16) { y = grond - 16; vy = 0; opGrond = true; }
    if (teller % 55 === 0) kraters.push({ x: 400 });
    var volgende = kraters.slice();
    kraters = kraters.filter(function (k) {
      k.x -= 5;
      if (k.x < -30) return false;
      if (Math.abs(k.x - 60) < 24 && y > grond - 22) { eindig(); return false; }
      return true;
    });
    afstand += 0.5;
    Speelhal.bezig(Math.floor(afstand));
    teken();
    raf = requestAnimationFrame(lis);
  }

  function spring() { if (!klaar && opGrond) { vy = -14; opGrond = false; } }
  function eindig() { klaar = true; if (raf) cancelAnimationFrame(raf); Speelhal.klaar({ score: Math.floor(afstand), gewonnen: afstand >= 40, detail: afstand + " meter gelopen" }); }
  function nieuw() { if (raf) cancelAnimationFrame(raf); y = grond - 16; vy = 0; opGrond = true; kraters = []; afstand = 0; teller = 0; klaar = false; Speelhal.bezig(0); teken(); raf = requestAnimationFrame(lis); }

  doek.addEventListener("click", spring);
  document.addEventListener("keydown", function (e) { if (e.key === " ") spring(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
