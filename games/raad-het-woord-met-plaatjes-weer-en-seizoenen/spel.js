// Raad het woord met plaatjes: weer en seizoenen -- raad het woord bij de tekening.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var canvas = document.createElement("canvas");
  canvas.width = 220; canvas.height = 170;
  canvas.style.width = "min(220px, 70vw)"; canvas.style.height = "auto";
  vlak.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var WOORDEN = ["ZON", "WOLK", "REGEN", "SNEEUW", "PARAPLU", "REGENBOOG"];
  var ronde, score, klaar, beginTijd;
  var kop = document.createElement("p"); kop.className = "klad";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(2, minmax(110px, 1fr))";
  rooster.style.gap = "10px";
  vlak.appendChild(kop); vlak.appendChild(rooster);

  function schud(a) { for (var j = a.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[r]; a[r] = t; } return a; }

  function tekenWoord(naam) {
    ctx.clearRect(0, 0, 220, 170);
    ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, 220, 170);
    ctx.strokeStyle = "#1f2937"; ctx.lineWidth = 3; ctx.lineCap = "round";
    var cx = 110, cy = 92;
    if (naam === "ZON") {
      ctx.fillStyle = "#edc53f";
      ctx.beginPath(); ctx.arc(cx, cy, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      for (var i = 0; i < 8; i++) {
        var a = i * Math.PI / 4;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * 44, cy + Math.sin(a) * 44);
        ctx.lineTo(cx + Math.cos(a) * 62, cy + Math.sin(a) * 62);
        ctx.stroke();
      }
    } else if (naam === "WOLK") {
      ctx.fillStyle = "#eef1f9";
      ctx.beginPath(); ctx.arc(cx - 34, cy + 6, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy - 12, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 36, cy + 6, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (naam === "REGEN") {
      ctx.fillStyle = "#eef1f9";
      ctx.beginPath(); ctx.arc(cx - 30, cy - 12, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 6, cy - 22, 30, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 40, cy - 10, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#2563eb";
      for (var r = 0; r < 4; r++) {
        ctx.beginPath();
        ctx.moveTo(cx - 36 + r * 26, cy + 20);
        ctx.lineTo(cx - 44 + r * 26, cy + 50);
        ctx.stroke();
      }
    } else if (naam === "SNEEUW") {
      ctx.fillStyle = "#eef1f9"; ctx.strokeStyle = "#1f2937";
      ctx.beginPath(); ctx.arc(cx - 30, cy - 14, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 8, cy - 24, 30, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 42, cy - 12, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#2563eb";
      for (var s = 0; s < 3; s++) {
        var sx = cx - 20 + s * 34, sy = cy + 36;
        for (var k = 0; k < 3; k++) {
          var aa = k * Math.PI / 3;
          ctx.beginPath();
          ctx.moveTo(sx - Math.cos(aa) * 8, sy - Math.sin(aa) * 8);
          ctx.lineTo(sx + Math.cos(aa) * 8, sy + Math.sin(aa) * 8);
          ctx.stroke();
        }
      }
    } else if (naam === "PARAPLU") {
      ctx.fillStyle = "#c0272d"; ctx.strokeStyle = "#1f2937";
      ctx.beginPath(); ctx.arc(cx, cy - 6, 60, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy - 6); ctx.lineTo(cx, cy + 44); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx - 10, cy + 44, 10, 0, Math.PI); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy - 66); ctx.lineTo(cx, cy - 58); ctx.stroke();
    } else {
      var kleuren = ["#c0272d", "#e8890c", "#edc53f", "#0f9d58", "#2563eb", "#6b3fa0"];
      for (var b = 0; b < kleuren.length; b++) {
        ctx.strokeStyle = kleuren[b]; ctx.lineWidth = 9;
        ctx.beginPath();
        ctx.arc(cx, cy + 44, 70 - b * 9, Math.PI, 0);
        ctx.stroke();
      }
      ctx.lineWidth = 3; ctx.strokeStyle = "#1f2937";
    }
  }

  function nieuw() {
    ronde = 0; score = 0; klaar = false; beginTijd = Date.now();
    Speelhal.bezig(0);
    toon();
  }

  function toon() {
    if (ronde >= WOORDEN.length) return einde();
    var juist = WOORDEN[ronde];
    tekenWoord(juist);
    kop.textContent = "Ronde " + (ronde + 1) + " van " + WOORDEN.length + ": welk woord is dit?";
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
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, zetten: ronde, gewonnen: score >= 40, detail: (score / 10) + " van " + WOORDEN.length + " woorden geraden" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();