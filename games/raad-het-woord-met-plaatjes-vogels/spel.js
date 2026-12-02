// Raad het woord met plaatjes: vogels: Raad het vogel bij de tekening.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var canvas = document.createElement("canvas");
  canvas.width = 220; canvas.height = 170;
  canvas.style.width = "min(220px, 70vw)"; canvas.style.height = "auto";
  vlak.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var WOORDEN = ["UIL", "PINGUIN", "FLAMINGO", "EEND", "PAPEAAI"];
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
    if (naam === "UIL") {
      ctx.fillStyle = "#b08968";
      ctx.beginPath(); ctx.ellipse(cx, cy + 6, 52, 56, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 40, cy - 34); ctx.lineTo(cx - 54, cy - 72); ctx.lineTo(cx - 16, cy - 54); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 40, cy - 34); ctx.lineTo(cx + 54, cy - 72); ctx.lineTo(cx + 16, cy - 54); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fff";
      ctx.beginPath(); ctx.arc(cx - 20, cy - 6, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 20, cy - 6, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#1f2937";
      ctx.beginPath(); ctx.arc(cx - 20, cy - 6, 8, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + 20, cy - 6, 8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#e0a93d";
      ctx.beginPath(); ctx.moveTo(cx, cy + 8); ctx.lineTo(cx - 9, cy + 26); ctx.lineTo(cx + 9, cy + 26); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (naam === "PINGUIN") {
      ctx.fillStyle = "#1f2937";
      ctx.beginPath(); ctx.ellipse(cx - 40, cy + 8, 12, 32, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx + 40, cy + 8, 12, 32, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx, cy, 40, 58, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fff";
      ctx.beginPath(); ctx.ellipse(cx, cy + 10, 26, 42, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#f59e0b";
      ctx.beginPath(); ctx.moveTo(cx, cy - 34); ctx.lineTo(cx - 11, cy - 22); ctx.lineTo(cx + 11, cy - 22); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx - 16, cy + 62, 12, 7, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx + 16, cy + 62, 12, 7, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.beginPath(); ctx.arc(cx - 14, cy - 40, 6, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + 14, cy - 40, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#1f2937";
      ctx.beginPath(); ctx.arc(cx - 14, cy - 40, 3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + 14, cy - 40, 3, 0, Math.PI * 2); ctx.fill();
    } else if (naam === "FLAMINGO") {
      ctx.fillStyle = "#f7a8c4";
      ctx.beginPath(); ctx.ellipse(cx + 12, cy + 10, 46, 26, -0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#f7a8c4"; ctx.lineWidth = 14;
      ctx.beginPath(); ctx.moveTo(cx - 30, cy + 2); ctx.quadraticCurveTo(cx - 60, cy - 34, cx - 30, cy - 56); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx - 30, cy - 60, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#1f2937";
      ctx.beginPath(); ctx.moveTo(cx - 40, cy - 58); ctx.lineTo(cx - 62, cy - 48); ctx.lineTo(cx - 38, cy - 44); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.arc(cx - 34, cy - 64, 3, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(cx + 8, cy + 30); ctx.lineTo(cx + 8, cy + 66); ctx.lineTo(cx - 4, cy + 70); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 8, cy + 66); ctx.lineTo(cx + 20, cy + 70); ctx.stroke();
      ctx.lineWidth = 3;
    } else if (naam === "EEND") {
      ctx.fillStyle = "#e7c26b";
      ctx.beginPath(); ctx.ellipse(cx, cy + 14, 54, 34, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 30, cy - 22, 25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 50, cy + 2); ctx.lineTo(cx - 78, cy - 10); ctx.lineTo(cx - 50, cy + 22); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#f59e0b";
      ctx.beginPath(); ctx.moveTo(cx + 50, cy - 26); ctx.lineTo(cx + 80, cy - 18); ctx.lineTo(cx + 50, cy - 10); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#1f2937";
      ctx.beginPath(); ctx.arc(cx + 30, cy - 30, 4, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = "#22a06b";
      ctx.beginPath(); ctx.ellipse(cx, cy + 8, 38, 50, -0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx - 6, cy - 40, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#1f8f5f";
      ctx.beginPath(); ctx.moveTo(cx + 16, cy + 42); ctx.lineTo(cx + 58, cy + 74); ctx.lineTo(cx + 26, cy + 74); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx + 24, cy + 12, 15, 34, -0.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#f59e0b";
      ctx.beginPath(); ctx.moveTo(cx - 26, cy - 46); ctx.quadraticCurveTo(cx - 52, cy - 40, cx - 32, cy - 20); ctx.quadraticCurveTo(cx - 26, cy - 34, cx - 26, cy - 46); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fff";
      ctx.beginPath(); ctx.arc(cx - 2, cy - 46, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#1f2937";
      ctx.beginPath(); ctx.arc(cx - 2, cy - 46, 3, 0, Math.PI * 2); ctx.fill();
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
    kop.textContent = "Ronde " + (ronde + 1) + " van " + WOORDEN.length + ": welke vogel is dit?";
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
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, zetten: ronde, gewonnen: score >= 40, detail: (score / 10) + " van " + WOORDEN.length + " vogels geraden" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
