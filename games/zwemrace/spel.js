// Zwemrace: tik snel om de race te winnen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 360; doek.height = 420;
  doek.style.cssText = "max-width:100%;background:#bfe3ff;border-radius:12px;touch-action:manipulation;display:block;margin:0 auto;";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klein";
  klad.textContent = "Tik zo snel je kunt om vooruit te zwemmen. De tegenstander zwemt vanzelf.";
  vlak.appendChild(klad);
  var ik = 0, tegen = 0, raf = null, klaar = false;

  function teken() {
    ctx.clearRect(0, 0, 360, 420);
    ctx.fillStyle = "#bfe3ff"; ctx.fillRect(0, 0, 360, 420);
    ctx.fillStyle = "#eef1f9"; ctx.fillRect(0, 140, 360, 70); ctx.fillRect(0, 260, 360, 70);
    ctx.fillStyle = "#1f2937"; ctx.font = "16px sans-serif";
    ctx.fillText("Jij: " + Math.round(ik) + " m", 12, 40); ctx.fillText("Tegenstander: " + Math.round(tegen) + " m", 12, 64);
    ctx.fillStyle = "#2563eb"; ctx.beginPath(); ctx.arc(30 + ik * 3, 175, 14, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#e26b6b"; ctx.beginPath(); ctx.arc(30 + tegen * 3, 295, 14, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#8fd6a4"; ctx.fillRect(330, 120, 20, 210);
  }

  function lis() {
    if (klaar) return;
    tegen += 0.55;
    if (tegen >= 100) { eindig(false); return; }
    teken();
    raf = requestAnimationFrame(lis);
  }

  function tik() { if (!klaar) { ik += 3; Speelhal.bezig(Math.round(ik)); if (ik >= 100) eindig(true); else teken(); } }
  function eindig(gewonnen) { klaar = true; if (raf) cancelAnimationFrame(raf); teken(); Speelhal.klaar({ score: gewonnen ? 100 : Math.round(ik), gewonnen: gewonnen, detail: gewonnen ? "gewonnen!" : "te langzaam" }); }
  function nieuw() { if (raf) cancelAnimationFrame(raf); ik = 0; tegen = 0; klaar = false; Speelhal.bezig(0); teken(); raf = requestAnimationFrame(lis); }

  doek.addEventListener("click", tik);
  document.addEventListener("keydown", function (e) { if (e.key === " ") tik(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
