// Bellenknaller: prik de opstijgende bellen kap voor ze bovenin ontsnappen.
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

  var bellen, levens, score, klaar, anim = null, begin, vorige, teller;

  function nieuw() {
    if (anim) cancelAnimationFrame(anim);
    bellen = []; levens = 3; score = 0; klaar = false; begin = Date.now(); vorige = 0; teller = 0;
    uitleg.textContent = "Tik op een bel om hem te laten knallen. Laat er niet te veel ontsnappen.";
    Speelhal.bezig(0);
    anim = requestAnimationFrame(loop);
  }

  function loop(t) {
    if (klaar) return;
    if (!vorige) vorige = t;
    var dt = Math.min(2, (t - vorige) / 16); vorige = t;
    teller += dt;
    if (teller > Math.max(20, 60 - score / 20)) {
      teller = 0;
      var straal = 12 + Math.random() * 14;
      bellen.push({ x: straal + Math.random() * (W - straal * 2), y: H + straal, r: straal, v: 0.6 + Math.random() * 1.2 + score / 2000 });
    }
    bellen.forEach(function (b) { b.y -= b.v * dt; });
    for (var i = bellen.length - 1; i >= 0; i--) {
      if (bellen[i].y < -20) { bellen.splice(i, 1); levens--; if (levens <= 0) return einde(); }
    }
    anim = requestAnimationFrame(loop);
  }

  function prik(e) {
    if (klaar) return;
    var r = canvas.getBoundingClientRect();
    var mx = e.clientX - r.left, my = e.clientY - r.top;
    for (var i = bellen.length - 1; i >= 0; i--) {
      if (Math.hypot(bellen[i].x - mx, bellen[i].y - my) < bellen[i].r + 6) {
        score += 10; bellen.splice(i, 1); Speelhal.bezig(score);
        return;
      }
    }
    score = Math.max(0, score - 2);
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: score >= 300, detail: "bellen geknapt: " + (score / 10) });
    uitleg.textContent = "Afgelopen! Score " + score + ".";
  }

  function teken() {
    var lucht = ctx.createLinearGradient(0, 0, 0, H);
    lucht.addColorStop(0, "#dbeafe"); lucht.addColorStop(1, "#eff6ff");
    ctx.fillStyle = lucht; ctx.fillRect(0, 0, W, H);
    bellen.forEach(function (b) {
      ctx.strokeStyle = "#60a5fa"; ctx.lineWidth = 2;
      ctx.fillStyle = "rgba(147,197,253,.35)";
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,.8)";
      ctx.beginPath(); ctx.arc(b.x - b.r / 3, b.y - b.r / 3, b.r / 5, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = "#334155"; ctx.font = "14px sans-serif";
    ctx.fillText("score " + score + "   levens " + levens, 12, 22);
  }

  canvas.addEventListener("pointerdown", prik);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
