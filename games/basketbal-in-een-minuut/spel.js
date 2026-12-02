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
  var bal, hoopX, richting, score, klaarBal, beginMs, rest;
  function nieuw() {
    bal = { x: BR / 2, y: HO - 60, vx: 0, vy: 0, actief: false, gescoord: false };
    hoopX = BR / 2; richting = 1; score = 0; rest = 60; klaar = false;
    beginMs = Date.now();
    Speelhal.bezig(0);
    klad.textContent = "Tik omhoog te schieten; mik op de mand.";
    stop();
    loop = requestAnimationFrame(kader);
  }
  function schiet(p) {
    if (klaar || bal.actief) return;
    bal.actief = true; bal.gescoord = false;
    bal.vx = (p.x - bal.x) * 0.05;
    bal.vy = -13.5;
  }
  function kader() {
    if (klaar) return;
    var hoopY = 190;
    hoopX += richting * 2.2;
    if (hoopX < 60 || hoopX > BR - 60) richting = -richting;
    if (bal.actief) {
      bal.vy += 0.38;
      bal.x += bal.vx; bal.y += bal.vy;
      if (!bal.gescoord && bal.vy < 0 && Math.abs(bal.y - hoopY) < 14 && Math.abs(bal.x - hoopX) < 26) {
        bal.gescoord = true; score += 2; Speelhal.bezig(score);
      }
      if (bal.y > HO + 40) { bal = { x: BR / 2, y: HO - 60, vx: 0, vy: 0, actief: false, gescoord: false }; }
    }
    rest = 60 - (Date.now() - beginMs) / 1000;
    if (rest <= 0) { einde(); return; }
    teken2();
    loop = requestAnimationFrame(kader);
  }
  function einde() {
    klaar = true; stop();
    klad.textContent = "Klaar: " + score + " punten.";
    Speelhal.klaar({ score: score, gewonnen: score > 0, detail: score + " punten in een minuut" });
  }
  function teken2() {
    ctx.clearRect(0, 0, BR, HO);
    ctx.fillStyle = "#f7f8fc";
    ctx.fillRect(0, 0, BR, HO);
    ctx.fillStyle = "#e03b3b";
    ctx.fillRect(hoopX - 32, 150, 64, 8);
    ctx.fillRect(hoopX - 32, 150, 6, 60);
    ctx.fillRect(hoopX + 26, 150, 6, 60);
    ctx.beginPath();
    ctx.arc(bal.x, bal.y, 15, 0, Math.PI * 2);
    ctx.fillStyle = "#d97706";
    ctx.fill();
    ctx.strokeStyle = "#7c2d12";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#1b1f2a";
    ctx.font = "700 20px system-ui";
    ctx.textAlign = "center";
    ctx.fillText("Punten " + score + "   Tijd " + Math.max(0, Math.ceil(rest)), BR / 2, 34);
  }
  cv.addEventListener("pointerdown", function (e) { schiet(punt(e)); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();