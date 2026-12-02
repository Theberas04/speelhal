// Raad het woord met plaatjes: dieren -- raad het dier bij de tekening.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var canvas = document.createElement("canvas");
  canvas.width = 220; canvas.height = 170;
  canvas.style.width = "min(220px, 70vw)"; canvas.style.height = "auto";
  vlak.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var DIEREN = ["KAT", "VIS", "VLINDER", "SLANG", "KONIJN"];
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
    ctx.strokeStyle = "#1f2937"; ctx.lineWidth = 3; ctx.fillStyle = "#f1f2f7";
    var cx = 110, cy = 90;
    if (naam === "KAT") {
      ctx.beginPath(); ctx.arc(cx, cy, 42, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 34, cy - 22); ctx.lineTo(cx - 42, cy - 58); ctx.lineTo(cx - 14, cy - 38); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 34, cy - 22); ctx.lineTo(cx + 42, cy - 58); ctx.lineTo(cx + 14, cy - 38); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#1f2937";
      ctx.beginPath(); ctx.arc(cx - 14, cy - 4, 4, 0, Math.PI * 2); ctx.arc(cx + 14, cy - 4, 4, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(cx, cy + 10); ctx.lineTo(cx, cy + 20); ctx.stroke();
    } else if (naam === "VIS") {
      ctx.beginPath(); ctx.ellipse(cx, cy, 52, 30, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 50, cy); ctx.lineTo(cx - 84, cy - 22); ctx.lineTo(cx - 84, cy + 22); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#1f2937";
      ctx.beginPath(); ctx.arc(cx + 22, cy - 6, 5, 0, Math.PI * 2); ctx.fill();
    } else if (naam === "VLINDER") {
      ctx.beginPath(); ctx.ellipse(cx - 26, cy - 14, 24, 30, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx + 26, cy - 14, 24, 30, 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx - 20, cy + 20, 18, 22, 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx + 20, cy + 20, 18, 22, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#1f2937"; ctx.beginPath(); ctx.moveTo(cx, cy - 30); ctx.lineTo(cx, cy + 36); ctx.stroke();
    } else if (naam === "SLANG") {
      ctx.beginPath(); ctx.lineWidth = 12;
      for (var t = 0; t <= 200; t += 4) { var x = 30 + t * 0.8, y = cy + Math.sin(t / 16) * 34; if (t === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
      ctx.strokeStyle = "#15803d"; ctx.stroke();
      ctx.beginPath(); ctx.arc(196, cy + Math.sin(200 / 16) * 34, 12, 0, Math.PI * 2); ctx.fillStyle = "#15803d"; ctx.fill();
    } else {
      ctx.beginPath(); ctx.arc(cx, cy + 10, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx - 16, cy - 40, 10, 34, 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx + 16, cy - 40, 10, 34, -0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#1f2937";
      ctx.beginPath(); ctx.arc(cx - 12, cy + 6, 4, 0, Math.PI * 2); ctx.arc(cx + 12, cy + 6, 4, 0, Math.PI * 2); ctx.fill();
    }
  }

  function nieuw() {
    ronde = 0; score = 0; klaar = false; beginTijd = Date.now();
    Speelhal.bezig(0);
    toon();
  }

  function toon() {
    if (ronde >= DIEREN.length) return einde();
    var juist = DIEREN[ronde];
    tekenDier(juist);
    kop.textContent = "Ronde " + (ronde + 1) + " van " + DIEREN.length + ": welk dier is dit?";
    var opties = [juist];
    while (opties.length < 4) { var d = DIEREN[Math.floor(Math.random() * DIEREN.length)]; if (opties.indexOf(d) < 0) opties.push(d); }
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
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, zetten: ronde, gewonnen: score >= 40, detail: (score / 10) + " van " + DIEREN.length + " dieren geraden" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
