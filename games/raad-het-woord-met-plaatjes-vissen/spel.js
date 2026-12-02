// Raad het woord met plaatjes: vissen: Raad het vis bij de tekening.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var canvas = document.createElement("canvas");
  canvas.width = 220; canvas.height = 170;
  canvas.style.width = "min(220px, 70vw)"; canvas.style.height = "auto";
  vlak.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var WOORDEN = ["HAAI", "ZEEPAAARDJE", "GOUVIS", "ROG", "SNOEK"];
  var ronde, score, klaar, beginTijd;
  var kop = document.createElement("p"); kop.className = "klad";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(2, minmax(110px, 1fr))";
  rooster.style.gap = "10px";
  vlak.appendChild(kop); vlak.appendChild(rooster);

  function schud(a) { for (var j = a.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[r]; a[r] = t; } return a; }

  function tekenDier(naam) {
    ctx.clearRect(0, 0, 220, 170);
    ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, 220, 170);
    ctx.strokeStyle = "#1f2937"; ctx.lineWidth = 3; ctx.lineCap = "round";
    var cx = 110, cy = 90;
    if (naam === "HAAI") {
      ctx.fillStyle = "#6b7a8f";
      ctx.beginPath(); ctx.moveTo(cx - 60, cy + 4);
      ctx.quadraticCurveTo(cx - 6, cy - 40, cx + 58, cy - 4);
      ctx.quadraticCurveTo(cx - 6, cy + 22, cx - 60, cy + 4); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#5a6b80";
      ctx.beginPath(); ctx.moveTo(cx - 8, cy - 30); ctx.lineTo(cx + 8, cy - 62); ctx.lineTo(cx + 26, cy - 22); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 58, cy + 2); ctx.lineTo(cx - 88, cy - 26); ctx.lineTo(cx - 82, cy + 22); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#1f2937";
      ctx.beginPath(); ctx.arc(cx + 40, cy - 8, 4, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(cx + 20, cy + 2); ctx.lineTo(cx + 20, cy + 16); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 30, cy + 2); ctx.lineTo(cx + 30, cy + 16); ctx.stroke();
    } else if (naam === "ZEEPAAARDJE") {
      ctx.strokeStyle = "#d97706"; ctx.lineWidth = 9;
      ctx.beginPath(); ctx.moveTo(cx - 4, cy - 52);
      ctx.quadraticCurveTo(cx + 34, cy - 30, cx + 8, cy - 2);
      ctx.quadraticCurveTo(cx - 18, cy + 24, cx + 10, cy + 50); ctx.stroke();
      ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(cx - 4, cy - 52); ctx.lineTo(cx - 34, cy - 50); ctx.stroke();
      ctx.fillStyle = "#d97706";
      ctx.beginPath(); ctx.arc(cx - 2, cy - 54, 13, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(cx + 16, cy - 34); ctx.lineTo(cx + 34, cy - 26); ctx.lineTo(cx + 14, cy - 16); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#1f2937";
      ctx.beginPath(); ctx.arc(cx + 2, cy - 58, 3, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx + 10, cy + 52, 8, 0.6, 3.6); ctx.stroke();
    } else if (naam === "GOUVIS") {
      ctx.fillStyle = "#f59e0b";
      ctx.beginPath(); ctx.ellipse(cx - 6, cy, 46, 30, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fb923c";
      ctx.beginPath(); ctx.moveTo(cx + 36, cy); ctx.lineTo(cx + 80, cy - 28); ctx.lineTo(cx + 70, cy); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 36, cy); ctx.lineTo(cx + 80, cy + 28); ctx.lineTo(cx + 70, cy); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 6, cy - 28); ctx.lineTo(cx + 8, cy - 52); ctx.lineTo(cx + 24, cy - 24); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fff";
      ctx.beginPath(); ctx.arc(cx - 30, cy - 8, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#1f2937";
      ctx.beginPath(); ctx.arc(cx - 30, cy - 8, 4, 0, Math.PI * 2); ctx.fill();
    } else if (naam === "ROG") {
      ctx.fillStyle = "#8a93a5";
      ctx.beginPath(); ctx.moveTo(cx, cy - 42); ctx.lineTo(cx + 66, cy + 8); ctx.lineTo(cx, cy + 30); ctx.lineTo(cx - 66, cy + 8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy + 30); ctx.lineTo(cx, cy + 72); ctx.stroke();
      ctx.fillStyle = "#1f2937";
      ctx.beginPath(); ctx.arc(cx - 26, cy - 2, 4, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + 26, cy - 2, 4, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = "#4d7c3f";
      ctx.beginPath(); ctx.moveTo(cx - 84, cy + 2);
      ctx.quadraticCurveTo(cx - 10, cy - 24, cx + 44, cy - 6);
      ctx.quadraticCurveTo(cx - 10, cy + 20, cx - 84, cy + 2); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#3f6b35";
      ctx.beginPath(); ctx.moveTo(cx - 10, cy - 18); ctx.lineTo(cx + 6, cy - 42); ctx.lineTo(cx + 24, cy - 14); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 82, cy); ctx.lineTo(cx - 106, cy - 20); ctx.lineTo(cx - 100, cy + 16); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#1f2937"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx + 44, cy - 6); ctx.lineTo(cx + 86, cy - 4); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 40, cy + 2); ctx.lineTo(cx + 80, cy + 10); ctx.stroke();
      ctx.fillStyle = "#1f2937";
      ctx.beginPath(); ctx.arc(cx + 24, cy - 8, 4, 0, Math.PI * 2); ctx.fill();
    }  }

  function nieuw() {
    ronde = 0; score = 0; klaar = false; beginTijd = Date.now();
    Speelhal.bezig(0);
    toon();
  }

  function toon() {
    if (ronde >= WOORDEN.length) return einde();
    var juist = WOORDEN[ronde];
    tekenDier(juist);
    kop.textContent = "Ronde " + (ronde + 1) + " van " + WOORDEN.length + ": welke vis is dit?";
    var opties = [juist];
    while (opties.length < 4) { var d = WOORDEN[Math.floor(Math.random() * WOORDEN.length)]; if (opties.indexOf(d) < 0) opties.push(d); }
    rooster.innerHTML = "";
    schud(opties).forEach(function (d) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "font-size:1.05rem;padding:.7rem;font-weight:600";
      b.textContent = d;
      b.addEventListener("click", function () {
        if (klaar) return;
        if (d === juist) { score += 10; Speelhal.bezig(score); ronde++; toon(); }
        else kop.textContent = "Niet goed. Kijk nog eens naar de tekening.";
      });
      rooster.appendChild(b);
    });
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, zetten: ronde, gewonnen: score >= 40, detail: (score / 10) + " van " + WOORDEN.length + " vissen geraden" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
