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
  var balX, balY, vx, vy, paddle, score, doelX;
  function nieuw() {
    balX = BR / 2; balY = 120; vx = 2.6; vy = 3.4; paddle = BR / 2; score = 0; klaar = false; doelX = BR / 2;
    Speelhal.bezig(0);
    klad.textContent = "Sleep met je vinger; de bal stuitert terug van je plankje.";
    stop();
    loop = requestAnimationFrame(kader);
  }
  function kader() {
    if (klaar) return;
    balX += vx; balY += vy;
    if (balX < 12) { balX = 12; vx = Math.abs(vx); }
    if (balX > BR - 12) { balX = BR - 12; vx = -Math.abs(vx); }
    if (balY < 12) { balY = 12; vy = Math.abs(vy); }
    if (balY > HO - 46) {
      if (Math.abs(balX - paddle) < 48) {
        balY = HO - 46;
        vy = -Math.abs(vy);
        vx += (balX - paddle) * 0.05;
        score++;
        Speelhal.bezig(score);
        vx *= 1.03;
        vy *= 1.03;
      } else {
        einde();
        return;
      }
    }
    teken5();
    loop = requestAnimationFrame(kader);
  }
  function einde() {
    klaar = true; stop();
    klad.textContent = "Klaar: rally van " + score + " slagen.";
    Speelhal.klaar({ score: score, gewonnen: score > 0, detail: "rally van " + score });
  }
  function teken5() {
    ctx.clearRect(0, 0, BR, HO);
    ctx.fillStyle = "#f7f8fc";
    ctx.fillRect(0, 0, BR, HO);
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(8, HO / 2);
    ctx.lineTo(BR - 8, HO / 2);
    ctx.stroke();
    ctx.fillStyle = "#2563eb";
    ctx.fillRect(paddle - 48, HO - 34, 48 * 2, 12);
    ctx.beginPath();
    ctx.arc(balX, balY, 9, 0, Math.PI * 2);
    ctx.fillStyle = "#d9d400";
    ctx.fill();
    ctx.fillStyle = "#1b1f2a";
    ctx.font = "700 20px system-ui";
    ctx.textAlign = "center";
    ctx.fillText("Rally: " + score, BR / 2, 30);
  }
  function beweeg(e) {
    var p = punt(e);
    paddle = Math.max(48, Math.min(BR - 48, p.x));
  }
  cv.addEventListener("pointerdown", beweeg);
  cv.addEventListener("pointermove", function (e) { if (e.buttons) beweeg(e); });
  cv.addEventListener("touchmove", function (e) {
    if (e.touches.length) {
      var r = cv.getBoundingClientRect();
      paddle = Math.max(48, Math.min(BR - 48, (e.touches[0].clientX - r.left) / r.width * BR));
    }
    e.preventDefault();
  }, { passive: false });
  window.spelOpnieuw = nieuw;
  nieuw();
})();