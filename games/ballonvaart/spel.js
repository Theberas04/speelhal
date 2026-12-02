(function () {
  "use strict";
  // Ballonvaart: blijf zweven en ontwijk de vogels. Hoe langer, hoe beter.
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Beweeg omhoog/omlaag met de pijltjes of de muis; ontwijk de vogels.";
  vlak.appendChild(klad);

  var y, vogels, raf, tik, klaar, muisY = null;

  function nieuw() {
    y = H / 2; vogels = []; raf = 0; tik = 0; klaar = false; muisY = null;
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  var toetsen = {};
  document.addEventListener("keydown", function (e) { toetsen[e.key.toLowerCase()] = true; });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });
  function wijs(e) {
    var r = c.getBoundingClientRect();
    var cy = e.touches ? e.touches[0].clientY : e.clientY;
    muisY = (cy - r.top) * (H / r.height);
  }
  c.addEventListener("mousemove", wijs);
  c.addEventListener("touchmove", function (e) { wijs(e); e.preventDefault(); }, { passive: false });

  function lus() {
    if (klaar) return;
    tik++;
    if (muisY !== null) y += (muisY - y) * 0.15;
    if (toetsen["arrowup"] || toetsen["w"]) y -= 6;
    if (toetsen["arrowdown"] || toetsen["s"]) y += 6;
    if (y < 40) y = 40; if (y > H - 40) y = H - 40;
    if (tik % 60 === 0) vogels.push({ x: B + 20, y: 40 + Math.random() * (H - 80), vx: -(3 + Math.random() * 2) });
    for (var i = vogels.length - 1; i >= 0; i--) {
      var v = vogels[i]; v.x += v.vx;
      if (v.x < -30) { vogels.splice(i, 1); continue; }
      if (Math.abs(v.x - 120) < 30 && Math.abs(v.y - y) < 30) {
        klaar = true; Speelhal.klaar({ score: Math.floor(tik / 62) * 10, tijdMs: tik * 16, zetten: tik, gewonnen: false, detail: "tegen een vogel gevlogen" }); return;
      }
    }
    ctx.fillStyle = "#bae6fd"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#84cc16"; ctx.fillRect(0, H - 30, B, 30);
    for (var j = 0; j < vogels.length; j++) {
      var vg = vogels[j]; ctx.fillStyle = "#1b1f2a";
      ctx.beginPath(); ctx.moveTo(vg.x - 14, vg.y); ctx.lineTo(vg.x, vg.y - 8); ctx.lineTo(vg.x + 14, vg.y); ctx.stroke();
      ctx.beginPath(); ctx.arc(vg.x, vg.y, 4, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.arc(120, y, 22, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f6c453"; ctx.fillRect(112, y + 20, 16, 12);
    ctx.strokeStyle = "#7c3aed"; ctx.beginPath(); ctx.moveTo(120, y - 22); ctx.lineTo(100, y - 60); ctx.moveTo(120, y - 22); ctx.lineTo(140, y - 60); ctx.stroke();
    ctx.fillStyle = "#1b1f2a"; ctx.font = "bold 18px system-ui, sans-serif";
    ctx.fillText("Tijd " + Math.floor(tik / 62) + " s", 16, 30);
    raf = requestAnimationFrame(lus);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();