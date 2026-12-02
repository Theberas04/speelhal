// Touw doorknippen: knip het touw zodat het snoepje bij de kikker komt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 400, H = 460;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Sleep over het touw om het door te knippen. Laat het snoepje in de bek van de kikker vallen.";
  vlak.appendChild(klad);

  var anker, L, theta, omega, gesneden, vrij, kikker, klaar, vorige, raf = 0, laatste = 0;

  function nieuw() {
    anker = { x: 150, y: 70 }; L = 150;
    theta = Math.PI * 0.82; omega = 0;
    gesneden = false; vrij = null; klaar = false; vorige = null; laatste = 0;
    kikker = { x: 320, y: 400 };
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }
  function snoepPos() { return { x: anker.x + L * Math.sin(theta), y: anker.y + L * Math.cos(theta) }; }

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
    if (!gesneden) {
      var alpha = -0.012 * Math.sin(theta);
      omega += alpha * dt; omega *= 0.999;
      theta += omega * dt;
    } else if (vrij) {
      vrij.vy += 0.35 * dt;
      vrij.x += vrij.vx * dt; vrij.y += vrij.vy * dt;
      if (raak(vrij, kikker)) return einde(true);
      if (vrij.y > H + 40 || vrij.x < -40 || vrij.x > B + 40) einde(false);
    }
  }
  function raak(p, q) { return (p.x - q.x) * (p.x - q.x) + (p.y - q.y) * (p.y - q.y) < 30 * 30; }
  function einde(gewonnen) {
    klaar = true; cancelAnimationFrame(raf);
    Speelhal.klaar({ score: gewonnen ? 50 : 0, gewonnen: gewonnen, detail: gewonnen ? "in de bek van de kikker" : "naast de kikker" });
  }

  function knip(x1, y1, x2, y2) {
    if (gesneden || klaar) return;
    var p = snoepPos();
    if (kruisen(x1, y1, x2, y2, anker.x, anker.y, p.x, p.y)) {
      gesneden = true;
      vrij = { x: p.x, y: p.y, vx: L * Math.cos(theta) * omega, vy: -L * Math.sin(theta) * omega };
      Speelhal.bezig(50);
    }
  }
  function kruisen(a, b, c, d, e, f, g, h) {
    function kant(px, py, qx, qy, rx, ry) { return (qx - px) * (ry - py) - (qy - py) * (rx - px); }
    var s1 = kant(a, b, c, d, e, f), s2 = kant(a, b, c, d, g, h);
    var s3 = kant(e, f, g, h, a, b), s4 = kant(e, f, g, h, c, d);
    return s1 * s2 < 0 && s3 * s4 < 0;
  }

  function teken() {
    stift.fillStyle = "#dff0ff"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#8a5a2b"; stift.fillRect(anker.x - 30, anker.y - 16, 60, 16);
    var p = snoepPos();
    if (!gesneden) { stift.strokeStyle = "#7a4a1b"; stift.lineWidth = 3; stift.beginPath(); stift.moveTo(anker.x, anker.y); stift.lineTo(p.x, p.y); stift.stroke(); }
    var cx = gesneden && vrij ? vrij.x : p.x, cy = gesneden && vrij ? vrij.y : p.y;
    stift.fillStyle = "#e2374a"; stift.beginPath(); stift.arc(cx, cy, 16, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "rgba(255,255,255,0.5)"; stift.beginPath(); stift.arc(cx - 5, cy - 5, 4, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#3fa34d";
    stift.beginPath(); stift.ellipse(kikker.x, kikker.y, 34, 30, 0, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#fff";
    stift.beginPath(); stift.arc(kikker.x - 12, kikker.y - 12, 9, 0, Math.PI * 2); stift.fill();
    stift.beginPath(); stift.arc(kikker.x + 12, kikker.y - 12, 9, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#111";
    stift.beginPath(); stift.arc(kikker.x - 12, kikker.y - 12, 4, 0, Math.PI * 2); stift.fill();
    stift.beginPath(); stift.arc(kikker.x + 12, kikker.y - 12, 4, 0, Math.PI * 2); stift.fill();
  }

  function punt(e) {
    var r = doek.getBoundingClientRect();
    var q = e.touches ? e.touches[0] : e;
    return { x: (q.clientX - r.left) * B / r.width, y: (q.clientY - r.top) * H / r.height };
  }
  doek.addEventListener("pointerdown", function (e) { vorige = punt(e); });
  doek.addEventListener("pointermove", function (e) {
    if (!vorige) return;
    var q = punt(e);
    knip(vorige.x, vorige.y, q.x, q.y);
    vorige = q;
  });
  doek.addEventListener("pointerup", function () { vorige = null; });
  doek.addEventListener("pointercancel", function () { vorige = null; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
