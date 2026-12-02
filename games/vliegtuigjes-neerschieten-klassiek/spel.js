// Vliegtuigjes neerschieten: verplaats je schip en schiet de aanvallers neer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 480; doek.height = 320;
  doek.style.maxWidth = "100%"; doek.style.touchAction = "none";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var W = 480, H = 320;

  var speler, kogels, vijanden, score, klaar, loper, vorige, spawn, klok;
  var MAX_MIS = 3, mis;

  function nieuw() {
    speler = { x: W / 2 };
    kogels = []; vijanden = [];
    score = 0; mis = 0; klaar = false; spawn = 0; klok = 0;
    vorige = 0;
    Speelhal.bezig(0);
    if (loper) cancelAnimationFrame(loper);
    loper = requestAnimationFrame(lus);
  }

  function schiet() {
    if (klaar) return;
    if (kogels.length < 6) kogels.push({ x: speler.x, y: H - 34 });
  }

  function lus(t) {
    var dt = vorige ? Math.min(0.05, (t - vorige) / 1000) : 0;
    vorige = t;
    stap(dt);
    teken();
    if (!klaar) loper = requestAnimationFrame(lus);
  }

  function stap(dt) {
    klok += dt;
    spawn -= dt;
    if (spawn <= 0) {
      spawn = Math.max(0.45, 1.2 - klok * 0.015);
      vijanden.push({ x: 30 + Math.random() * (W - 60), y: -20, v: 40 + Math.random() * 30 + klok });
    }
    kogels.forEach(function (k) { k.y -= 320 * dt; });
    kogels = kogels.filter(function (k) { return k.y > -10; });
    vijanden.forEach(function (v) { v.y += v.v * dt; });
    for (var i = vijanden.length - 1; i >= 0; i--) {
      for (var j = kogels.length - 1; j >= 0; j--) {
        if (Math.abs(vijanden[i].x - kogels[j].x) < 16 && Math.abs(vijanden[i].y - kogels[j].y) < 18) {
          vijanden.splice(i, 1); kogels.splice(j, 1); score += 10; Speelhal.bezig(score); break;
        }
      }
    }
    for (var k2 = vijanden.length - 1; k2 >= 0; k2--) {
      if (vijanden[k2].y > H) { vijanden.splice(k2, 1); mis++; if (mis >= MAX_MIS) return stop(); }
    }
  }

  function vliegtuig(x, y, kleur, naarBeneden) {
    ctx.fillStyle = kleur;
    ctx.beginPath();
    if (naarBeneden) {
      ctx.moveTo(x, y + 14); ctx.lineTo(x - 16, y - 12); ctx.lineTo(x + 16, y - 12);
    } else {
      ctx.moveTo(x, y - 14); ctx.lineTo(x - 16, y + 12); ctx.lineTo(x + 16, y + 12);
    }
    ctx.closePath(); ctx.fill();
  }

  function teken() {
    ctx.fillStyle = "#f7f8fc"; ctx.fillRect(0, 0, W, H);
    kogels.forEach(function (k) { ctx.fillStyle = "#c0272d"; ctx.fillRect(k.x - 2, k.y - 8, 4, 14); });
    vijanden.forEach(function (v) { vliegtuig(v.x, v.y, "#7c3aed", true); });
    vliegtuig(speler.x, H - 24, "#2563eb", false);
    ctx.fillStyle = "#6b7280"; ctx.font = "14px system-ui";
    ctx.fillText("Mis: " + mis + " van " + MAX_MIS, 12, H - 10);
  }

  function stop() {
    klaar = true;
    Speelhal.klaar({ score: score, gewonnen: score > 0, detail: score / 10 + " aanvallers neergehaald" });
  }

  function pos(e) {
    var r = doek.getBoundingClientRect();
    return (e.clientX - r.left) * W / r.width;
  }
  doek.addEventListener("pointermove", function (e) { if (!klaar) speler.x = Math.max(16, Math.min(W - 16, pos(e))); });
  doek.addEventListener("pointerdown", function (e) { speler.x = Math.max(16, Math.min(W - 16, pos(e))); schiet(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") speler.x = Math.max(16, speler.x - 24);
    else if (e.key === "ArrowRight") speler.x = Math.min(W - 16, speler.x + 24);
    else if (e.key === " ") schiet();
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
