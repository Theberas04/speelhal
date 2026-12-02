(function () {
  "use strict";
  // Rodelen: snel de baan af, blijf in het midden.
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

  var x, voortgang, L = 3600, raf, tik, klaar, muisX = null, schok;

  function nieuw() {
    x = B / 2; voortgang = 0; tik = 0; klaar = false; muisX = null; schok = 0;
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

  function center(p) { return B / 2 + Math.sin(p / 220) * 180; }

  function lus() {
    if (klaar) return;
    tik++;
    if (muisX !== null) x += (muisX - x) * 0.15;
    if (toetsen["arrowleft"] || toetsen["a"]) x -= 6;
    if (toetsen["arrowright"] || toetsen["d"]) x += 6;
    var mid = center(voortgang);
    var af = Math.abs(x - mid);
    var vaart = af > 40 ? 6 : af > 26 ? 10 : 16;
    voortgang += vaart;
    if (af > 70) { schok = 12; }
    if (schok > 0) schok--;
    if (x < mid - 90) x = mid - 90;
    if (x > mid + 90) x = mid + 90;

    // teken baan
    ctx.fillStyle = "#eaf4ff"; ctx.fillRect(0, 0, B, H);
    ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 70;
    ctx.beginPath();
    for (var s = 0; s <= H; s += 20) { var yy = s; var px = center(voortgang - (H - s)); if (s === 0) ctx.moveTo(px, yy); else ctx.lineTo(px, yy); }
    ctx.stroke();
    ctx.strokeStyle = "#64748b"; ctx.lineWidth = 2;
    ctx.beginPath();
    for (var t = 0; t <= H; t += 20) { var yv = t; var xv = center(voortgang - (H - t)) + 35; if (t === 0) ctx.moveTo(xv, yv); else ctx.lineTo(xv, yv); }
    ctx.stroke();
    ctx.beginPath();
    for (var u = 0; u <= H; u += 20) { var yu = u; var xu = center(voortgang - (H - u)) - 35; if (u === 0) ctx.moveTo(xu, yu); else ctx.lineTo(xu, yu); }
    ctx.stroke();
    var hier = center(voortgang - H + H);
    var rodelX = x, rodelY = H - 80 + (schok > 0 ? 3 : 0);
    ctx.fillStyle = schok > 0 ? "#dc2626" : "#2563eb";
    ctx.fillRect(rodelX - 14, rodelY, 28, 16);
    ctx.fillStyle = "#1e293b"; ctx.beginPath(); ctx.arc(rodelX, rodelY - 6, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#1b1f2a"; ctx.font = "bold 18px system-ui, sans-serif";
    ctx.fillText("Voortgang " + Math.min(100, Math.round(voortgang / L * 100)) + "%", 16, 30);
    if (voortgang >= L) { klaar = true; Speelhal.klaar({ score: tik * 16, tijdMs: tik * 16, zetten: tik, gewonnen: true, detail: "baan af in " + (tik * 16 / 1000).toFixed(1) + " s" }); return; }
    raf = requestAnimationFrame(lus);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();