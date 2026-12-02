// Vliegeren: houd de vlieger in de lucht.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 360; doek.height = 420;
  doek.style.cssText = "max-width:100%;background:#cfeaff;border-radius:12px;touch-action:manipulation;display:block;margin:0 auto;";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klein";
  klad.textContent = "Tik om de vlieger omhoog te duwen. Laat hem niet tegen de grond komen.";
  vlak.appendChild(klad);
  var hoogte, snelheid, punten, teller, raf = null, klaar = false;

  function teken() {
    ctx.clearRect(0, 0, 360, 420);
    ctx.fillStyle = "#cfeaff"; ctx.fillRect(0, 0, 360, 400);
    ctx.fillStyle = "#8fd6a4"; ctx.fillRect(0, 400, 360, 20);
    var x = 180 + Math.sin(teller / 30) * 40;
    ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(180, 410); ctx.lineTo(x, hoogte); ctx.stroke();
    ctx.fillStyle = "#e26b6b";
    ctx.beginPath(); ctx.moveTo(x, hoogte - 18); ctx.lineTo(x + 18, hoogte); ctx.lineTo(x, hoogte + 18); ctx.lineTo(x - 18, hoogte); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#1f2937"; ctx.font = "16px sans-serif";
    ctx.fillText("Seconden in de lucht: " + Math.floor(punten / 10), 12, 26);
  }

  function lis() {
    if (klaar) return;
    teller++;
    snelheid += 0.5;
    hoogte += snelheid;
    if (hoogte < 20) { hoogte = 20; if (snelheid < 0) snelheid = 0; }
    if (hoogte > 400) { eindig(); return; }
    punten = Math.floor(teller / 6);
    Speelhal.bezig(punten);
    teken();
    raf = requestAnimationFrame(lis);
  }

  function tik() { if (!klaar) snelheid -= 3.2; }
  function eindig() { klaar = true; if (raf) cancelAnimationFrame(raf); Speelhal.klaar({ score: punten, gewonnen: punten > 0, detail: punten + " seconden in de lucht" }); }
  function nieuw() { if (raf) cancelAnimationFrame(raf); hoogte = 200; snelheid = 0; punten = 0; teller = 0; klaar = false; Speelhal.bezig(0); teken(); raf = requestAnimationFrame(lis); }

  doek.addEventListener("click", tik);
  document.addEventListener("keydown", function (e) { if (e.key === " ") tik(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
