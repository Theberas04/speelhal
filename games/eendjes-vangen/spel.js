// Eendjes vangen: tik de eendjes aan die over de vijver zwemmen.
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

  var eenden, score, gevangen, rest, klaar, anim = null, begin, vorige, teller;

  function nieuw() {
    if (anim) cancelAnimationFrame(anim);
    eenden = []; score = 0; gevangen = 0; rest = 30; klaar = false; begin = Date.now(); vorige = 0; teller = 0;
    uitleg.textContent = "Tik op een eendje om het te vangen. Je hebt 30 seconden.";
    Speelhal.bezig(0);
    anim = requestAnimationFrame(loop);
  }

  function loop(t) {
    if (klaar) return;
    if (!vorige) vorige = t;
    var dt = Math.min(2, (t - vorige) / 16); vorige = t;
    rest -= dt / 60;
    if (rest <= 0) return af();

    teller += dt;
    if (teller > Math.max(18, 50 - score / 20)) {
      teller = 0;
      var richting = Math.random() < 0.5 ? 1 : -1;
      eenden.push({ x: richting > 0 ? -24 : W + 24, y: 60 + Math.random() * (H - 140), v: richting * (0.8 + Math.random() * 1.2), duik: 0 });
    }
    eenden.forEach(function (e) {
      e.x += e.v * dt;
      if (Math.random() < 0.002 * dt) e.duik = 60;
      if (e.duik > 0) e.duik -= dt;
    });
    eenden = eenden.filter(function (e) { return e.x > -40 && e.x < W + 40; });
    teken();
    anim = requestAnimationFrame(loop);
  }

  function vang(e) {
    if (klaar) return;
    var r = canvas.getBoundingClientRect();
    var mx = e.clientX - r.left, my = e.clientY - r.top;
    for (var i = eenden.length - 1; i >= 0; i--) {
      var d = eenden[i];
      if (d.duik <= 0 && Math.hypot(d.x - mx, d.y - my) < 24) {
        eenden.splice(i, 1); gevangen++; score += 100; Speelhal.bezig(score); return;
      }
    }
    score = Math.max(0, score - 10);
  }

  function af() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: gevangen >= 5, detail: gevangen + " eendjes gevangen" });
    uitleg.textContent = "Tijd om! Je ving " + gevangen + " eendjes. Score " + score + ".";
    teken();
  }

  function teken() {
    var water = ctx.createLinearGradient(0, 40, 0, H);
    water.addColorStop(0, "#7dd3fc"); water.addColorStop(1, "#0369a1");
    ctx.fillStyle = water; ctx.fillRect(0, 40, W, H - 40);
    ctx.fillStyle = "#bbf7d0"; ctx.fillRect(0, 0, W, 40);
    ctx.fillStyle = "#334155"; ctx.font = "14px sans-serif";
    ctx.fillText("score " + score + "   tijd " + Math.ceil(rest) + " s", 12, 24);
    // golfjes
    ctx.strokeStyle = "rgba(255,255,255,.3)"; ctx.lineWidth = 2;
    for (var i = 0; i < 4; i++) {
      var y = 90 + i * 80;
      ctx.beginPath();
      for (var x = 0; x <= W; x += 20) ctx.lineTo(x, y + Math.sin((x + Date.now() / 300 + i * 40) / 20) * 4);
      ctx.stroke();
    }
    eenden.forEach(function (e) {
      if (e.duik > 0) return;
      ctx.fillStyle = "#fde047";
      ctx.beginPath(); ctx.ellipse(e.x, e.y, 16, 11, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#f59e0b";
      ctx.beginPath(); ctx.arc(e.x + (e.v > 0 ? 13 : -13), e.y - 6, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#c0272d";
      ctx.beginPath(); ctx.moveTo(e.x + (e.v > 0 ? 20 : -20), e.y - 6); ctx.lineTo(e.x + (e.v > 0 ? 27 : -27), e.y - 4); ctx.lineTo(e.x + (e.v > 0 ? 20 : -20), e.y - 2); ctx.closePath(); ctx.fill();
    });
  }

  canvas.addEventListener("pointerdown", vang);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
