// Bowlen voor een strike: rol de bal en haal de kegels om.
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

  var PIN_Y0 = 110, ROLLS = 6;
  var pins, bal, rolls, score, klaar, eindeGemeld, laatste, wacht, t;
  var loopGestart = false, mikt = 180;

  function nieuwePins() {
    pins = [];
    for (var r = 0; r < 4; r++) for (var i = 0; i <= r; i++) pins.push({ x: 180 + (i - r / 2) * 50, y: PIN_Y0 + r * 34, down: false });
  }

  function nieuw() {
    nieuwePins(); bal = null; rolls = 0; score = 0; klaar = false; eindeGemeld = false;
    laatste = 0; wacht = 0.5; t = 0;
    Speelhal.bezig(0);
    klad.textContent = "Wacht tot de pijl goed staat en tik om te rollen.";
    if (!loopGestart) { loopGestart = true; requestAnimationFrame(stap); }
    teken();
  }

  function rol() {
    if (klaar || bal) return;
    var dx = mikt - 180, dy = (PIN_Y0 - 60) - 440, L = Math.sqrt(dx * dx + dy * dy);
    bal = { x: 180, y: 440, vx: dx / L * 9, vy: dy / L * 9, r: 11 };
  }

  function stap(ts) {
    var dt = laatste ? (ts - laatste) / 16.7 : 1;
    laatste = ts;
    if (dt > 3) dt = 3;
    if (!klaar) {
      t += dt;
      if (!bal) {
        mikt = 180 + Math.sin(t / 26) * 108;
        wacht -= dt / 60;
      } else {
        bal.x += bal.vx * dt; bal.y += bal.vy * dt;
        pins.forEach(function (p) {
          if (p.down) return;
          var dx = p.x - bal.x, dy = p.y - bal.y;
          if (dx * dx + dy * dy < 26 * 26) { p.down = true; score += 10; Speelhal.bezig(score); }
        });
        if (bal.y < -30 || bal.x < -30 || bal.x > 390) {
          bal = null;
          rolls++;
          if (pins.every(function (p) { return p.down; })) { score += 50; Speelhal.bezig(score); klad.textContent = "Strike!"; nieuwePins(); }
          else if (rolls >= ROLLS) { einde(); return; }
          else { klad.textContent = "Volgende worp."; }
        }
      }
    }
    teken();
    requestAnimationFrame(stap);
  }

  function einde() {
    if (eindeGemeld) return;
    eindeGemeld = true; klaar = true;
    klad.textContent = "Klaar: " + score + " punten.";
    Speelhal.klaar({ score: score, zetten: ROLLS, gewonnen: score >= 200, detail: score + " punten" });
  }

  function teken() {
    ctx.fillStyle = "#e6f0da"; ctx.fillRect(0, 0, 360, 480);
    ctx.fillStyle = "#9aa3b2";
    pins.forEach(function (p) {
      if (p.down) return;
      ctx.beginPath(); ctx.arc(p.x, p.y, 9, 0, Math.PI * 2); ctx.fill();
    });
    if (bal) { ctx.beginPath(); ctx.arc(bal.x, bal.y, bal.r, 0, Math.PI * 2); ctx.fillStyle = "#111827"; ctx.fill(); }
    else {
      ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(mikt, 460); ctx.lineTo((mikt + 180) / 2, 250); ctx.stroke();
    }
    ctx.fillStyle = "#374151"; ctx.font = "700 15px system-ui";
    ctx.fillText("Worp " + rolls + "/" + ROLLS + "   Score " + score, 12, 24);
  }

  cv.addEventListener("pointerdown", rol);
  document.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "Enter") rol(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
