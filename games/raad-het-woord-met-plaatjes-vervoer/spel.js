// Raad het woord met plaatjes: vervoer -- raad het vervoermiddel bij de tekening.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var canvas = document.createElement("canvas");
  canvas.width = 240; canvas.height = 170;
  canvas.style.width = "min(240px, 72vw)"; canvas.style.height = "auto";
  vlak.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var SOORTEN = ["AUTO", "FIETS", "BOOT", "TREIN", "VLIEGTUIG"];
  var ronde, score, klaar, beginTijd;
  var kop = document.createElement("p"); kop.className = "klad";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(2, minmax(110px, 1fr))";
  rooster.style.gap = "10px";
  vlak.appendChild(kop); vlak.appendChild(rooster);

  function schud(a) { for (var j = a.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[r]; a[r] = t; } return a; }

  function tekenVoertuig(naam) {
    ctx.clearRect(0, 0, 240, 170);
    ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, 240, 170);
    ctx.strokeStyle = "#1f2937"; ctx.lineWidth = 3; ctx.fillStyle = "#eef1f8";
    var cx = 120, cy = 90;
    if (naam === "AUTO") {
      ctx.beginPath(); ctx.moveTo(cx - 70, cy + 10); ctx.lineTo(cx - 70, cy - 8); ctx.lineTo(cx - 40, cy - 8);
      ctx.lineTo(cx - 24, cy - 30); ctx.lineTo(cx + 30, cy - 30); ctx.lineTo(cx + 48, cy - 8);
      ctx.lineTo(cx + 70, cy - 8); ctx.lineTo(cx + 70, cy + 10); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx - 40, cy + 12, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 40, cy + 12, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (naam === "FIETS") {
      ctx.beginPath(); ctx.arc(cx - 45, cy + 20, 24, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 45, cy + 20, 24, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 45, cy + 20); ctx.lineTo(cx - 5, cy + 20); ctx.lineTo(cx + 10, cy - 10);
      ctx.lineTo(cx - 25, cy - 10); ctx.lineTo(cx - 5, cy + 20); ctx.moveTo(cx + 10, cy - 10); ctx.lineTo(cx + 45, cy + 20);
      ctx.moveTo(cx - 25, cy - 10); ctx.lineTo(cx - 30, cy - 22); ctx.stroke();
    } else if (naam === "BOOT") {
      ctx.beginPath(); ctx.moveTo(cx - 60, cy + 10); ctx.lineTo(cx + 60, cy + 10); ctx.lineTo(cx + 40, cy + 34);
      ctx.lineTo(cx - 40, cy + 34); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy + 10); ctx.lineTo(cx, cy - 40); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy - 40); ctx.lineTo(cx + 40, cy - 2); ctx.lineTo(cx, cy + 4); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (naam === "TREIN") {
      ctx.beginPath(); ctx.moveTo(cx - 55, cy + 20); ctx.lineTo(cx - 55, cy - 20); ctx.lineTo(cx + 55, cy - 20);
      ctx.lineTo(cx + 55, cy + 20); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx - 34, cy + 24, 9, 0, Math.PI * 2); ctx.arc(cx + 34, cy + 24, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#8aa0c8"; ctx.fillRect(cx - 40, cy - 12, 24, 18); ctx.fillRect(cx + 16, cy - 12, 24, 18);
    } else {
      ctx.beginPath(); ctx.ellipse(cx, cy, 66, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 20, cy); ctx.lineTo(cx + 6, cy - 40); ctx.lineTo(cx + 26, cy); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 6, cy - 40); ctx.lineTo(cx + 60, cy - 30); ctx.lineTo(cx + 26, cy - 6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 6, cy - 40); ctx.lineTo(cx - 4, cy); ctx.stroke();
    }
  }

  function nieuw() {
    ronde = 0; score = 0; klaar = false; beginTijd = Date.now();
    Speelhal.bezig(0);
    toon();
  }

  function toon() {
    if (ronde >= SOORTEN.length) return einde();
    var juist = SOORTEN[ronde];
    tekenVoertuig(juist);
    kop.textContent = "Ronde " + (ronde + 1) + " van " + SOORTEN.length + ": welk vervoermiddel is dit?";
    var opties = [juist];
    while (opties.length < 4) { var d = SOORTEN[Math.floor(Math.random() * SOORTEN.length)]; if (opties.indexOf(d) < 0) opties.push(d); }
    rooster.innerHTML = "";
    schud(opties).forEach(function (d) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "font-size:1.02rem;padding:.8rem;font-weight:600";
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
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, zetten: ronde, gewonnen: score >= 30,
      detail: (score / 10) + " van " + SOORTEN.length + " geraden" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
