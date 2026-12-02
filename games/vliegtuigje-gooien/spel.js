(function () {
  "use strict";
  // Vliegtuigje gooien: mik, zet kracht vast en laat hem zo ver mogelijk glijden.
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Spatie of klik: richting, dan kracht. Hoe verder, hoe beter.";
  vlak.appendChild(klad);

  var vlieg, fase, hoek, hoekRichting, kracht, krachtRichting, beste, worpen, klaar, raf, tik, startX;

  function nieuw() {
    vlieg = null; fase = "richten"; hoek = 40; hoekRichting = 1; kracht = 0; krachtRichting = 1;
    beste = 0; worpen = 3; klaar = false; tik = 0; startX = 70;
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  function actie() {
    if (klaar || vlieg) return;
    if (fase === "richten") fase = "kracht";
    else if (fase === "kracht") {
      var rad = hoek * Math.PI / 180, v = 5 + kracht * 0.2;
      vlieg = { x: startX, y: 320, vx: Math.cos(rad) * v, vy: -Math.sin(rad) * v };
      fase = "richten"; kracht = 0; krachtRichting = 1;
    }
  }
  c.addEventListener("click", actie);
  c.addEventListener("touchstart", function (e) { actie(); e.preventDefault(); }, { passive: false });
  document.addEventListener("keydown", function (e) {
    if (e.key === " ") actie();
    if (fase === "richten" && (e.key === "ArrowUp")) hoek = Math.min(80, hoek + 4);
    if (fase === "richten" && (e.key === "ArrowDown")) hoek = Math.max(15, hoek - 4);
  });

  function lus() {
    if (klaar) return;
    tik++;
    if (!vlieg && fase === "richten") { hoek += 1 * hoekRichting; if (hoek > 70 || hoek < 20) hoekRichting = -hoekRichting; }
    if (!vlieg && fase === "kracht") { kracht += 2.4 * krachtRichting; if (kracht > 100 || kracht < 0) krachtRichting = -krachtRichting; }
    if (vlieg) {
      vlieg.vy += 0.05; vlieg.vx *= 0.995;
      vlieg.x += vlieg.vx; vlieg.y += vlieg.vy;
      if (vlieg.y > 360) { vlieg.y = 360; vlieg.vy = 0; vlieg.vx *= 0.8; }
      if (Math.abs(vlieg.vx) < 0.2) { eindigWorp(); }
    }
    ctx.fillStyle = "#bae6fd"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#84cc16"; ctx.fillRect(0, 360, B, H - 360);
    if (vlieg) {
      ctx.fillStyle = "#f8fafc";
      ctx.beginPath(); ctx.moveTo(vlieg.x, vlieg.y); ctx.lineTo(vlieg.x - 16, vlieg.y - 8); ctx.lineTo(vlieg.x - 16, vlieg.y + 8); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#334155"; ctx.stroke();
    }
    ctx.fillStyle = "#1b1f2a"; ctx.font = "bold 18px system-ui, sans-serif";
    ctx.fillText("Verste worp " + Math.round(beste) + " m   Worpen over " + worpen, 16, 30);
    raf = requestAnimationFrame(lus);
  }
  function eindigWorp() {
    var afstand = (vlieg.x - startX) / 4;
    if (afstand > beste) beste = afstand;
    Speelhal.bezig(Math.round(beste));
    vlieg = null; worpen--;
    if (worpen <= 0) { klaar = true; Speelhal.klaar({ score: Math.round(beste), zetten: 3, gewonnen: beste >= 100, detail: "verste worp " + Math.round(beste) + " meter" }); }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();