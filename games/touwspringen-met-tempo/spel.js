(function () {
  "use strict";
  // Touwspringen met tempo: spring op tijd als het touw komt.
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Spatie of klik springt. Raak niet in het touw.";
  vlak.appendChild(klad);

  var hoek, tempo, sprong, hits, klaar, raf, tik, fase;

  function nieuw() {
    hoek = 0; tempo = 0.08; sprong = 0; hits = 0; klaar = false; tik = 0; fase = "omlaag";
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  function spring() { if (!klaar && sprong <= 0 && fase === "bij") { hits++; sprong = 26; tempo = Math.min(0.2, tempo + 0.004); Speelhal.bezig(hits * 10); } else if (!klaar && fase === "bij") { klaar = true; Speelhal.klaar({ score: hits * 10, zetten: hits, gewonnen: false, detail: "in het touw gestruikeld" }); } }
  c.addEventListener("click", spring);
  c.addEventListener("touchstart", function (e) { spring(); e.preventDefault(); }, { passive: false });
  document.addEventListener("keydown", function (e) { if (e.key === " ") spring(); });

  function lus() {
    if (klaar) return;
    tik++;
    hoek += tempo;
    var bij = hoek % (Math.PI * 2);
    fase = (bij > Math.PI * 1.3 && bij < Math.PI * 1.95) ? "bij" : "vrij";
    if (fase === "bij" && tik % 90 === 0) { }
    if (sprong > 0) sprong--;

    ctx.fillStyle = "#bae6fd"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#84cc16"; ctx.fillRect(0, H - 40, B, 40);
    // touw
    var rx = B / 2, handen = H - 60;
    var touwY = H - 60 - Math.cos(hoek) * 130;
    ctx.strokeStyle = "#7c3aed"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(rx - 160, handen); ctx.quadraticCurveTo(rx, touwY * 1.4 - handen * 0.4, rx + 160, handen); ctx.stroke();
    // springer
    var py = H - 70 - sprong * 3;
    ctx.fillStyle = "#2563eb"; ctx.fillRect(rx - 14, py - 30, 28, 46);
    ctx.fillStyle = "#1e293b"; ctx.beginPath(); ctx.arc(rx, py - 40, 14, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#1b1f2a"; ctx.font = "bold 18px system-ui, sans-serif";
    ctx.fillText("Sprongen: " + hits + "   Tempo " + (tempo * 10).toFixed(1), 16, 30);
    raf = requestAnimationFrame(lus);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();