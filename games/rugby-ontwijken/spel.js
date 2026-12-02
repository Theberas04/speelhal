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
  var loper, verdedigers, score, klaar, beginMs, spawnTeller;
  function nieuw() {
    loper = BR / 2; verdedigers = []; score = 0; klaar = false;
    beginMs = Date.now(); spawnTeller = 0;
    Speelhal.bezig(0);
    klad.textContent = "Sleep je loper naar links en rechts om de verdedigers te ontwijken.";
    stop();
    loop = requestAnimationFrame(kader);
  }
  function kader() {
    if (klaar) return;
    spawnTeller++;
    if (spawnTeller % 28 === 0) {
      verdedigers.push({ x: 30 + Math.random() * (BR - 60), y: -20, vy: 2.4 + Math.random() * 1.6 });
    }
    for (var i = verdedigers.length - 1; i >= 0; i--) {
      var v = verdedigers[i];
      v.y += v.vy;
      if (v.y > HO + 30) verdedigers.splice(i, 1);
      else if (Math.abs(v.x - loper) < 26 && v.y > HO - 90) { einde(); return; }
    }
    score = Math.floor((Date.now() - beginMs) / 100);
    if (score % 5 === 0) Speelhal.bezig(score);
    teken8();
    loop = requestAnimationFrame(kader);
  }
  function einde() {
    klaar = true; stop();
    klad.textContent = "Klaar: je ontweek " + (score / 10).toFixed(1) + " seconden.";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginMs, gewonnen: score > 0, detail: score + " meter opgeschoven" });
  }
  function teken8() {
    ctx.clearRect(0, 0, BR, HO);
    ctx.fillStyle = "#0f9d58";
    ctx.fillRect(0, 0, BR, HO);
    ctx.fillStyle = "#ffffff";
    for (var i = 0; i < 6; i++) ctx.fillRect(0, 40 + i * 70, BR, 6);
    for (var j = 0; j < verdedigers.length; j++) {
      ctx.beginPath();
      ctx.arc(verdedigers[j].x, verdedigers[j].y, 16, 0, Math.PI * 2);
      ctx.fillStyle = "#e03b3b";
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(loper, HO - 50, 18, 0, Math.PI * 2);
    ctx.fillStyle = "#2563eb";
    ctx.fill();
    ctx.fillStyle = "#1b1f2a";
    ctx.font = "700 20px system-ui";
    ctx.textAlign = "center";
    ctx.fillText("Afstand: " + score, BR / 2, 30);
  }
  function sleep(e) {
    var p = punt(e);
    loper = Math.max(24, Math.min(BR - 24, p.x));
  }
  cv.addEventListener("pointerdown", sleep);
  cv.addEventListener("pointermove", function (e) { if (e.buttons) sleep(e); });
  cv.addEventListener("touchmove", function (e) {
    if (e.touches.length) {
      var r = cv.getBoundingClientRect();
      loper = Math.max(24, Math.min(BR - 24, (e.touches[0].clientX - r.left) / r.width * BR));
    }
    e.preventDefault();
  }, { passive: false });
  window.spelOpnieuw = nieuw;
  nieuw();
})();