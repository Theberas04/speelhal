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
  var shuttle, racket, score, klaar, wind;
  function nieuw() {
    shuttle = { x: BR / 2, y: 140, vx: 1.6, vy: 2 };
    racket = BR / 2; score = 0; wind = 0; klaar = false;
    Speelhal.bezig(0);
    klad.textContent = "Tik met je racket onder het pluimpje om het omhoog te houden.";
    stop();
    loop = requestAnimationFrame(kader);
  }
  function kader() {
    if (klaar) return;
    if (Math.random() < 0.02) wind = (Math.random() - 0.5) * 1.1;
    shuttle.vx += wind;
    shuttle.vy += 0.16;
    shuttle.x += shuttle.vx;
    shuttle.y += shuttle.vy;
    if (shuttle.x < 14) { shuttle.x = 14; shuttle.vx = Math.abs(shuttle.vx); }
    if (shuttle.x > BR - 14) { shuttle.x = BR - 14; shuttle.vx = -Math.abs(shuttle.vx); }
    if (shuttle.y > HO - 30) { einde(); return; }
    teken6();
    loop = requestAnimationFrame(kader);
  }
  function raak(p) {
    if (klaar) return;
    racket = Math.max(30, Math.min(BR - 30, p.x));
    if (Math.abs(shuttle.x - p.x) < 60 && shuttle.y > HO - 150) {
      shuttle.vy = -9.5;
      shuttle.vx = (shuttle.x - p.x) * 0.1;
      score++;
      Speelhal.bezig(score);
    }
  }
  function einde() {
    klaar = true; stop();
    klad.textContent = "Klaar: je hield het pluimpje " + score + " keer in de lucht.";
    Speelhal.klaar({ score: score, gewonnen: score > 0, detail: score + " keer in de lucht" });
  }
  function teken6() {
    ctx.clearRect(0, 0, BR, HO);
    ctx.fillStyle = "#f7f8fc";
    ctx.fillRect(0, 0, BR, HO);
    ctx.strokeStyle = "#93c5fd";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(shuttle.x + 20, shuttle.y - 30);
    ctx.lineTo(shuttle.x, shuttle.y);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(shuttle.x, shuttle.y, 8, 0, Math.PI * 2);
    ctx.fillStyle = "#e03b3b";
    ctx.fill();
    ctx.fillStyle = "#2563eb";
    ctx.fillRect(racket - 30, HO - 26, 60, 10);
    ctx.fillStyle = "#1b1f2a";
    ctx.font = "700 20px system-ui";
    ctx.textAlign = "center";
    ctx.fillText("Hooggehouden: " + score, BR / 2, 30);
  }
  cv.addEventListener("pointerdown", function (e) { raak(punt(e)); });
  cv.addEventListener("touchmove", function (e) {
    if (e.touches.length) {
      var r = cv.getBoundingClientRect();
      raak({ x: (e.touches[0].clientX - r.left) / r.width * BR, y: HO - 20 });
    }
    e.preventDefault();
  }, { passive: false });
  window.spelOpnieuw = nieuw;
  nieuw();
})();