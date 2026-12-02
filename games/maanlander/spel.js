// Maanlander: land de maanlander zachtjes.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 480, H = 380, GROND = H - 36;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Pijltjes sturen, omhoog of de spatie is de motor. Raak het groene platform zachtjes.";
  vlak.appendChild(klad);

  var lander, pad, brandstof, klaar, raf = 0, laatste = 0, toetsen, stuw;

  function nieuw() {
    lander = { x: B / 2, y: 40, vx: 0.6, vy: 0.2 };
    pad = { x: 150, w: 160 };
    brandstof = 100; klaar = false; laatste = 0; toetsen = {}; stuw = false;
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }

  function loop(ts) {
    if (klaar) return;
    if (!laatste) laatste = ts;
    var dt = Math.min(40, ts - laatste) / 16.67; laatste = ts;
    stap(dt);
    if (klaar) return;
    teken();
    raf = requestAnimationFrame(loop);
  }

  function stap(dt) {
    stuw = false;
    if ((toetsen["arrowup"] || toetsen[" "] || toetsen["w"]) && brandstof > 0) { lander.vy -= 0.16 * dt; brandstof -= 0.7 * dt; stuw = true; }
    if ((toetsen["arrowleft"] || toetsen["a"]) && brandstof > 0) { lander.vx -= 0.05 * dt; brandstof -= 0.25 * dt; }
    if ((toetsen["arrowright"] || toetsen["d"]) && brandstof > 0) { lander.vx += 0.05 * dt; brandstof -= 0.25 * dt; }
    lander.vy += 0.05 * dt;
    lander.vx = Math.max(-2, Math.min(2, lander.vx));
    lander.x += lander.vx * dt; lander.y += lander.vy * dt;
    if (lander.x < 14) { lander.x = 14; lander.vx = Math.abs(lander.vx) * 0.5; }
    if (lander.x > B - 14) { lander.x = B - 14; lander.vx = -Math.abs(lander.vx) * 0.5; }
    if (brandstof < 0) brandstof = 0;
    if (lander.y >= GROND - 12) {
      lander.y = GROND - 12;
      var opPad = lander.x > pad.x && lander.x < pad.x + pad.w;
      var zacht = Math.abs(lander.vy) < 0.8 && Math.abs(lander.vx) < 0.7;
      einde(opPad && zacht);
    }
    Speelhal.bezig(Math.max(0, Math.round(brandstof)));
  }
  function einde(gewonnen) {
    klaar = true; cancelAnimationFrame(raf);
    Speelhal.klaar({ score: gewonnen ? Math.round(brandstof) + 60 : 0, gewonnen: gewonnen, detail: gewonnen ? "zachte landing" : "neergestort" });
  }

  function teken() {
    stift.fillStyle = "#0b0f18"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#1b2740"; stift.fillRect(0, GROND, B, H - GROND);
    stift.fillStyle = "#22c55e"; stift.fillRect(pad.x, GROND - 6, pad.w, 8);
    stift.save(); stift.translate(lander.x, lander.y); stift.rotate(lander.vx * 0.2);
    stift.fillStyle = "#dfe6ee"; stift.beginPath(); stift.moveTo(0, -12); stift.lineTo(12, 10); stift.lineTo(-12, 10); stift.closePath(); stift.fill();
    stift.strokeStyle = "#9aa7b8"; stift.lineWidth = 3; stift.beginPath(); stift.moveTo(-10, 12); stift.lineTo(-14, 24); stift.moveTo(10, 12); stift.lineTo(14, 24); stift.stroke();
    stift.restore();
    if (stuw) { stift.fillStyle = "#f4a51c"; stift.beginPath(); stift.moveTo(lander.x - 5, lander.y + 12); stift.lineTo(lander.x + 5, lander.y + 12); stift.lineTo(lander.x, lander.y + 26); stift.closePath(); stift.fill(); }
    stift.fillStyle = "#9aa7b8"; stift.font = "15px system-ui, sans-serif";
    stift.fillText("Brandstof " + Math.max(0, Math.round(brandstof)) + "   Snelheid " + Math.abs(lander.vy).toFixed(1), 12, 22);
  }

  document.addEventListener("keydown", function (e) { toetsen[e.key.toLowerCase()] = true; });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });
  function punt(e) { var r = doek.getBoundingClientRect(); var p = e.touches ? e.touches[0] : e; return { x: (p.clientX - r.left) * B / r.width, y: (p.clientY - r.top) * H / r.height }; }
  var vasthouden = null;
  doek.addEventListener("pointerdown", function (e) { vasthouden = punt(e); });
  doek.addEventListener("pointermove", function (e) {
    if (!vasthouden) return;
    var q = punt(e);
    toetsen["arrowleft"] = q.x < vasthouden.x - 14 && vasthouden.y > 24;
    toetsen["arrowright"] = q.x > vasthouden.x + 14 && vasthouden.y > 24;
    toetsen[" "] = vasthouden.y <= 24;
  });
  doek.addEventListener("pointerup", function () { vasthouden = null; toetsen[" "] = false; toetsen["arrowleft"] = false; toetsen["arrowright"] = false; });
  doek.addEventListener("pointercancel", function () { vasthouden = null; toetsen[" "] = false; toetsen["arrowleft"] = false; toetsen["arrowright"] = false; });
  doek.addEventListener("pointerdown", function () { if (vasthouden && vasthouden.y <= 24) toetsen[" "] = true; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
