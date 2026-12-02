(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Spatie of klik schiet op de plek van het vizier. Mik waar de keeper niet staat.";
  vlak.appendChild(klad);

  var NAAM = "Voetbal", SPORT = "voetbal";
  var doelX0 = 150, doelX1 = 490, doelY = 90, doelH = 150, zones = 5;
  var vizier, vizRichting, keeper, keeperRichting, keeperTik, doelpunten, pogingen, fase, klaar, raf, tik, laatste;

  function nieuw() {
    vizier = 0; vizRichting = 1; keeper = 2; keeperRichting = 1; keeperTik = 0;
    doelpunten = 0; pogingen = 10; fase = "klaar"; klaar = false; tik = 0; laatste = "";
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  function schiet() {
    if (klaar || fase !== "klaar") return;
    fase = "klaar-moment"; laatste = "";
    if (keeper !== vizier) { doelpunten++; laatste = "doelpunt!"; } else { laatste = "gepakt"; }
    fase = "pauze"; setTimeout(function () {
      if (klaar) return;
      pogingen--;
      if (pogingen <= 0) {
        klaar = true;
        Speelhal.klaar({ score: doelpunten * 100, zetten: 10 - pogingen, gewonnen: doelpunten >= 5, detail: doelpunten + " van 10 gescoord" });
      } else { fase = "klaar"; }
    }, 500);
    Speelhal.bezig(doelpunten * 100);
  }
  c.addEventListener("click", schiet);
  c.addEventListener("touchstart", function (e) { schiet(); e.preventDefault(); }, { passive: false });
  document.addEventListener("keydown", function (e) { if (e.key === " ") schiet(); });

  function lus() {
    if (klaar) return;
    tik++;
    if (fase === "klaar") {
      vizier += 0.06 * vizRichting;
      if (vizier > zones - 1 || vizier < 0) { vizRichting = -vizRichting; vizier = Math.max(0, Math.min(zones - 1, vizier)); }
      keeperTik--;
      if (keeperTik <= 0) { keeperRichting = Math.random() < 0.5 ? -1 : 1; keeperTik = 30 + Math.random() * 40; }
      keeper += keeperRichting * 0.04;
      if (keeper < 0) { keeper = 0; keeperRichting = 1; }
      if (keeper > zones - 1) { keeper = zones - 1; keeperRichting = -1; }
    }
    var zw = (doelX1 - doelX0) / zones;
    ctx.fillStyle = "#eaf4ff"; ctx.fillRect(0, 0, B, H);
    // veld
    ctx.fillStyle = SPORT === "ijs" ? "#dbeafe" : "#bbf7d0";
    ctx.fillRect(80, doelY + doelH, B - 160, H - doelY - doelH - 40);
    // doel
    ctx.strokeStyle = "#1b1f2a"; ctx.lineWidth = 4;
    ctx.strokeRect(doelX0, doelY, doelX1 - doelX0, doelH);
    ctx.fillStyle = "rgba(255,255,255,.5)"; ctx.fillRect(doelX0, doelY, doelX1 - doelX0, doelH);
    // keeper
    var kx = doelX0 + (keeper + 0.5) * zw;
    ctx.fillStyle = SPORT === "ijs" ? "#0ea5e9" : "#f59e0b";
    ctx.fillRect(kx - 18, doelY + doelH - 70, 36, 70);
    ctx.fillStyle = "#1e293b"; ctx.fillRect(kx - 12, doelY + doelH - 96, 24, 26);
    if (SPORT === "ijs") { ctx.fillStyle = "#334155"; ctx.fillRect(kx + 12, doelY + 40, 6, 60); }
    else { ctx.fillStyle = "#374151"; ctx.fillRect(kx - 14, doelY + 34, 28, 8); ctx.fillRect(kx - 4, doelY + 34, 8, 34); }
    // vizier
    if (fase === "klaar") {
      var vx = doelX0 + (vizier + 0.5) * zw;
      ctx.strokeStyle = "#dc2626"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(vx, doelY + doelH - 30, 16, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(vx - 24, doelY + doelH - 30); ctx.lineTo(vx + 24, doelY + doelH - 30); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(vx, doelY + doelH - 54); ctx.lineTo(vx, doelY + doelH - 6); ctx.stroke();
    }
    ctx.fillStyle = "#1b1f2a"; ctx.font = "bold 18px system-ui, sans-serif";
    ctx.fillText(NAAM + " — " + doelpunten + " van " + (10 - pogingen) + " gescoord", 16, 30);
    if (laatste) { ctx.fillStyle = laatste === "doelpunt!" ? "#0f9d58" : "#dc2626"; ctx.fillText(laatste, 16, 54); }
    raf = requestAnimationFrame(lus);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();