// BMX-parcours: spring over de heuvels naar de eindstreep.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 480, H = 360;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");

  var DOEL = 2200, grond = H - 60;
  var fietser, afstand, heuvels, klaar, raf = 0, laatste = 0, startTijd = 0, teller = 0, sprong = false;
  var toetsen = {};

  function nieuw() {
    fietser = { x: 70, y: grond - 24, vy: 0, opGrond: true };
    afstand = 0; heuvels = []; klaar = false; laatste = 0; teller = 0; sprong = false;
    startTijd = performance.now();
    for (var i = 0; i < 4; i++) heuvels.push({ schermX: 480 + i * 240, w: 26 });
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
    var vaart = 4.2;
    afstand += vaart * dt;
    heuvels.forEach(function (h) { h.schermX -= vaart * dt; });
    heuvels = heuvels.filter(function (h) { return h.schermX > -60; });
    teller += dt;
    if (teller > 80) {
      teller = 0;
      heuvels.push({ schermX: 500, w: 24 + Math.random() * 8 });
    }
    sprong = (toetsen[" "] || toetsen["arrowup"] || toetsen["w"]);
    if (sprong && fietser.opGrond) { fietser.vy = -7.5; fietser.opGrond = false; }
    if (!fietser.opGrond) {
      fietser.vy += 0.42 * dt;
      fietser.y += fietser.vy * dt;
      if (fietser.y >= grond - 24) { fietser.y = grond - 24; fietser.vy = 0; fietser.opGrond = true; }
    }
    var bord = { x: fietser.x - 12, y: fietser.y, w: 24, h: 24 };
    for (var i = 0; i < heuvels.length; i++) {
      var h = heuvels[i];
      if (bord.x < h.schermX + h.w && bord.x + bord.w > h.schermX && bord.y + bord.h > grond - 30 && bord.y + bord.h < grond + 6) {
        einde(false); return;
      }
    }
    if (afstand >= DOEL) einde(true);
    Speelhal.bezig(Math.round(afstand));
  }

  function einde(gewonnen) {
    klaar = true;
    cancelAnimationFrame(raf);
    Speelhal.klaar({ score: Math.round(afstand), tijdMs: Math.round(performance.now() - startTijd), gewonnen: gewonnen, detail: gewonnen ? "eindstreep gehaald" : "tegen een heuvel" });
  }

  function teken() {
    stift.fillStyle = "#0e1117"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#1e293b"; stift.fillRect(0, grond, B, H - grond);
    heuvels.forEach(function (h) { stift.fillStyle = "#f97316"; stift.fillRect(h.schermX, grond - 26, h.w, 26); });
    stift.fillStyle = "#22c55e";
    var finishX = DOEL - afstand + fietser.x;
    if (finishX < B) stift.fillRect(finishX, grond - 90, 6, 90);
    stift.fillStyle = "#e2e8f0";
    stift.beginPath(); stift.arc(fietser.x, fietser.y + 6, 9, 0, Math.PI * 2); stift.fill();
    stift.beginPath(); stift.arc(fietser.x + 12, fietser.y + 18, 8, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#94a3b8";
    stift.font = "14px system-ui, sans-serif";
    stift.fillText("Spatie om te springen   " + Math.round(afstand) + " / " + DOEL + " m", 12, 22);
  }

  document.addEventListener("keydown", function (e) { toetsen[e.key.toLowerCase()] = true; });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });
  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); toetsen[" "] = true; });
  doek.addEventListener("pointerup", function () { toetsen[" "] = false; });
  doek.addEventListener("pointercancel", function () { toetsen[" "] = false; });
  window.spelOpnieuw = nieuw;
  nieuw();
})();