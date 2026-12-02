// Klimmen naar de top: spring van richel naar richel.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var cv = document.createElement("canvas");
  cv.width = 360; cv.height = 540;
  cv.style.cssText = "touch-action:none;max-width:100%";
  vlak.appendChild(cv);
  var ctx = cv.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  var speler, platforms, klim, score, klaar, eindeGemeld, laatste, loopGestart = false;
  var links = false, rechts = false, richtX = null;

  function maakPlatform(y) { return { x: 10 + Math.random() * 270, y: y, w: 70 + Math.random() * 40, h: 14 }; }

  function nieuw() {
    speler = { x: 160, y: 400, w: 32, h: 32, vx: 0, vy: 0 };
    platforms = [{ x: 150, y: 470, w: 90, h: 14 }];
    for (var y = 420; y > -200; y -= 70) platforms.push(maakPlatform(y));
    klim = 0; score = 0; klaar = false; eindeGemeld = false; laatste = 0;
    Speelhal.bezig(0);
    klad.textContent = "Beweeg met je vinger of de pijltjes. Klim zo hoog mogelijk.";
    if (!loopGestart) { loopGestart = true; requestAnimationFrame(stap); }
    teken();
  }

  function stap(ts) {
    var dt = laatste ? (ts - laatste) / 16.7 : 1;
    laatste = ts;
    if (dt > 3) dt = 3;
    if (!klaar) {
      if (links) speler.vx = -5;
      else if (rechts) speler.vx = 5;
      else if (richtX !== null) speler.vx = (richtX * 360 - speler.x - 16) * 0.08;
      else speler.vx *= 0.9;
      speler.vx = Math.max(-6, Math.min(6, speler.vx));
      speler.x += speler.vx * dt;
      if (speler.x < 0) speler.x = 0;
      if (speler.x > 360 - speler.w) speler.x = 360 - speler.w;
      speler.vy += 0.5 * dt;
      speler.y += speler.vy * dt;
      if (speler.vy > 0) {
        platforms.forEach(function (p) {
          if (speler.x + speler.w > p.x && speler.x < p.x + p.w && speler.y + speler.h > p.y && speler.y + speler.h < p.y + p.h + 18) {
            speler.y = p.y - speler.h; speler.vy = -11;
          }
        });
      }
      if (speler.y < 540 * 0.35) {
        var dy = 540 * 0.35 - speler.y;
        speler.y += dy; klim += dy;
        platforms.forEach(function (p) { p.y += dy; });
        score = Math.floor(klim / 10); Speelhal.bezig(score);
      }
      for (var j = platforms.length - 1; j >= 0; j--) {
        if (platforms[j].y > 600) { platforms.splice(j, 1); platforms.push(maakPlatform(-20 + Math.random() * 40)); }
      }
      if (speler.y > 590) einde();
    }
    teken();
    requestAnimationFrame(stap);
  }

  function einde() {
    if (eindeGemeld) return;
    eindeGemeld = true; klaar = true;
    klad.textContent = "Klaar: hoogte " + score + ".";
    Speelhal.klaar({ score: score, gewonnen: score > 0, detail: "hoogte " + score });
  }

  function teken() {
    ctx.fillStyle = "#eef2f8"; ctx.fillRect(0, 0, 360, 540);
    ctx.fillStyle = "#7c3aed";
    platforms.forEach(function (p) { ctx.fillRect(p.x, p.y, p.w, p.h); });
    ctx.fillStyle = "#2563eb"; ctx.fillRect(speler.x, speler.y, speler.w, speler.h);
    ctx.fillStyle = "#374151"; ctx.font = "700 16px system-ui";
    ctx.fillText("Hoogte: " + score, 12, 26);
  }

  cv.addEventListener("pointerdown", function (e) { var r = cv.getBoundingClientRect(); richtX = (e.clientX - r.left) / r.width; });
  cv.addEventListener("pointermove", function (e) { if (richtX !== null) { var r = cv.getBoundingClientRect(); richtX = (e.clientX - r.left) / r.width; } });
  cv.addEventListener("pointerup", function () { richtX = null; });
  document.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") links = true; if (e.key === "ArrowRight") rechts = true; });
  document.addEventListener("keyup", function (e) { if (e.key === "ArrowLeft") links = false; if (e.key === "ArrowRight") rechts = false; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
