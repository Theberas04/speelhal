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
  var fase, schotX, keeperX, score, beurt, klaar;
  function nieuw() {
    fase = "klaar"; schotX = BR / 2; keeperX = BR / 2; score = 0; beurt = 0; klaar = false;
    Speelhal.bezig(0);
    klad.textContent = "Kies links, midden of rechts: tik waar je schiet. Met effect krult de bal.";
    teken4();
  }
  function schiet(p) {
    if (klaar || fase !== "klaar") return;
    var zone = p.x < BR / 3 ? 0 : p.x < 2 * BR / 3 ? 1 : 2;
    schotX = [70, BR / 2, BR - 70][zone];
    var keeperZone = Math.floor(Math.random() * 3);
    keeperX = [70, BR / 2, BR - 70][keeperZone];
    beurt++;
    fase = "vliegt";
    teken4();
    setTimeout(function () {
      if (klaar) return;
      if (zone !== keeperZone) { score += 10; Speelhal.bezig(score); klad.textContent = "Doelpunt!"; }
      else klad.textContent = "Gepakt door de keeper.";
      fase = "klaar";
      teken4();
      if (beurt >= 5) einde();
    }, 900);
  }
  function einde() {
    klaar = true;
    klad.textContent = "Klaar: " + score + " punten uit 5 strafschoppen.";
    Speelhal.klaar({ score: score, gewonnen: score >= 30, detail: score / 10 + " van 5 benut" });
  }
  function teken4() {
    ctx.clearRect(0, 0, BR, HO);
    ctx.fillStyle = "#f7f8fc";
    ctx.fillRect(0, 0, BR, HO);
    ctx.strokeStyle = "#1b1f2a";
    ctx.lineWidth = 5;
    ctx.strokeRect(40, 70, BR - 80, 130);
    ctx.fillStyle = "#d97706";
    ctx.beginPath();
    ctx.arc(keeperX, 200, 22, 0, Math.PI * 2);
    ctx.fill();
    if (fase === "vliegt") {
      ctx.beginPath();
      ctx.moveTo(BR / 2, HO - 30);
      ctx.quadraticCurveTo(schotX + (schotX - BR / 2) * 0.6, 260, schotX, 130);
      ctx.strokeStyle = "#111827";
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(schotX, 130, 12, 0, Math.PI * 2);
      ctx.fillStyle = "#111827";
      ctx.fill();
    }
    ctx.fillStyle = "#1b1f2a";
    ctx.font = "700 20px system-ui";
    ctx.textAlign = "center";
    ctx.fillText("Punten " + score + "   Strafschop " + Math.min(beurt + (fase === "klaar" ? 1 : 0), 5) + "/5", BR / 2, 34);
  }
  cv.addEventListener("pointerdown", function (e) { schiet(punt(e)); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();