(function () {
  "use strict";
  // Squash: de muur kaatst de bal terug; houd de rally vol.
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Beweeg met de pijltjes of de muis en houd de bal in het spel.";
  vlak.appendChild(klad);

  var py, bal, rally, beste, klaar, raf, tik, muisY = null;

  function nieuw() {
    py = H / 2; bal = { x: B / 2, y: H / 2, vx: 5, vy: 3 };
    rally = 0; beste = 0; klaar = false; tik = 0; muisY = null;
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
    if (muisY !== null) py += (muisY - py) * 0.4;
    if (toetsen["arrowup"] || toetsen["w"]) py -= 8;
    if (toetsen["arrowdown"] || toetsen["s"]) py += 8;
    py = Math.max(30, Math.min(H - 30, py));

    bal.x += bal.vx; bal.y += bal.vy;
    if (bal.y < 12 || bal.y > H - 12) bal.vy = -bal.vy;
    if (bal.x > B - 12) { bal.x = B - 12; bal.vx = -Math.abs(bal.vx) * 1.02; }
    if (bal.vx < 0 && bal.x - 8 < 40 && bal.x + 8 > 30 && Math.abs(bal.y - py) < 44) {
      bal.x = 40; bal.vx = Math.abs(bal.vx) * 1.05; bal.vy += (bal.y - py) * 0.06;
      rally++; if (rally > beste) beste = rally;
      Speelhal.bezig(rally * 50);
    }
    if (bal.x < -20) { klaar = true; Speelhal.klaar({ score: beste * 50, zetten: tik, gewonnen: false, detail: "bal gemist na rally van " + rally }); return; }

    ctx.fillStyle = "#eaf4ff"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#94a3b8"; ctx.fillRect(B - 24, 0, 24, H);
    ctx.fillStyle = "#2563eb"; ctx.fillRect(20, py - 40, 12, 80);
    ctx.fillStyle = "#1b1f2a"; ctx.beginPath(); ctx.arc(bal.x, bal.y, 8, 0, Math.PI * 2); ctx.fill();
    ctx.font = "bold 18px system-ui, sans-serif";
    ctx.fillText("Rally " + rally + "   Beste " + beste, 16, 30);
    if (rally >= 20) { klaar = true; Speelhal.klaar({ score: beste * 50, zetten: tik, gewonnen: true, detail: "rally van " + rally }); return; }
    raf = requestAnimationFrame(lus);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();