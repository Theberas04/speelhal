(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Spring met omhoog of spatie over de gaten tussen de daken.";
  vlak.appendChild(klad);
  var toetsen = {};
  document.addEventListener("keydown", function (e) { toetsen[e.key.toLowerCase()] = true; });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });
  var GROND = H - 56;
  var py, vy, opGrond, gaten, afstand, spawn, klaar, raf, tik;
  function nieuw() {
    py = GROND - 38; vy = 0; opGrond = true; gaten = []; afstand = 0; spawn = 90; klaar = false; tik = 0;
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  function spring() { if (opGrond) { vy = -10; opGrond = false; } }
  function lus() {
    if (klaar) return;
    tik++;
    if (toetsen["arrowup"] || toetsen["w"] || toetsen[" "]) spring();
    vy += 0.62; py += vy;
    var snel = 5 + afstand / 2200;
    afstand += snel * 0.12;
    spawn--;
    if (spawn <= 0) { spawn = 80 + Math.floor(Math.random() * 70); gaten.push({ x: B + 10, w: 60 + Math.random() * 50 }); }
    for (var i = gaten.length - 1; i >= 0; i--) {
      var g = gaten[i];
      g.x -= snel;
      if (g.x + g.w < -10) { gaten.splice(i, 1); continue; }
      if (py >= GROND - 38 - 1 && opGrond && 46 < g.x + g.w && 68 > g.x) {
        klaar = true; Speelhal.klaar({ score: Math.round(afstand), zetten: tik, gewonnen: false, detail: "in een gat gevallen" }); return;
      }
      if (!opGrond && 46 < g.x + g.w && 68 > g.x && py > GROND - 20) {
        klaar = true; Speelhal.klaar({ score: Math.round(afstand), zetten: tik, gewonnen: false, detail: "in een gat gevallen" }); return;
      }
    }
    // grond tekenen met gaten
    ctx.fillStyle = "#eaf4ff"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#cbd5e1";
    var stuk = [[0, B]];
    for (var k = 0; k < gaten.length; k++) {
      var ng = [];
      for (var s = 0; s < stuk.length; s++) {
        var a = stuk[s][0], b2 = stuk[s][1];
        if (gaten[k].x > b2 || gaten[k].x + gaten[k].w < a) { ng.push([a, b2]); continue; }
        if (gaten[k].x > a) ng.push([a, gaten[k].x]);
        if (gaten[k].x + gaten[k].w < b2) ng.push([gaten[k].x + gaten[k].w, b2]);
      }
      stuk = ng;
    }
    for (var t = 0; t < stuk.length; t++) ctx.fillRect(stuk[t][0], GROND, stuk[t][1] - stuk[t][0], H - GROND);
    ctx.fillStyle = "#2563eb"; ctx.fillRect(46, py, 22, 38);
    ctx.fillStyle = "#0f9d58"; ctx.fillRect(46, py, 22, 8);
    ctx.fillStyle = "#1b1f2a"; ctx.font = "bold 18px system-ui, sans-serif";
    ctx.fillText(Math.round(afstand) + " m", 16, 28);
    Speelhal.bezig(Math.round(afstand));
    if (afstand >= 1000) { klaar = true; Speelhal.klaar({ score: Math.round(afstand), zetten: tik, gewonnen: true, detail: "1000 meter over de daken" }); return; }
    raf = requestAnimationFrame(lus);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();