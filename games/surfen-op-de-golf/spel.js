// Surfen op de golf: houd je balans op het board.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 360; doek.height = 420;
  doek.style.cssText = "max-width:100%;background:#e0f2fe;border-radius:12px;touch-action:manipulation;display:block;margin:0 auto;";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klein";
  klad.textContent = "Tik links of rechts van het midden om je balans te herstellen. Blijf zo lang mogelijk staan.";
  vlak.appendChild(klad);
  var kanteling, punten, raf = null, klaar = false, teller = 0;

  function teken() {
    ctx.clearRect(0, 0, 360, 420);
    ctx.fillStyle = "#e0f2fe"; ctx.fillRect(0, 0, 360, 420);
    ctx.strokeStyle = "#1f2937"; ctx.lineWidth = 6;
    var cx = 180, cy = 300, half = 120;
    ctx.beginPath(); ctx.moveTo(cx - half, cy + kanteling * 1.2); ctx.lineTo(cx + half, cy - kanteling * 1.2); ctx.stroke();
    ctx.fillStyle = "#2563eb"; ctx.beginPath(); ctx.arc(cx + kanteling * 1.2, cy - 14, 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#1f2937"; ctx.font = "16px sans-serif";
    ctx.fillText("Seconden: " + Math.floor(punten / 10), 12, 28);
    ctx.fillStyle = "#cbd5e1"; ctx.fillRect(40, 60, 280, 16);
    ctx.fillStyle = "#e26b6b"; ctx.fillRect(180 - Math.abs(kanteling) * 2.8, 60, Math.abs(kanteling) * 5.6, 16);
  }

  function lis() {
    if (klaar) return;
    teller++;
    kanteling += (Math.random() - 0.5) * 1.6 + kanteling * 0.02;
    if (Math.abs(kanteling) > 60) { eindig(); return; }
    punten = Math.floor(teller / 6);
    Speelhal.bezig(punten);
    teken();
    raf = requestAnimationFrame(lis);
  }

  function stuur(links) { if (!klaar) kanteling += links ? -7 : 7; }
  function eindig() { klaar = true; if (raf) cancelAnimationFrame(raf); Speelhal.klaar({ score: punten, gewonnen: punten > 0, detail: punten + " tellen op het board" }); }
  function nieuw() { if (raf) cancelAnimationFrame(raf); kanteling = 0; punten = 0; teller = 0; klaar = false; Speelhal.bezig(0); teken(); raf = requestAnimationFrame(lis); }

  doek.addEventListener("click", function (e) { var r = doek.getBoundingClientRect(); stuur((e.clientX - r.left) < r.width / 2); });
  document.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") stuur(true); else if (e.key === "ArrowRight") stuur(false); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
