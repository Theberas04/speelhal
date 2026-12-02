// Ravijn oversteken: spring over gaten in de brug.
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

  var GROND = 400, speler, gaten, volgendeGat, score, klaar, eindeGemeld, laatste, opGrond = true;
  var loopGestart = false;

  function nieuw() {
    speler = { x: 0, y: GROND - 36, w: 28, h: 36, vy: 0 };
    gaten = []; volgendeGat = 520; score = 0; klaar = false; eindeGemeld = false; laatste = 0; opGrond = true;
    Speelhal.bezig(0);
    klad.textContent = "Tik of druk op de pijl omhoog om te springen.";
    if (!loopGestart) { loopGestart = true; requestAnimationFrame(stap); }
    teken();
  }

  function spring() { if (!klaar && opGrond) { speler.vy = -12; opGrond = false; } }

  function stap(ts) {
    var dt = laatste ? (ts - laatste) / 16.7 : 1;
    laatste = ts;
    if (dt > 3) dt = 3;
    if (!klaar) {
      speler.x += 3 * dt;
      speler.vy += 0.7 * dt;
      speler.y += speler.vy * dt;
      var opGat = gaten.some(function (g) { return speler.x + speler.w > g.start + 6 && speler.x < g.eind - 6; });
      if (!opGat && speler.vy >= 0 && speler.y + speler.h >= GROND) { speler.y = GROND - speler.h; speler.vy = 0; opGrond = true; }
      else opGrond = false;
      if (opGat && speler.y > 540) einde();
      if (speler.x > volgendeGat - 450) {
        var w = 44 + Math.random() * 46;
        gaten.push({ start: volgendeGat, eind: volgendeGat + w });
        volgendeGat += w + 180 + Math.random() * 140;
      }
      if (gaten.length > 6) gaten.shift();
      score = Math.floor(speler.x / 20); Speelhal.bezig(score);
    }
    teken();
    requestAnimationFrame(stap);
  }

  function einde() {
    if (eindeGemeld) return;
    eindeGemeld = true; klaar = true;
    klad.textContent = "Klaar: afstand " + score + ".";
    Speelhal.klaar({ score: score, gewonnen: score > 0, detail: "afstand " + score });
  }

  function teken() {
    var offset = speler.x - 70;
    ctx.fillStyle = "#eef2f8"; ctx.fillRect(0, 0, 360, 480);
    ctx.fillStyle = "#c8b48a"; ctx.fillRect(0, GROND, 360, 480 - GROND);
    ctx.fillStyle = "#eef2f8";
    gaten.forEach(function (g) { ctx.fillRect(g.start - offset, GROND, g.eind - g.start + 1, 480 - GROND); });
    ctx.fillStyle = "#2563eb"; ctx.fillRect(speler.x - offset, speler.y, speler.w, speler.h);
    ctx.fillStyle = "#374151"; ctx.font = "700 16px system-ui";
    ctx.fillText("Afstand: " + score, 12, 26);
  }

  cv.addEventListener("pointerdown", spring);
  document.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "ArrowUp") spring(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
