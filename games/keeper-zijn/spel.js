// Keeper zijn: stop zoveel mogelijk strafschoppen.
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

  var keeperX = 180, keeperB = 86, keeperY = 430, keeperH = 14;
  var MAXBAL = 10, ballen, score, gelukt, tegen, klaar, bal, wacht, laatste;
  var loopGestart = false, eindeGemeld = false;

  function nieuw() {
    keeperX = 180; ballen = 0; score = 0; gelukt = 0; tegen = 0;
    klaar = false; eindeGemeld = false; bal = null; wacht = 0.7; laatste = 0;
    Speelhal.bezig(0);
    klad.textContent = "Sleep met je vinger of gebruik de pijltjes. Tien schoten.";
    if (!loopGestart) { loopGestart = true; requestAnimationFrame(stap); }
    teken();
  }

  function nieuweBal() {
    bal = { x: 50 + Math.random() * 260, y: 14, r: 10, vx: (Math.random() - 0.5) * 1.8, vy: 3 + ballen * 0.2 };
  }

  function stap(ts) {
    var dt = laatste ? (ts - laatste) / 16.7 : 1;
    laatste = ts;
    if (dt > 3) dt = 3;
    if (!klaar) {
      if (!bal) {
        wacht -= dt / 60;
        if (wacht <= 0) nieuweBal();
      } else {
        bal.y += bal.vy * dt;
        bal.x += bal.vx * dt;
        if (bal.x < bal.r) { bal.x = bal.r; bal.vx = -bal.vx; }
        if (bal.x > 360 - bal.r) { bal.x = 360 - bal.r; bal.vx = -bal.vx; }
        if (bal.y + bal.r >= keeperY && bal.y < keeperY + 30 && Math.abs(bal.x - keeperX) < keeperB / 2 + bal.r) {
          gelukt++; score += 10; Speelhal.bezig(score);
          ballen++; bal = null; wacht = 0.7;
          if (ballen >= MAXBAL) einde();
        } else if (bal.y - bal.r > 480) {
          tegen++; ballen++; bal = null; wacht = 0.7;
          if (ballen >= MAXBAL) einde();
        }
      }
    }
    teken();
    requestAnimationFrame(stap);
  }

  function einde() {
    if (eindeGemeld) return;
    eindeGemeld = true; klaar = true;
    klad.textContent = "Klaar: " + gelukt + " gestopt, " + tegen + " tegen.";
    Speelhal.klaar({ score: score, zetten: MAXBAL, gewonnen: gelukt > tegen, detail: gelukt + " gestopt" });
  }

  function teken() {
    ctx.fillStyle = "#eaf4e2"; ctx.fillRect(0, 0, 360, 480);
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 10; ctx.strokeRect(60, 40, 240, 130);
    ctx.fillStyle = "#2563eb";
    ctx.fillRect(keeperX - keeperB / 2, keeperY, keeperB, keeperH);
    if (bal) { ctx.beginPath(); ctx.arc(bal.x, bal.y, bal.r, 0, Math.PI * 2); ctx.fillStyle = "#111827"; ctx.fill(); }
    ctx.fillStyle = "#374151"; ctx.font = "700 16px system-ui";
    ctx.fillText("Gestopt: " + gelukt + "   Tegen: " + tegen, 16, 468);
  }

  function zetKeeper(e) {
    var r = cv.getBoundingClientRect();
    keeperX = (e.clientX - r.left) * (360 / r.width);
    keeperX = Math.max(keeperB / 2, Math.min(360 - keeperB / 2, keeperX));
  }
  cv.addEventListener("pointermove", zetKeeper);
  cv.addEventListener("pointerdown", zetKeeper);
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") keeperX = Math.max(keeperB / 2, keeperX - 30);
    if (e.key === "ArrowRight") keeperX = Math.min(360 - keeperB / 2, keeperX + 30);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
