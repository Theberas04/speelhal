// Lava ontwijken: blijf van de gloeiende vloer af.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var cv = document.createElement("canvas");
  cv.width = 360; cv.height = 480;
  cv.style.cssText = "touch-action:none;max-width:100%";
  vlak.appendChild(cv);
  var ctx = cv.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  var platforms, speler, lavaY, lavaSnelheid, score, klaar, eindeGemeld, laatste, verstreken, opGrond;
  var loopGestart = false;

  function nieuw() {
    platforms = [
      { x: 20, y: 420, w: 120, h: 14 },
      { x: 200, y: 370, w: 120, h: 14 },
      { x: 50, y: 290, w: 120, h: 14 },
      { x: 210, y: 220, w: 110, h: 14 },
      { x: 40, y: 150, w: 110, h: 14 }
    ];
    speler = { x: 50, y: 420 - 32, w: 30, h: 32, vx: 0, vy: 0 };
    lavaY = 480; lavaSnelheid = 0.4; score = 0; klaar = false; eindeGemeld = false;
    laatste = 0; verstreken = 0; opGrond = true;
    Speelhal.bezig(0);
    klad.textContent = "Tik of druk op de pijl omhoog om te springen. Blijf boven de lava.";
    if (!loopGestart) { loopGestart = true; requestAnimationFrame(stap); }
    teken();
  }

  function spring() { if (!klaar && opGrond) { speler.vy = -10; opGrond = false; } }

  function stap(ts) {
    var dt = laatste ? (ts - laatste) / 16.7 : 1;
    laatste = ts;
    if (dt > 3) dt = 3;
    if (!klaar) {
      verstreken += dt / 60;
      score = Math.floor(verstreken * 10);
      Speelhal.bezig(score);
      lavaY -= lavaSnelheid * dt;
      lavaSnelheid += 0.002 * dt;
      speler.vy += 0.55 * dt;
      speler.y += speler.vy * dt;
      var x = speler.x + speler.w / 2;
      opGrond = false;
      if (speler.vy >= 0) {
        platforms.forEach(function (p) {
          if (x > p.x && x < p.x + p.w && speler.y + speler.h > p.y && speler.y + speler.h < p.y + p.h + 16) {
            speler.y = p.y - speler.h; speler.vy = 0; opGrond = true;
          }
        });
      }
      if (speler.x < 0) speler.x = 0;
      if (speler.x > 360 - speler.w) speler.x = 360 - speler.w;
      if (speler.y + speler.h > lavaY) einde();
    }
    teken();
    requestAnimationFrame(stap);
  }

  function einde() {
    if (eindeGemeld) return;
    eindeGemeld = true; klaar = true;
    klad.textContent = "De lava kreeg je. Score " + score + ".";
    Speelhal.klaar({ score: score, tijdMs: verstreken * 1000, gewonnen: score > 0, detail: score + " punten" });
  }

  function teken() {
    ctx.fillStyle = "#eef2f8"; ctx.fillRect(0, 0, 360, 480);
    ctx.fillStyle = "#7c3aed";
    platforms.forEach(function (p) { ctx.fillRect(p.x, p.y, p.w, p.h); });
    ctx.fillStyle = "#2563eb"; ctx.fillRect(speler.x, speler.y, speler.w, speler.h);
    ctx.fillStyle = "#b91c1c"; ctx.fillRect(0, lavaY, 360, 480 - lavaY);
    ctx.fillStyle = "#374151"; ctx.font = "700 16px system-ui";
    ctx.fillText("Score: " + score, 12, 26);
  }

  cv.addEventListener("pointerdown", function (e) {
    var r = cv.getBoundingClientRect();
    var x = (e.clientX - r.left) * (360 / r.width);
    spring();
    speler.x = Math.max(0, Math.min(360 - speler.w, x - speler.w / 2));
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === " " || e.key === "ArrowUp") spring();
    if (e.key === "ArrowLeft") speler.x = Math.max(0, speler.x - 24);
    if (e.key === "ArrowRight") speler.x = Math.min(360 - speler.w, speler.x + 24);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
