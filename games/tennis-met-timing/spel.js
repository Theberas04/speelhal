(function () {
  "use strict";
  // Tennis met timing: sla terug op het juiste moment.
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Spatie of klik om te slaan als de bal in het groene vak komt.";
  vlak.appendChild(klad);

  var MODUS = "tennis";
  var bal, snelheid, rally, fouten, klaar, raf, tik, fase, wachttimer;

  function nieuw() {
    bal = { x: B - 60, y: 90, r: 12 }; snelheid = 4; rally = 0; fouten = 0;
    klaar = false; tik = 0; fase = "komt"; wachttimer = 0;
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  function sla() {
    if (klaar) return;
    if (fase === "komt" && bal.y > H - 200 && bal.y < H - 110) {
      rally++;
      snelheid = Math.min(11, snelheid + 0.35);
      fase = "weg";
      Speelhal.bezig(rally * 50);
    } else if (fase === "komt") {
      fouten++;
      if (fouten >= 3) { klaar = true; Speelhal.klaar({ score: rally * 50, zetten: rally, gewonnen: false, detail: "drie keer gemist" }); }
      else { bal.y = 90; fase = "komt"; }
    }
  }
  c.addEventListener("click", sla);
  c.addEventListener("touchstart", function (e) { sla(); e.preventDefault(); }, { passive: false });
  document.addEventListener("keydown", function (e) { if (e.key === " ") sla(); });

  function lus() {
    if (klaar) return;
    tik++;
    if (fase === "komt") {
      bal.y += snelheid;
      if (bal.y > H - 90) { fouten++; if (fouten >= 3) { klaar = true; Speelhal.klaar({ score: rally * 50, zetten: rally, gewonnen: false, detail: "drie keer gemist" }); return; } bal.y = 90; }
    } else if (fase === "weg") {
      bal.y -= snelheid;
      if (bal.y < 90) { bal.y = 90; fase = "komt"; }
    }
    ctx.fillStyle = "#0f9d58"; ctx.fillRect(0, H - 60, B, 8);
    ctx.fillStyle = "#eaf4ff"; ctx.fillRect(0, 0, B, H - 60);
    ctx.fillStyle = "rgba(15,157,88,.18)"; ctx.fillRect(0, H - 200, B, 90);
    ctx.strokeStyle = "#94a3b8"; ctx.beginPath(); ctx.moveTo(B / 2, 0); ctx.lineTo(B / 2, H - 60); ctx.stroke();
    ctx.fillStyle = "#f97316"; ctx.beginPath(); ctx.arc(bal.x, bal.y, bal.r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#1b1f2a"; ctx.font = "bold 18px system-ui, sans-serif";
    ctx.fillText("Rally " + rally + "   Missers " + fouten + "/3", 16, 30);
    if (rally >= 15) { klaar = true; Speelhal.klaar({ score: rally * 50, zetten: rally, gewonnen: true, detail: "rally van " + rally }); return; }
    raf = requestAnimationFrame(lus);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();