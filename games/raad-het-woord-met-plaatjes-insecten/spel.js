// Raad het woord met plaatjes: insecten: Raad het insect bij de tekening.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var canvas = document.createElement("canvas");
  canvas.width = 220; canvas.height = 170;
  canvas.style.width = "min(220px, 70vw)"; canvas.style.height = "auto";
  vlak.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var WOORDEN = ["BIJ", "VLINDER", "MIER", "LIBEL", "MUG"];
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
    if (naam === "BIJ") {
      ctx.fillStyle = "#dbeafe";
      ctx.beginPath(); ctx.ellipse(cx - 8, cy - 26, 28, 15, -0.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx + 12, cy - 28, 24, 13, -0.3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#f59e0b";
      ctx.beginPath(); ctx.ellipse(cx - 6, cy + 6, 44, 28, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#1f2937"; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(cx - 14, cy - 16); ctx.lineTo(cx - 14, cy + 28); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 2, cy - 20); ctx.lineTo(cx + 2, cy + 30); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 18, cy - 14); ctx.lineTo(cx + 18, cy + 26); ctx.stroke();
      ctx.fillStyle = "#1f2937";
      ctx.beginPath(); ctx.arc(cx + 46, cy - 2, 16, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx + 46, cy - 18); ctx.lineTo(cx + 38, cy - 40); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 46, cy - 18); ctx.lineTo(cx + 56, cy - 40); ctx.stroke();
      ctx.fillStyle = "#fff";
      ctx.beginPath(); ctx.arc(cx + 52, cy - 6, 4, 0, Math.PI * 2); ctx.fill();
    } else if (naam === "VLINDER") {
      ctx.fillStyle = "#8b5cf6";
      ctx.beginPath(); ctx.ellipse(cx - 26, cy - 16, 24, 30, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx + 26, cy - 16, 24, 30, 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx - 20, cy + 20, 18, 22, 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx + 20, cy + 20, 18, 22, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#1f2937";
      ctx.beginPath(); ctx.moveTo(cx, cy - 34); ctx.lineTo(cx, cy + 40); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy - 34); ctx.lineTo(cx - 14, cy - 52); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy - 34); ctx.lineTo(cx + 14, cy - 52); ctx.stroke();
    } else if (naam === "MIER") {
      ctx.fillStyle = "#1f2937"; ctx.strokeStyle = "#1f2937";
      ctx.beginPath(); ctx.ellipse(cx + 34, cy + 6, 20, 15, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx, cy, 13, 12, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx - 30, cy - 6, 14, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx - 4, cy - 6); ctx.lineTo(cx - 22, cy - 30); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 4, cy - 6); ctx.lineTo(cx + 22, cy - 30); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 2, cy + 8); ctx.lineTo(cx - 26, cy + 34); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 8, cy + 8); ctx.lineTo(cx + 34, cy + 34); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 2, cy + 10); ctx.lineTo(cx - 4, cy + 40); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 20, cy + 12); ctx.lineTo(cx + 42, cy + 36); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 30, cy - 18); ctx.lineTo(cx - 46, cy - 38); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 22, cy - 18); ctx.lineTo(cx - 34, cy - 42); ctx.stroke();
    } else if (naam === "LIBEL") {
      ctx.strokeStyle = "#93c5fd"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.ellipse(cx - 10, cy - 22, 42, 9, -0.12, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx + 8, cy - 20, 38, 8, -0.1, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx - 8, cy + 18, 38, 8, 0.12, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx + 8, cy + 16, 34, 7, 0.1, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.moveTo(cx - 54, cy + 6); ctx.lineTo(cx + 40, cy - 2); ctx.stroke();
      ctx.fillStyle = "#1f2937";
      ctx.beginPath(); ctx.arc(cx + 44, cy - 4, 13, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#e0f2fe";
      ctx.beginPath(); ctx.arc(cx + 49, cy - 8, 5, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = "#dbeafe"; ctx.strokeStyle = "#1f2937"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(cx - 4, cy - 16, 26, 10, -0.2, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(cx - 40, cy); ctx.lineTo(cx + 26, cy); ctx.stroke();
      ctx.fillStyle = "#1f2937";
      ctx.beginPath(); ctx.arc(cx + 34, cy, 10, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx + 40, cy - 4); ctx.lineTo(cx + 66, cy - 12); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 30, cy + 4); ctx.lineTo(cx - 44, cy + 34); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 4, cy + 4); ctx.lineTo(cx - 6, cy + 38); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 20, cy + 4); ctx.lineTo(cx + 30, cy + 36); ctx.stroke();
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
    kop.textContent = "Ronde " + (ronde + 1) + " van " + WOORDEN.length + ": welk insect is dit?";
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
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, zetten: ronde, gewonnen: score >= 40, detail: (score / 10) + " van " + WOORDEN.length + " insecten geraden" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
