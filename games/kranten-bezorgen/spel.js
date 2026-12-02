// Kranten bezorgen: gooi de krant in de bus op het juiste moment.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 480; doek.height = 300;
  doek.style.maxWidth = "100%"; doek.style.touchAction = "none";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var W = 480, H = 300;

  var maat, richting, zoneStart, zoneBreed, score, mis, klaar, loper, vorige, klok;

  function nieuw() {
    maat = 0; richting = 1; zoneStart = 0.6; zoneBreed = 0.18;
    score = 0; mis = 0; klaar = false; klok = 0; vorige = 0;
    Speelhal.bezig(0);
    if (loper) cancelAnimationFrame(loper);
    loper = requestAnimationFrame(lus);
  }

  function lus(t) {
    var dt = vorige ? Math.min(0.05, (t - vorige) / 1000) : 0;
    vorige = t; stap(dt); teken();
    if (!klaar) loper = requestAnimationFrame(lus);
  }

  function stap(dt) {
    klok += dt;
    var snelheid = 0.6 + Math.min(0.9, klok * 0.01);
    maat += richting * snelheid * dt;
    if (maat > 1) { maat = 1; richting = -1; }
    if (maat < 0) { maat = 0; richting = 1; }
  }

  function gooi() {
    if (klaar) return;
    if (maat >= zoneStart && maat <= zoneStart + zoneBreed) {
      score += 10; Speelhal.bezig(score);
      zoneStart = 0.08 + Math.random() * (0.84 - zoneBreed);
    } else {
      mis++;
      if (mis >= 3) return stop();
    }
  }

  function teken() {
    ctx.fillStyle = "#eef4ff"; ctx.fillRect(0, 0, W, H);
    // bussen
    for (var b = 0; b < 4; b++) {
      var bx = 40 + b * 110;
      ctx.fillStyle = "#c0272d"; ctx.fillRect(bx, 120, 70, 90);
      ctx.fillStyle = "#7a1a1e"; ctx.fillRect(bx + 8, 132, 54, 20);
      ctx.fillStyle = "#1b1f2a"; ctx.font = "13px system-ui"; ctx.fillText("POST", bx + 16, 148);
    }
    // persoon
    ctx.fillStyle = "#2563eb";
    ctx.beginPath(); ctx.arc(60, 250, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(48, 262, 24, 30);
    // krachtbalk
    var x0 = 90, x1 = W - 40, y = H - 20;
    ctx.fillStyle = "#d7dbe7"; ctx.fillRect(x0, y - 12, x1 - x0, 16);
    ctx.fillStyle = "rgba(15,157,88,.35)";
    ctx.fillRect(x0 + zoneStart * (x1 - x0), y - 12, zoneBreed * (x1 - x0), 16);
    ctx.strokeStyle = "#0f9d58"; ctx.lineWidth = 2; ctx.strokeRect(x0 + zoneStart * (x1 - x0), y - 12, zoneBreed * (x1 - x0), 16);
    ctx.fillStyle = "#1b1f2a"; ctx.fillRect(x0 + maat * (x1 - x0) - 2, y - 16, 4, 24);
    ctx.fillStyle = "#1b1f2a"; ctx.font = "15px system-ui";
    ctx.fillText("Score: " + score + "   Gemist: " + mis + "/3", 12, 26);
  }

  function stop() {
    klaar = true;
    Speelhal.klaar({ score: score, gewonnen: score > 0, detail: score / 10 + " kranten bezorgd" });
  }

  doek.addEventListener("pointerdown", gooi);
  document.addEventListener("keydown", function (e) { if (e.key === " ") gooi(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
