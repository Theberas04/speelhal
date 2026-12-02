// Maanlanding: land zachtjes op het platform.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 480, H = 360;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");

  var maan, pad, brandstof, klaar, raf = 0, laatste = 0, startTijd = 0, stuw = false;
  var toetsen = {};

  function nieuw() {
    pad = { x: 170, w: 150 };
    maan = { x: B / 2, y: 30, vy: 0.2, vx: 0.5 };
    brandstof = 100; klaar = false; laatste = 0; startTijd = performance.now();
    Speelhal.bezig(0);
    teken();
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);
  }

  function loop(ts) {
    if (klaar) return;
    if (!laatste) laatste = ts;
    var dt = Math.min(40, ts - laatste) / 16.67;
    laatste = ts;
    stap(dt);
    if (klaar) return;
    teken();
    raf = requestAnimationFrame(loop);
  }

  function stap(dt) {
    stuw = false;
    if ((toetsen["arrowup"] || toetsen["w"] || toetsen[" "]) && brandstof > 0) {
      maan.vy -= 0.14 * dt; brandstof -= 0.6 * dt; stuw = true;
    }
    var zij = 0;
    if ((toetsen["arrowleft"] || toetsen["a"]) && brandstof > 0) { zij = -0.05; brandstof -= 0.2 * dt; }
    if ((toetsen["arrowright"] || toetsen["d"]) && brandstof > 0) { zij = 0.05; brandstof -= 0.2 * dt; }
    maan.vx += zij * dt;
    maan.vy += 0.045 * dt;
    maan.vx = Math.max(-1.8, Math.min(1.8, maan.vx));
    maan.x += maan.vx * dt;
    maan.y += maan.vy * dt;
    if (maan.x < 10) { maan.x = 10; maan.vx *= -0.5; }
    if (maan.x > B - 10) { maan.x = B - 10; maan.vx *= -0.5; }
    if (brandstof < 0) brandstof = 0;
    if (maan.y >= H - 40) {
      var opPad = maan.x > pad.x && maan.x < pad.x + pad.w;
      var zacht = Math.abs(maan.vy) < 0.9 && Math.abs(maan.vx) < 0.7;
      maan.y = H - 40;
      einde(opPad && zacht);
      return;
    }
    Speelhal.bezig(Math.max(0, Math.round(brandstof)));
  }

  function einde(gewonnen) {
    klaar = true;
    cancelAnimationFrame(raf);
    var punt = gewonnen ? Math.round(brandstof) + 50 : 0;
    Speelhal.klaar({ score: punt, tijdMs: Math.round(performance.now() - startTijd), gewonnen: gewonnen,
      detail: gewonnen ? "zachte landing op het platform" : "neergestort" });
  }

  function teken() {
    stift.fillStyle = "#0e1117"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#1e293b"; stift.fillRect(0, H - 30, B, 30);
    stift.fillStyle = "#22c55e"; stift.fillRect(pad.x, H - 34, pad.w, 8);
    // lander
    stift.fillStyle = "#e2e8f0";
    stift.beginPath();
    stift.moveTo(maan.x, maan.y - 10);
    stift.lineTo(maan.x + 10, maan.y + 10);
    stift.lineTo(maan.x - 10, maan.y + 10);
    stift.closePath(); stift.fill();
    stift.fillStyle = "#94a3b8";
    stift.fillRect(maan.x - 12, maan.y + 10, 4, 8);
    stift.fillRect(maan.x + 8, maan.y + 10, 4, 8);
    if (stuw) { stift.fillStyle = "#f59e0b"; stift.beginPath(); stift.moveTo(maan.x - 5, maan.y + 12); stift.lineTo(maan.x + 5, maan.y + 12); stift.lineTo(maan.x, maan.y + 24); stift.closePath(); stift.fill(); }
    stift.fillStyle = "#94a3b8";
    stift.font = "14px system-ui, sans-serif";
    stift.fillText("Brandstof: " + Math.max(0, Math.round(brandstof)) + "   Pijltjes om te sturen, omhoog voor de motor", 12, 22);
  }

  document.addEventListener("keydown", function (e) { toetsen[e.key.toLowerCase()] = true; });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });
  function punt(e) {
    var r = doek.getBoundingClientRect();
    var p = e.touches ? e.touches[0] : e;
    return { x: (p.clientX - r.left) * B / r.width, y: (p.clientY - r.top) * H / r.height };
  }
  doek.addEventListener("pointerdown", function (e) {
    var q = punt(e); e.preventDefault();
    if (q.y < maan.y - 6) toetsen["arrowup"] = true;
    else if (q.x < maan.x - 14) toetsen["arrowleft"] = true;
    else if (q.x > maan.x + 14) toetsen["arrowright"] = true;
  });
  doek.addEventListener("pointerup", function () { toetsen["arrowup"] = false; toetsen["arrowleft"] = false; toetsen["arrowright"] = false; });
  doek.addEventListener("pointercancel", function () { toetsen["arrowup"] = false; toetsen["arrowleft"] = false; toetsen["arrowright"] = false; });
  window.spelOpnieuw = nieuw;
  nieuw();
})();