// Golf met hindernissen. Sleep vanaf de bal en laat los om te slaan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var cv = document.createElement("canvas");
  cv.width = 360; cv.height = 520;
  cv.style.cssText = "touch-action:none;max-width:100%";
  vlak.appendChild(cv);
  var ctx = cv.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  var BANEN = [{"bal": [60, 460], "hole": [300, 70], "blokken": [[140, 300, 120, 20]]}, {"bal": [50, 470], "hole": [310, 60], "blokken": [[100, 200, 20, 180], [240, 200, 20, 180], [100, 400, 160, 20]]}, {"bal": [180, 470], "hole": [180, 60], "blokken": [[60, 300, 240, 20], [60, 180, 240, 20]]}];
  var baan, bal, hole, blokken, bumpers, gatIndex, slagen, totaal, klaar, eindeGemeld;
  var slepen = false, doel = null, laatste, loopGestart = false;

  function laadBaan(i) {
    var b = BANEN[i];
    bal = { x: b.bal[0], y: b.bal[1], vx: 0, vy: 0, r: 9 };
    hole = { x: b.hole[0], y: b.hole[1] };
    blokken = (b.blokken || []).map(function (r) { return { x: r[0], y: r[1], w: r[2], h: r[3] }; });
    bumpers = (b.bumpers || []).map(function (r) { return { x: r[0], y: r[1], r: r[2] }; });
    slagen = 0;
    klad.textContent = "Sleep vanaf de bal en laat los. Baan " + (i + 1) + " van " + BANEN.length + ".";
  }

  function nieuw() {
    gatIndex = 0; totaal = 0; klaar = false; eindeGemeld = false; slepen = false; doel = null; laatste = 0;
    Speelhal.bezig(0);
    laadBaan(0);
    if (!loopGestart) { loopGestart = true; requestAnimationFrame(stap); }
    teken();
  }

  function stap(ts) {
    var dt = laatste ? (ts - laatste) / 16.7 : 1;
    laatste = ts;
    if (dt > 3) dt = 3;
    if (!klaar && !slepen && (bal.vx || bal.vy)) {
      bal.x += bal.vx * dt; bal.y += bal.vy * dt;
      var f = Math.pow(0.986, dt);
      bal.vx *= f; bal.vy *= f;
      if (Math.abs(bal.vx) < 0.06 && Math.abs(bal.vy) < 0.06) { bal.vx = 0; bal.vy = 0; }
      if (bal.x < bal.r) { bal.x = bal.r; bal.vx = -bal.vx; }
      if (bal.x > 360 - bal.r) { bal.x = 360 - bal.r; bal.vx = -bal.vx; }
      if (bal.y < bal.r) { bal.y = bal.r; bal.vy = -bal.vy; }
      if (bal.y > 520 - bal.r) { bal.y = 520 - bal.r; bal.vy = -bal.vy; }
      blokken.forEach(function (b) {
        if (bal.x > b.x - bal.r && bal.x < b.x + b.w + bal.r && bal.y > b.y - bal.r && bal.y < b.y + b.h + bal.r) {
          var li = bal.x - (b.x - bal.r), re = (b.x + b.w + bal.r) - bal.x;
          var bo = bal.y - (b.y - bal.r), on = (b.y + b.h + bal.r) - bal.y;
          var m = Math.min(li, re, bo, on);
          if (m === li) { bal.x = b.x - bal.r; bal.vx = -Math.abs(bal.vx); }
          else if (m === re) { bal.x = b.x + b.w + bal.r; bal.vx = Math.abs(bal.vx); }
          else if (m === bo) { bal.y = b.y - bal.r; bal.vy = -Math.abs(bal.vy); }
          else { bal.y = b.y + b.h + bal.r; bal.vy = Math.abs(bal.vy); }
        }
      });
      bumpers.forEach(function (b) {
        var dx = bal.x - b.x, dy = bal.y - b.y, d = Math.sqrt(dx * dx + dy * dy);
        if (d < b.r + bal.r && d > 0.001) {
          var nx = dx / d, ny = dy / d;
          bal.x = b.x + nx * (b.r + bal.r); bal.y = b.y + ny * (b.r + bal.r);
          var dot = bal.vx * nx + bal.vy * ny;
          bal.vx = (bal.vx - 2 * dot * nx) * 0.85;
          bal.vy = (bal.vy - 2 * dot * ny) * 0.85;
        }
      });
      var hx = bal.x - hole.x, hy = bal.y - hole.y;
      if (hx * hx + hy * hy < 169) {
        totaal += Math.max(20, 100 - slagen * 15);
        gatIndex++;
        if (gatIndex >= BANEN.length) einde();
        else laadBaan(gatIndex);
      }
    }
    teken();
    requestAnimationFrame(stap);
  }

  function einde() {
    if (eindeGemeld) return;
    eindeGemeld = true; klaar = true;
    klad.textContent = "Klaar: " + totaal + " punten.";
    Speelhal.klaar({ score: totaal, zetten: slagen, gewonnen: true, detail: BANEN.length + " banen gespeeld" });
  }

  function teken() {
    ctx.fillStyle = "#e6f0da"; ctx.fillRect(0, 0, 360, 520);
    ctx.fillStyle = "#9aa3b2";
    blokken.forEach(function (b) { ctx.fillRect(b.x, b.y, b.w, b.h); });
    bumpers.forEach(function (b) { ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill(); });
    ctx.beginPath(); ctx.arc(hole.x, hole.y, 12, 0, Math.PI * 2); ctx.fillStyle = "#111827"; ctx.fill();
    ctx.beginPath(); ctx.arc(bal.x, bal.y, bal.r, 0, Math.PI * 2); ctx.fillStyle = "#ffffff"; ctx.fill();
    ctx.strokeStyle = "#374151"; ctx.lineWidth = 1; ctx.stroke();
    if (slepen && doel) {
      ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(bal.x, bal.y); ctx.lineTo(doel.x, doel.y); ctx.stroke();
    }
    ctx.fillStyle = "#374151"; ctx.font = "700 15px system-ui";
    ctx.fillText("Slagen " + slagen + "   Score " + totaal + "   Baan " + Math.min(gatIndex + 1, BANEN.length) + "/" + BANEN.length, 10, 20);
  }

  function punt(e) {
    var r = cv.getBoundingClientRect();
    return { x: (e.clientX - r.left) * (360 / r.width), y: (e.clientY - r.top) * (520 / r.height) };
  }
  cv.addEventListener("pointerdown", function (e) { if (klaar || bal.vx || bal.vy) return; slepen = true; doel = punt(e); });
  cv.addEventListener("pointermove", function (e) { if (slepen) doel = punt(e); });
  cv.addEventListener("pointerup", function () {
    if (!slepen) return;
    slepen = false;
    var dx = doel.x - bal.x, dy = doel.y - bal.y, d = Math.sqrt(dx * dx + dy * dy);
    if (d < 6) return;
    var kracht = Math.min(d / 6, 10);
    bal.vx = dx / d * kracht; bal.vy = dy / d * kracht;
    slagen++;
    doel = null;
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
