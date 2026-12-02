// Zeilen in de wind: stuur de boot door de boeien.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 360; doek.height = 420;
  doek.style.cssText = "max-width:100%;background:#d6ecff;border-radius:12px;touch-action:manipulation;display:block;margin:0 auto;";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klein";
  klad.textContent = "Tik links of rechts om te sturen. Vaar door de opening tussen de boeien.";
  vlak.appendChild(klad);
  var boot, boeien, drift, punten, levens, raf = null, klaar = false, teller = 0;

  function nieuweBoei() { return { y: -20, x: 30 + Math.random() * 200, geraakt: false }; }

  function teken() {
    ctx.clearRect(0, 0, 360, 420);
    ctx.fillStyle = "#d6ecff"; ctx.fillRect(0, 0, 360, 420);
    ctx.fillStyle = "#f6b042";
    boeien.forEach(function (b) {
      ctx.beginPath(); ctx.arc(b.x, b.y, 10, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(b.x + 100, b.y, 10, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = "#2563eb"; ctx.fillRect(boot - 16, 370, 32, 40);
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.moveTo(boot, 350); ctx.lineTo(boot - 14, 388); ctx.lineTo(boot + 14, 388); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#1f2937"; ctx.font = "16px sans-serif";
    ctx.fillText("Punten: " + punten, 12, 26); ctx.fillText("Levens: " + levens, 12, 48);
  }

  function lis() {
    if (klaar) return;
    teller++;
    boot += drift;
    if (boot < 20) boot = 20;
    if (boot > 340) boot = 340;
    boeien.forEach(function (b) { b.y += 3; });
    var volgende = [];
    for (var i = 0; i < boeien.length; i++) {
      var b = boeien[i];
      if (b.y > 420) { punten++; Speelhal.bezig(punten); continue; }
      if (!b.geraakt && b.y > 370 && b.y < 410) {
        if (boot > b.x + 8 && boot < b.x + 92) { /* veilig door de opening */ }
        else if (Math.abs(boot - b.x) < 20 || Math.abs(boot - (b.x + 100)) < 20) { b.geraakt = true; levens--; if (levens <= 0) { eindig(); return; } }
      }
      volgende.push(b);
    }
    boeien = volgende;
    if (teller % 70 === 0) boeien.push(nieuweBoei());
    teken();
    raf = requestAnimationFrame(lis);
  }

  function stuur(links) { if (!klaar) { drift = links ? -2.5 : 2.5; setTimeout(function () { drift = 0; }, 250); } }
  function eindig() { klaar = true; if (raf) cancelAnimationFrame(raf); Speelhal.klaar({ score: punten * 10, gewonnen: false, detail: "door " + punten + " boeien" }); }
  function nieuw() { if (raf) cancelAnimationFrame(raf); boot = 180; boeien = [nieuweBoei()]; drift = 0; punten = 0; levens = 3; teller = 0; klaar = false; Speelhal.bezig(0); teken(); raf = requestAnimationFrame(lis); }

  doek.addEventListener("click", function (e) { var r = doek.getBoundingClientRect(); stuur((e.clientX - r.left) < r.width / 2); });
  document.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") stuur(true); else if (e.key === "ArrowRight") stuur(false); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
