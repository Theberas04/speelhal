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
  var balX, balY, vx, vy, score, klaar;
  var NET = 180;
  function nieuw() {
    balX = 110; balY = 200; vx = 2; vy = 3;
    score = 0; klaar = false;
    Speelhal.bezig(0);
    klad.textContent = "Tik als de bal aan jouw kant is om hem over het net te spelen.";
    stop();
    loop = requestAnimationFrame(kader);
  }
  function kader() {
    if (klaar) return;
    vy += 0.22;
    balX += vx; balY += vy;
    if (balX < 12) { balX = 12; vx = Math.abs(vx); }
    if (balX > BR - 12) { balX = BR - 12; vx = -Math.abs(vx); }
    if (balY < 12) { balY = 12; vy = Math.abs(vy); }
    if ((vx > 0 && balX > NET - 6 && balX < NET + 6) || (vx < 0 && balX > NET - 6 && balX < NET + 6)) {
      if (balY > 90) { vx = -vx; balX = vx > 0 ? NET + 6 : NET - 6; }
    }
    if (balY > HO - 16) {
      if (balX < NET) { einde(); return; }
      balY = HO - 16; vy = -Math.abs(vy) * 0.9; vx = -Math.abs(vx);
    }
    teken7();
    loop = requestAnimationFrame(kader);
  }
  function raak(p) {
    if (klaar) return;
    if (p.x < NET && balY > 120) {
      vy = -10; vx = 3.2; score++;
      Speelhal.bezig(score);
    }
  }
  function einde() {
    klaar = true; stop();
    klad.textContent = "Klaar: je speelde de bal " + score + " keer over.";
    Speelhal.klaar({ score: score, gewonnen: score > 0, detail: score + " keer over het net" });
  }
  function teken7() {
    ctx.clearRect(0, 0, BR, HO);
    ctx.fillStyle = "#f7f8fc";
    ctx.fillRect(0, 0, BR, HO);
    ctx.fillStyle = "#6b7280";
    ctx.fillRect(NET, HO - 120, 5, 120);
    for (var i = 0; i < 6; i++) {
      ctx.fillRect(NET - 10, HO - 120 + i * 20, 25, 2);
    }
    ctx.beginPath();
    ctx.arc(balX, balY, 12, 0, Math.PI * 2);
    ctx.fillStyle = "#d97706";
    ctx.fill();
    ctx.strokeStyle = "#7c2d12";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#1b1f2a";
    ctx.font = "700 20px system-ui";
    ctx.textAlign = "center";
    ctx.fillText("Over het net: " + score, BR / 2, 30);
  }
  cv.addEventListener("pointerdown", function (e) { raak(punt(e)); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();