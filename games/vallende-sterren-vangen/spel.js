// Vallende sterren vangen: beweeg het mandje en vang de sterren die naar beneden vallen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 340, H = 400;
  var canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  canvas.style.touchAction = "none";
  var ctx = canvas.getContext("2d");
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  vlak.appendChild(canvas); vlak.appendChild(uitleg);

  var mand, sterren, score, gevangen, levens, klaar, anim = null, begin, vorige, teller, links = false, rechts = false;

  function nieuw() {
    if (anim) cancelAnimationFrame(anim);
    mand = W / 2; sterren = []; score = 0; gevangen = 0; levens = 3; klaar = false; begin = Date.now(); vorige = 0; teller = 0;
    links = false; rechts = false;
    uitleg.textContent = "Beweeg met de pijltjes of de muis. Vang de sterren en verlies geen levens.";
    Speelhal.bezig(0);
    anim = requestAnimationFrame(loop);
  }

  function loop(t) {
    if (klaar) return;
    if (!vorige) vorige = t;
    var dt = Math.min(2, (t - vorige) / 16); vorige = t;
    if (links) mand -= 5 * dt;
    if (rechts) mand += 5 * dt;
    mand = Math.max(30, Math.min(W - 30, mand));
    teller += dt;
    if (teller > Math.max(20, 55 - score / 25)) {
      teller = 0;
      sterren.push({ x: 30 + Math.random() * (W - 60), y: -20, v: 1.2 + Math.random() * 1.6 + score / 3000, r: 12 });
    }
    sterren.forEach(function (s) { s.y += s.v * dt; });
    for (var i = sterren.length - 1; i >= 0; i--) {
      var s = sterren[i];
      if (s.y > H - 40 && s.y < H - 10 && Math.abs(s.x - mand) < 34) {
        sterren.splice(i, 1); score += 25; gevangen++; Speelhal.bezig(score); continue;
      }
      if (s.y > H + 20) { sterren.splice(i, 1); levens--; if (levens <= 0) return einde(); }
    }
    anim = requestAnimationFrame(loop);
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: gevangen >= 8, detail: gevangen + " sterren gevangen" });
    uitleg.textContent = "Afgelopen! Je ving " + gevangen + " sterren. Score " + score + ".";
  }

  function teken() {
    var nacht = ctx.createLinearGradient(0, 0, 0, H);
    nacht.addColorStop(0, "#0b1220"); nacht.addColorStop(1, "#1e293b");
    ctx.fillStyle = nacht; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#15803d"; ctx.fillRect(0, H - 26, W, 26);
    sterren.forEach(function (s) {
      ctx.fillStyle = "#facc15";
      ctx.beginPath();
      for (var i = 0; i < 10; i++) {
        var rr = i % 2 ? s.r * 0.45 : s.r;
        var a = Math.PI / 5 * i - Math.PI / 2;
        ctx.lineTo(s.x + Math.cos(a) * rr, s.y + Math.sin(a) * rr);
      }
      ctx.closePath(); ctx.fill();
    });
    // mandje
    ctx.fillStyle = "#c9a06a";
    ctx.beginPath();
    ctx.moveTo(mand - 32, H - 40); ctx.lineTo(mand + 32, H - 40);
    ctx.lineTo(mand + 22, H - 16); ctx.lineTo(mand - 22, H - 16);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#e2e8f0"; ctx.font = "14px sans-serif";
    ctx.fillText("score " + score + "   levens " + levens, 12, 22);
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") links = true;
    if (e.key === "ArrowRight") rechts = true;
  });
  document.addEventListener("keyup", function (e) {
    if (e.key === "ArrowLeft") links = false;
    if (e.key === "ArrowRight") rechts = false;
  });
  canvas.addEventListener("pointermove", function (e) {
    var r = canvas.getBoundingClientRect();
    mand = Math.max(30, Math.min(W - 30, e.clientX - r.left));
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
