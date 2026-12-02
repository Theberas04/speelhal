// Duikboot-torpedo's. Schiet op de vijanden en ontwijk ze.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 360, H = 560;
  var cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  cv.style.cssText = "touch-action:none;width:min(88vw,360px);height:auto;";
  vlak.appendChild(cv);
  var ctx = cv.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Sleep om te bewegen en tik om een torpedo af te vuren.";
  vlak.appendChild(klad);

  var boot, torpedos, vijanden, score, lopend, vorige, stappen, begin, timer, doelX = W / 2, richting = 0, koel = 0, bezigLoop = false;
  var MAX_STAPPEN = 24000, MAX_MS = 120000;

  function reset() {
    boot = { x: W / 2, y: H - 46 }; doelX = W / 2;
    torpedos = []; vijanden = []; score = 0; lopend = true; vorige = 0; stappen = 0; timer = 500; richting = 0; koel = 0;
    begin = Date.now();
    Speelhal.bezig(0);
    if (!bezigLoop) { bezigLoop = true; requestAnimationFrame(lus); }
  }
  function lus(t) {
    if (!lopend) { bezigLoop = false; return; }
    if (!vorige) vorige = t;
    var dt = Math.min(50, t - vorige);
    vorige = t; stappen++;
    if (stappen > MAX_STAPPEN || Date.now() - begin > MAX_MS) { einde("tijd om"); return; }
    var f = dt / 16;
    doelX += richting * 5 * f;
    doelX = Math.max(24, Math.min(W - 24, doelX));
    boot.x += (doelX - boot.x) * 0.25 * f;
    if (koel > 0) koel -= dt;
    timer -= dt;
    if (timer <= 0) {
      timer = 650 + Math.random() * 450;
      vijanden.push({ x: 26 + Math.random() * (W - 52), y: -20, r: 15 });
    }
    for (var i = torpedos.length - 1; i >= 0; i--) {
      torpedos[i].y -= 7 * f;
      if (torpedos[i].y < -20) torpedos.splice(i, 1);
    }
    var val = 1.8 + Math.min(2.2, score * 0.02);
    for (var j = vijanden.length - 1; j >= 0; j--) {
      var v = vijanden[j];
      v.y += val * f;
      var weg = false;
      for (var k = torpedos.length - 1; k >= 0; k--) {
        if (Math.abs(torpedos[k].x - v.x) < v.r + 5 && Math.abs(torpedos[k].y - v.y) < v.r + 8) {
          torpedos.splice(k, 1); score += 10; Speelhal.bezig(score); weg = true; break;
        }
      }
      if (weg) { vijanden.splice(j, 1); continue; }
      if (v.y > H + 20) { vijanden.splice(j, 1); continue; }
      if (Math.abs(v.x - boot.x) < v.r + 16 && Math.abs(v.y - boot.y) < v.r + 14) { einde("geraakt"); return; }
    }
    teken();
    requestAnimationFrame(lus);
  }
  function teken() {
    ctx.clearRect(0, 0, W, H);
    var grd = ctx.createLinearGradient(0, 0, 0, H);
    grd.addColorStop(0, "#0d2b45"); grd.addColorStop(1, "#1b6b8a");
    ctx.fillStyle = grd; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#c0272d";
    for (var i = 0; i < vijanden.length; i++) {
      var v = vijanden[i];
      ctx.beginPath(); ctx.arc(v.x, v.y, v.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = "#f5c542";
    for (var k = 0; k < torpedos.length; k++) ctx.fillRect(torpedos[k].x - 2, torpedos[k].y - 8, 4, 12);
    ctx.fillStyle = "#2563eb";
    ctx.beginPath(); ctx.ellipse(boot.x, boot.y, 18, 12, 0, 0, Math.PI * 2); ctx.fill();
  }
  function schiet() {
    if (!lopend || koel > 0) return;
    torpedos.push({ x: boot.x, y: boot.y - 14 });
    koel = 260;
  }
  function naar(e) {
    var r = cv.getBoundingClientRect();
    doelX = (e.clientX - r.left) / r.width * W;
  }
  cv.addEventListener("pointermove", function (e) { e.preventDefault(); naar(e); });
  cv.addEventListener("pointerdown", function (e) { e.preventDefault(); naar(e); schiet(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") richting = -1;
    if (e.key === "ArrowRight") richting = 1;
    if (e.key === " ") schiet();
  });
  document.addEventListener("keyup", function (e) {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") richting = 0;
  });
  function einde(reden) { lopend = false; Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: false, detail: reden }); }
  window.spelOpnieuw = reset;
  reset();
})();
