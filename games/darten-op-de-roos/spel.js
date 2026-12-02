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
  var score, worpen, MAX = 9, doelen;
  function nieuw() {
    score = 0; worpen = 0; klaar = false; doelen = [];
    Speelhal.bezig(0);
    klad.textContent = "Tik op het bord om te gooien. De roos geeft de meeste punten.";
    teken();
  }
  function gooi(p) {
    if (klaar) return;
    var cx = BR / 2, cy = 240;
    var d = Math.hypot(p.x - cx, p.y - cy) / (BR * 0.42);
    var punten = d < 0.08 ? 50 : d < 0.2 ? 25 : d < 0.45 ? 20 : d < 0.7 ? 15 : d < 0.9 ? 10 : 0;
    doelen.push({ x: p.x, y: p.y });
    worpen++;
    score += punten;
    Speelhal.bezig(score);
    teken();
    if (worpen >= MAX) {
      klaar = true;
      Speelhal.klaar({ score: score, zetten: worpen, gewonnen: true, detail: worpen + " pijlen, " + score + " punten" });
    }
  }
  function teken() {
    ctx.clearRect(0, 0, BR, HO);
    var cx = BR / 2, cy = 240;
    var ringen = [["#eef1f9", 0.9], ["#dbeafe", 0.7], ["#bfdbfe", 0.45], ["#93c5fd", 0.2], ["#60a5fa", 0.08]];
    for (var i = 0; i < ringen.length; i++) {
      ctx.beginPath();
      ctx.arc(cx, cy, ringen[i][1] * BR * 0.42, 0, Math.PI * 2);
      ctx.fillStyle = ringen[i][0];
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#1b1f2a";
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx.fillStyle = "#e03b3b";
    ctx.fill();
    for (var j = 0; j < doelen.length; j++) {
      var p = doelen[j];
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x - 6, p.y + 12);
      ctx.lineTo(p.x + 6, p.y + 12);
      ctx.closePath();
      ctx.fillStyle = "#111827";
      ctx.fill();
    }
    ctx.fillStyle = "#1b1f2a";
    ctx.font = "700 20px system-ui";
    ctx.textAlign = "center";
    ctx.fillText("Punten: " + score + "  (" + worpen + "/" + MAX + ")", BR / 2, 30);
  }
  cv.addEventListener("pointerdown", function (e) { gooi(punt(e)); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();