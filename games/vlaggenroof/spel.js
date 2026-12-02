// Vlaggenroof: pak de vlag boven en kom terug naar de basis.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 480, H = 360;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  doek.style.touchAction = "none";
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");

  var speler, heeft, vijanden, klaar, raf = 0, laatste = 0, startTijd = 0, tikken = 0;
  var toetsen = {};
  var sleep = { actief: false, x: 0, y: 0 };

  function nieuw() {
    speler = { x: B / 2 - 12, y: H - 50, b: 24, h: 24 };
    heeft = false; klaar = false; laatste = 0;
    vijanden = [
      { x: 40, y: 120, w: 70, h: 16, dx: 1.7 },
      { x: 330, y: 170, w: 70, h: 16, dx: -1.4 },
      { x: 120, y: 220, w: 70, h: 16, dx: 1.1 }
    ];
    startTijd = performance.now();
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
    var s = 4.1 * dt;
    if (toetsen["arrowleft"] || toetsen["a"]) speler.x -= s;
    if (toetsen["arrowright"] || toetsen["d"]) speler.x += s;
    if (toetsen["arrowup"] || toetsen["w"]) speler.y -= s;
    if (toetsen["arrowdown"] || toetsen["s"]) speler.y += s;
    if (sleep.actief) {
      speler.x += Math.max(-s, Math.min(s, sleep.x - speler.b / 2 - speler.x));
      speler.y += Math.max(-s, Math.min(s, sleep.y - speler.h / 2 - speler.y));
    }
    speler.x = Math.max(0, Math.min(B - speler.b, speler.x));
    speler.y = Math.max(0, Math.min(H - speler.h, speler.y));

    vijanden.forEach(function (v) {
      v.x += v.dx * dt;
      if (v.x < 0) { v.x = 0; v.dx *= -1; }
      if (v.x + v.w > B) { v.x = B - v.w; v.dx *= -1; }
    });

    if (!heeft && speler.y < 60 && Math.abs(speler.x + speler.b / 2 - B / 2) < 40) {
      heeft = true; Speelhal.bezig(1);
    }
    if (heeft && speler.y + speler.h > H - 40) { einde(true); return; }
    for (var i = 0; i < vijanden.length; i++) {
      var v = vijanden[i];
      if (speler.x < v.x + v.w && speler.x + speler.b > v.x && speler.y < v.y + v.h && speler.y + speler.h > v.y) { einde(false); return; }
    }
  }

  function einde(gewonnen) {
    klaar = true;
    cancelAnimationFrame(raf);
    Speelhal.klaar({ score: gewonnen ? 1 : 0, tijdMs: Math.round(performance.now() - startTijd), gewonnen: gewonnen, detail: gewonnen ? "vlag binnengebracht" : "afgepakt" });
  }

  function teken() {
    stift.fillStyle = "#0e1117"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#334155"; stift.fillRect(0, H - 38, B, 38);
    stift.fillStyle = "#e2e8f0"; stift.fillRect(B / 2 - 4, 44, 6, 26);
    stift.fillStyle = heeft ? "#64748b" : "#ef4444";
    stift.beginPath(); stift.moveTo(B / 2 + 2, 44); stift.lineTo(B / 2 + 34, 54); stift.lineTo(B / 2 + 2, 64); stift.closePath(); stift.fill();
    vijanden.forEach(function (v) { stift.fillStyle = "#f59e0b"; stift.fillRect(v.x, v.y, v.w, v.h); });
    stift.fillStyle = "#22d3ee";
    stift.beginPath(); stift.arc(speler.x + 12, speler.y + 12, 12, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#94a3b8";
    stift.font = "14px system-ui, sans-serif";
    stift.fillText(heeft ? "Breng de vlag terug naar beneden" : "Pak de vlag boven", 12, 22);
  }

  document.addEventListener("keydown", function (e) { toetsen[e.key.toLowerCase()] = true; });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });
  function punt(e) {
    var r = doek.getBoundingClientRect();
    var p = e.touches ? e.touches[0] : e;
    return { x: (p.clientX - r.left) * B / r.width, y: (p.clientY - r.top) * H / r.height };
  }
  doek.addEventListener("pointerdown", function (e) { var q = punt(e); sleep.actief = true; sleep.x = q.x; sleep.y = q.y; e.preventDefault(); });
  doek.addEventListener("pointermove", function (e) { if (!sleep.actief) return; var q = punt(e); sleep.x = q.x; sleep.y = q.y; });
  doek.addEventListener("pointerup", function () { sleep.actief = false; });
  doek.addEventListener("pointercancel", function () { sleep.actief = false; });
  window.spelOpnieuw = nieuw;
  nieuw();
})();