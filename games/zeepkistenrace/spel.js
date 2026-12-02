(function () {
  "use strict";
  // Zeepkistenrace: bergaf, bochtjes nemen.
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Stuur links/rechts met de pijltjes of de muis en blijf op de baan.";
  vlak.appendChild(klad);

  var x, voortgang, L = 3200, raf, klaar, tik, booschap, muisX = null;

  function nieuw() {
    x = B / 2; voortgang = 0; raf = 0; klaar = false; tik = 0; booschap = ""; muisX = null;
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  var toetsen = {};
  document.addEventListener("keydown", function (e) { toetsen[e.key.toLowerCase()] = true; });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });
  function wijs(e) {
    var r = c.getBoundingClientRect();
    var cx = e.touches ? e.touches[0].clientX : e.clientX;
    muisX = (cx - r.left) * (B / r.width);
  }
  c.addEventListener("mousemove", wijs);
  c.addEventListener("touchmove", function (e) { wijs(e); e.preventDefault(); }, { passive: false });

  function midden(p) { return B / 2 + Math.sin(p / 190) * 150; }

  function lus() {
    if (klaar) return;
    tik++;
    if (muisX !== null) x += (muisX - x) * 0.16;
    if (toetsen["arrowleft"] || toetsen["a"]) x -= 6;
    if (toetsen["arrowright"] || toetsen["d"]) x += 6;
    var m = midden(voortgang), af = Math.abs(x - m);
    var vaart = af > 46 ? 5 : af > 30 ? 11 : 18;
    voortgang += vaart;
    if (x < m - 80) x = m - 80; if (x > m + 80) x = m + 80;

    ctx.fillStyle = "#d7f0d0"; ctx.fillRect(0, 0, B, H);
    ctx.strokeStyle = "#8b6b4a"; ctx.lineWidth = 60;
    ctx.beginPath();
    for (var s = 0; s <= H; s += 16) { var px = midden(voortgang + (H - s) * 0.4); if (s === 0) ctx.moveTo(px, s); else ctx.lineTo(px, s); }
    ctx.stroke();
    ctx.strokeStyle = "#b45309"; ctx.lineWidth = 3;
    ctx.beginPath();
    for (var t = 0; t <= H; t += 16) { var xv = midden(voortgang + (H - t) * 0.4) + 30; if (t === 0) ctx.moveTo(xv, t); else ctx.lineTo(xv, t); }
    ctx.stroke();
    ctx.beginPath();
    for (var u = 0; u <= H; u += 16) { var xu = midden(voortgang + (H - u) * 0.4) - 30; if (u === 0) ctx.moveTo(xu, u); else ctx.lineTo(xu, u); }
    ctx.stroke();
    ctx.fillStyle = "#dc2626"; ctx.fillRect(x - 16, H - 90, 32, 22);
    ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.arc(x - 8, H - 66, 7, 0, Math.PI * 2); ctx.arc(x + 8, H - 66, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#1b1f2a"; ctx.font = "bold 18px system-ui, sans-serif";
    ctx.fillText("Voortgang " + Math.min(100, Math.round(voortgang / L * 100)) + "%", 16, 30);
    if (voortgang >= L) { klaar = true; Speelhal.klaar({ score: tik * 16, tijdMs: tik * 16, zetten: tik, gewonnen: true, detail: "naar beneden in " + (tik * 16 / 1000).toFixed(1) + " s" }); return; }
    raf = requestAnimationFrame(lus);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();