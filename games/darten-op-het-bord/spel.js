// Darten op het bord: mik precies op de vakken.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var cv = document.createElement("canvas");
  cv.width = 360; cv.height = 360;
  cv.style.cssText = "touch-action:none;max-width:100%";
  vlak.appendChild(cv);
  var ctx = cv.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  var cx = 180, cy = 180, WORPEN = 5, worpen, score, klaar, eindeGemeld, laatste, t;
  var loopGestart = false, mark = { x: 180, y: 180 };

  function nieuw() {
    worpen = 0; score = 0; klaar = false; eindeGemeld = false; laatste = 0; t = 0;
    Speelhal.bezig(0);
    klad.textContent = "Tik of druk op de spatie als de kruisdraad op een goed vak staat.";
    if (!loopGestart) { loopGestart = true; requestAnimationFrame(stap); }
    teken();
  }

  function stap(ts) {
    var dt = laatste ? (ts - laatste) / 16.7 : 1;
    laatste = ts;
    if (dt > 3) dt = 3;
    if (!klaar) {
      t += dt;
      mark.x = cx + Math.sin(t / 22) * 112;
      mark.y = cy + Math.cos(t / 29) * 112;
    }
    teken();
    requestAnimationFrame(stap);
  }

  function ring(r) {
    if (r < 16) return 50;
    if (r < 48) return 25;
    if (r < 84) return 20;
    if (r < 118) return 15;
    if (r < 150) return 10;
    return 0;
  }

  function gooi() {
    if (klaar) return;
    var dx = mark.x - cx, dy = mark.y - cy;
    var p = ring(Math.sqrt(dx * dx + dy * dy));
    score += p; Speelhal.bezig(score);
    worpen++;
    klad.textContent = "Raak: " + p + " punten.";
    if (worpen >= WORPEN) einde();
  }

  function einde() {
    if (eindeGemeld) return;
    eindeGemeld = true; klaar = true;
    klad.textContent = "Klaar: " + score + " punten.";
    Speelhal.klaar({ score: score, zetten: WORPEN, gewonnen: score >= WORPEN * 10, detail: score + " punten" });
  }

  function teken() {
    ctx.fillStyle = "#eef2f8"; ctx.fillRect(0, 0, 360, 360);
    var ringen = [[150, "#111827"], [118, "#f3f4f6"], [84, "#111827"], [48, "#f3f4f6"], [16, "#c0272d"]];
    ringen.forEach(function (rr) {
      ctx.beginPath(); ctx.arc(cx, cy, rr[0], 0, Math.PI * 2); ctx.fillStyle = rr[1]; ctx.fill();
    });
    if (!klaar) {
      ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(mark.x - 14, mark.y); ctx.lineTo(mark.x + 14, mark.y);
      ctx.moveTo(mark.x, mark.y - 14); ctx.lineTo(mark.x, mark.y + 14);
      ctx.stroke();
      ctx.beginPath(); ctx.arc(mark.x, mark.y, 6, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.fillStyle = "#374151"; ctx.font = "700 15px system-ui";
    ctx.fillText("Worpen " + worpen + "/" + WORPEN + "   Score " + score, 12, 20);
  }

  cv.addEventListener("pointerdown", gooi);
  document.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "Enter") gooi(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
