(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var BR = 360, HO = 480;
  var cv = document.createElement("canvas");
  cv.width = BR; cv.height = HO;
  cv.style.touchAction = "none";
  cv.style.maxWidth = "100%";
  vlak.appendChild(cv);
  var ctx = cv.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);
  var klaar = false, loop = null;
  function stop() { if (loop) { cancelAnimationFrame(loop); loop = null; } }
  function punt(e) {
    var r = cv.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width * BR, y: (e.clientY - r.top) / r.height * HO };
  }
  var keeper, ballen, gemaakt, score, klaar, beginMs, rest;
  function nieuw() {
    keeper = BR / 2; ballen = []; gemaakt = 0; score = 0; klaar = false;
    beginMs = Date.now();
    Speelhal.bezig(0);
    klad.textContent = "Tik waar de bal komt om de keeper te laten duiken.";
    spawn();
    stop();
    loop = requestAnimationFrame(kader);
  }
  function spawn() {
    ballen.push({ x: 70 + Math.random() * (BR - 140), y: HO - 20, vy: -3.4 });
  }
  function kader() {
    if (klaar) return;
    for (var i = ballen.length - 1; i >= 0; i--) {
      var b = ballen[i];
      b.y += b.vy;
      if (b.y < 160) {
        if (Math.abs(b.x - keeper) < 40) { score += 10; Speelhal.bezig(score); }
        gemaakt++;
        ballen.splice(i, 1);
        if (gemaakt >= 12) { einde(); return; }
        if (ballen.length === 0) spawn();
      }
    }
    if (ballen.length === 0) spawn();
    rest = 60 - (Date.now() - beginMs) / 1000;
    if (rest <= 0) { einde(); return; }
    teken3();
    loop = requestAnimationFrame(kader);
  }
  function einde() {
    klaar = true; stop();
    klad.textContent = "Klaar: " + score + " punten uit " + gemaakt + " ballen.";
    Speelhal.klaar({ score: score, gewonnen: score >= 60, detail: gemaakt + " ballen" });
  }
  function teken3() {
    ctx.clearRect(0, 0, BR, HO);
    ctx.fillStyle = "#f7f8fc";
    ctx.fillRect(0, 0, BR, HO);
    ctx.strokeStyle = "#1b1f2a";
    ctx.lineWidth = 5;
    ctx.strokeRect(60, 90, BR - 120, 130);
    ctx.fillStyle = "#0f9d58";
    ctx.fillRect(keeper - 32, 205, 64, 14);
    for (var i = 0; i < ballen.length; i++) {
      ctx.beginPath();
      ctx.arc(ballen[i].x, ballen[i].y, 12, 0, Math.PI * 2);
      ctx.fillStyle = "#111827";
      ctx.fill();
    }
    ctx.fillStyle = "#1b1f2a";
    ctx.font = "700 20px system-ui";
    ctx.textAlign = "center";
    ctx.fillText("Reddingen: " + score / 10 + "   Tijd " + Math.max(0, Math.ceil(rest)), BR / 2, 34);
  }
  cv.addEventListener("pointerdown", function (e) {
    keeper = Math.max(70, Math.min(BR - 70, punt(e).x));
  });
  window.spelOpnieuw = nieuw;
  nieuw();
})();