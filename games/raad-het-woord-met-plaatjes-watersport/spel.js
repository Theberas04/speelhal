// Raad het woord met plaatjes: watersport -- raad het woord bij de tekening.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var canvas = document.createElement("canvas");
  canvas.width = 220; canvas.height = 170;
  canvas.style.width = "min(220px, 70vw)"; canvas.style.height = "auto";
  vlak.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var WOORDEN = [["BOOT", "boot"], ["GOLF", "golf"], ["ANKER", "anker"], ["ZEILBOOT", "zeilboot"], ["KANO", "kano"]];
  var ronde, score, klaar, beginTijd;
  var kop = document.createElement("p"); kop.className = "klad";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(2, minmax(110px, 1fr))";
  rooster.style.gap = "10px";
  vlak.appendChild(kop); vlak.appendChild(rooster);

  function schud(a) { for (var j = a.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[r]; a[r] = t; } return a; }

  function tekenWoord(sleutel) {
    ctx.clearRect(0, 0, 220, 170);
    ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, 220, 170);
    ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.strokeStyle = "#1f2937";
    if (sleutel === "boot" || sleutel === "zeilboot") {
      ctx.fillStyle = "#a86a3d"; ctx.beginPath(); ctx.moveTo(35, 120); ctx.lineTo(185, 120);
      ctx.lineTo(160, 150); ctx.lineTo(60, 150); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#7a4a22"; ctx.stroke();
      ctx.strokeStyle = "#374151"; ctx.beginPath(); ctx.moveTo(110, 120); ctx.lineTo(110, 30); ctx.stroke();
      ctx.fillStyle = "#bfdbfe"; ctx.beginPath(); ctx.moveTo(106, 40); ctx.lineTo(106, 112); ctx.lineTo(55, 112);
      ctx.closePath(); ctx.fill(); ctx.strokeStyle = "#60a5fa"; ctx.stroke();
      if (sleutel === "zeilboot") {
        ctx.fillStyle = "#dbeafe"; ctx.beginPath(); ctx.moveTo(114, 55); ctx.lineTo(114, 112); ctx.lineTo(165, 112);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
    } else if (sleutel === "golf") {
      ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 4;
      for (var ri = 0; ri < 3; ri++) {
        var y = 60 + ri * 30; ctx.beginPath(); ctx.moveTo(25, y);
        for (var xx = 25; xx <= 195; xx += 6) ctx.lineTo(xx, y + Math.sin(xx / 13) * 8);
        ctx.stroke();
      }
    } else if (sleutel === "anker") {
      ctx.strokeStyle = "#374151"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(110, 40, 11, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(110, 51); ctx.lineTo(110, 140); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(80, 68); ctx.lineTo(140, 68); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(65, 110); ctx.quadraticCurveTo(110, 178, 155, 110); ctx.stroke();
    } else if (sleutel === "kano") {
      ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.ellipse(110, 115, 82, 17, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#b45309"; ctx.stroke();
      ctx.fillStyle = "#92400e"; ctx.beginPath(); ctx.ellipse(110, 106, 62, 8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#374151"; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(55, 45); ctx.lineTo(165, 150); ctx.stroke();
      ctx.fillStyle = "#374151"; ctx.beginPath(); ctx.ellipse(55, 42, 10, 20, -0.6, 0, Math.PI * 2); ctx.fill();
    } else if (sleutel === "auto") {
      ctx.fillStyle = "#c0272d"; ctx.beginPath(); ctx.moveTo(35, 112); ctx.lineTo(50, 85); ctx.lineTo(95, 85);
      ctx.lineTo(115, 63); ctx.lineTo(160, 63); ctx.lineTo(180, 95); ctx.lineTo(190, 95); ctx.lineTo(190, 112);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#93c5fd"; ctx.beginPath(); ctx.moveTo(122, 70); ctx.lineTo(154, 70); ctx.lineTo(168, 90);
      ctx.lineTo(122, 90); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#111827"; ctx.beginPath(); ctx.arc(70, 114, 16, 0, Math.PI * 2); ctx.arc(165, 114, 16, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#9ca3af"; ctx.beginPath(); ctx.arc(70, 114, 7, 0, Math.PI * 2); ctx.arc(165, 114, 7, 0, Math.PI * 2); ctx.fill();
    } else if (sleutel === "wiel") {
      ctx.strokeStyle = "#111827"; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(110, 85, 58, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = 4; for (var w = 0; w < 6; w++) {
        var a = w * Math.PI / 3; ctx.beginPath(); ctx.moveTo(110, 85);
        ctx.lineTo(110 + Math.cos(a) * 54, 85 + Math.sin(a) * 54); ctx.stroke();
      }
      ctx.fillStyle = "#374151"; ctx.beginPath(); ctx.arc(110, 85, 12, 0, Math.PI * 2); ctx.fill();
    } else if (sleutel === "helm") {
      ctx.fillStyle = "#2563eb"; ctx.beginPath(); ctx.arc(110, 98, 54, Math.PI, 2 * Math.PI); ctx.closePath(); ctx.fill();
      ctx.fillRect(56, 96, 108, 12);
      ctx.fillStyle = "#111827"; ctx.beginPath(); ctx.ellipse(110, 108, 42, 16, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#93c5fd"; ctx.beginPath(); ctx.ellipse(110, 106, 34, 10, 0, 0, Math.PI * 2); ctx.fill();
    } else if (sleutel === "vlag") {
      for (var ry = 0; ry < 5; ry++) for (var rx = 0; rx < 5; rx++) {
        ctx.fillStyle = (rx + ry) % 2 === 0 ? "#111827" : "#ffffff";
        ctx.fillRect(64 + rx * 20, 32 + ry * 18, 20, 18);
      }
      ctx.strokeStyle = "#374151"; ctx.lineWidth = 1; ctx.strokeRect(64, 32, 100, 90);
      ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(58, 30); ctx.lineTo(58, 150); ctx.stroke();
    } else if (sleutel === "tank") {
      ctx.fillStyle = "#16a34a"; ctx.beginPath(); ctx.moveTo(70, 52); ctx.lineTo(150, 52); ctx.lineTo(160, 82);
      ctx.lineTo(160, 140); ctx.lineTo(60, 140); ctx.lineTo(60, 82); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#166534"; ctx.lineWidth = 3; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(80, 52); ctx.lineTo(80, 38); ctx.lineTo(112, 38); ctx.stroke();
      ctx.fillStyle = "#bbf7d0"; ctx.fillRect(85, 72, 50, 10);
    } else if (sleutel === "ski") {
      ctx.strokeStyle = "#1f2937"; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(30, 140); ctx.lineTo(150, 90); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(50, 152); ctx.lineTo(170, 102); ctx.stroke();
      ctx.fillStyle = "#c0272d"; ctx.beginPath(); ctx.moveTo(80, 122); ctx.lineTo(110, 110);
      ctx.lineTo(120, 126); ctx.lineTo(90, 138); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#374151"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(120, 150); ctx.lineTo(150, 60); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(140, 155); ctx.lineTo(170, 70); ctx.stroke();
    } else if (sleutel === "slee") {
      ctx.strokeStyle = "#7a4a22"; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(40, 142); ctx.quadraticCurveTo(40, 120, 72, 118); ctx.lineTo(182, 118); ctx.stroke();
      ctx.fillStyle = "#a86a3d"; ctx.beginPath(); ctx.moveTo(62, 118); ctx.lineTo(176, 118); ctx.lineTo(176, 92);
      ctx.lineTo(72, 92); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#7a4a22"; ctx.lineWidth = 3; ctx.stroke();
      ctx.strokeStyle = "#374151"; ctx.beginPath(); ctx.moveTo(152, 92); ctx.lineTo(194, 68); ctx.stroke();
    } else if (sleutel === "sneeuwman") {
      ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#9ca3af"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(110, 136, 32, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(110, 92, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(110, 54, 19, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#111827"; ctx.beginPath(); ctx.arc(103, 50, 3, 0, Math.PI * 2); ctx.arc(117, 50, 3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#f97316"; ctx.beginPath(); ctx.moveTo(110, 56); ctx.lineTo(128, 62); ctx.lineTo(110, 64); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#c0272d"; ctx.fillRect(90, 26, 40, 10); ctx.fillRect(92, 18, 36, 10);
    } else if (sleutel === "muts") {
      ctx.fillStyle = "#c0272d"; ctx.beginPath(); ctx.arc(110, 96, 54, Math.PI, 2 * Math.PI); ctx.closePath(); ctx.fill();
      ctx.fillRect(56, 94, 108, 22);
      ctx.strokeStyle = "#991b1b"; ctx.lineWidth = 2; ctx.strokeRect(56, 94, 108, 22);
      ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.arc(110, 38, 14, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#cbd5e1"; ctx.stroke();
    } else {
      ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.arc(184, 46, 18, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#6b7280"; ctx.beginPath(); ctx.moveTo(20, 150); ctx.lineTo(90, 50); ctx.lineTo(160, 150); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#9ca3af"; ctx.beginPath(); ctx.moveTo(90, 50); ctx.lineTo(120, 150); ctx.lineTo(60, 150); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#f8fafc"; ctx.beginPath(); ctx.moveTo(90, 50); ctx.lineTo(108, 80); ctx.lineTo(90, 74); ctx.lineTo(72, 80); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#d1d5db"; ctx.beginPath(); ctx.moveTo(140, 150); ctx.lineTo(180, 92); ctx.lineTo(212, 150); ctx.closePath(); ctx.fill();
    }
  }

  function nieuw() { ronde = 0; score = 0; klaar = false; beginTijd = Date.now(); Speelhal.bezig(0); toon(); }

  function toon() {
    if (ronde >= WOORDEN.length) return einde();
    var juist = WOORDEN[ronde][0];
    tekenWoord(WOORDEN[ronde][1]);
    kop.textContent = "Ronde " + (ronde + 1) + " van " + WOORDEN.length + ": welk woord is dit?";
    var opties = [juist];
    while (opties.length < 4) {
      var d = WOORDEN[Math.floor(Math.random() * WOORDEN.length)][0];
      if (opties.indexOf(d) < 0) opties.push(d);
    }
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
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, zetten: ronde, gewonnen: score >= 40,
      detail: (score / 10) + " van " + WOORDEN.length + " woorden geraden" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
