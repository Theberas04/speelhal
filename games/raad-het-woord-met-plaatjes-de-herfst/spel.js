// Raad het woord met plaatjes: de herfst -- raad het woord bij de tekening.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var canvas = document.createElement("canvas");
  canvas.width = 220; canvas.height = 170;
  canvas.style.cssText = "width:min(220px,70vw);height:auto";
  vlak.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var ANTWOORDEN = ["BLAD", "PARAPLU", "POMPOEN", "PADDENSTOEL", "EIKEL"];
  var ronde, score, klaar, beginTijd;
  var kop = document.createElement("p"); kop.className = "klad";
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(2, minmax(110px, 1fr));gap:10px;";
  vlak.appendChild(kop); vlak.appendChild(rooster);

  function schud(a) { for (var j = a.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[r]; a[r] = t; } return a; }

  function teken(naam) {
    ctx.clearRect(0, 0, 220, 170);
    ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, 220, 170);
    ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.lineWidth = 3;
    var lijn = "#1f2937", cx = 110, cy = 92;
    if (naam === "BLAD") {
      ctx.strokeStyle = lijn; ctx.fillStyle = "#7fb35a";
      ctx.beginPath(); ctx.moveTo(cx - 58, cy + 48);
      ctx.bezierCurveTo(cx - 70, cy - 40, cx + 20, cy - 58, cx + 58, cy - 28);
      ctx.bezierCurveTo(cx + 20, cy + 22, cx - 20, cy + 40, cx - 58, cy + 48);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#4d7a34"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx - 58, cy + 48); ctx.lineTo(cx + 54, cy - 30); ctx.stroke();
      ctx.lineWidth = 2;
      for (var i = 1; i <= 4; i++) {
        var s = i / 5, vx = cx - 58 + 112 * s, vy = cy + 48 - 78 * s;
        ctx.beginPath(); ctx.moveTo(vx, vy); ctx.lineTo(vx + 16, vy + 16); ctx.stroke();
      }
      ctx.strokeStyle = "#6b4a2b"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(cx - 58, cy + 48); ctx.lineTo(cx - 74, cy + 60); ctx.stroke();
    } else if (naam === "PARAPLU") {
      ctx.strokeStyle = lijn; ctx.fillStyle = "#e0355c";
      ctx.beginPath(); ctx.arc(cx, cy - 12, 56, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#a81e3c"; ctx.lineWidth = 2;
      for (var k = 0; k <= 4; k++) {
        var a = Math.PI + (k / 4) * Math.PI;
        ctx.beginPath(); ctx.moveTo(cx, cy - 12);
        ctx.lineTo(cx + 56 * Math.cos(a), cy - 12 + 56 * Math.sin(a)); ctx.stroke();
      }
      ctx.strokeStyle = lijn; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(cx, cy - 12); ctx.lineTo(cx, cy + 44); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 12, cy + 44, 12, Math.PI, 0, true); ctx.stroke();
    } else if (naam === "POMPOEN") {
      ctx.strokeStyle = lijn; ctx.fillStyle = "#e8862b";
      ctx.beginPath(); ctx.ellipse(cx, cy + 8, 62, 48, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#b5641c"; ctx.lineWidth = 2;
      for (var m = -2; m <= 2; m++) {
        var ox = m * 18;
        ctx.beginPath(); ctx.moveTo(cx + ox, cy - 38);
        ctx.quadraticCurveTo(cx + ox * 1.4, cy + 8, cx + ox, cy + 54); ctx.stroke();
      }
      ctx.strokeStyle = "#5a7d3a"; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.moveTo(cx, cy - 40); ctx.lineTo(cx + 6, cy - 62); ctx.stroke();
    } else if (naam === "PADDENSTOEL") {
      ctx.strokeStyle = lijn; ctx.fillStyle = "#d23b3b";
      ctx.beginPath(); ctx.ellipse(cx, cy - 6, 56, 40, 0, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#f3e4c8";
      ctx.beginPath(); ctx.moveTo(cx - 16, cy + 36); ctx.lineTo(cx - 10, cy - 6);
      ctx.lineTo(cx + 10, cy - 6); ctx.lineTo(cx + 16, cy + 36); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#ffffff";
      [[-26, -20, 8], [0, -28, 7], [24, -16, 9]].forEach(function (s) {
        ctx.beginPath(); ctx.arc(cx + s[0], cy + s[1], s[2], 0, Math.PI * 2); ctx.fill();
      });
    } else if (naam === "EIKEL") {
      ctx.strokeStyle = lijn; ctx.fillStyle = "#c98a3c";
      ctx.beginPath(); ctx.moveTo(cx - 30, cy - 6);
      ctx.quadraticCurveTo(cx - 34, cy + 50, cx, cy + 56);
      ctx.quadraticCurveTo(cx + 34, cy + 50, cx + 30, cy - 6);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#6b4a2b";
      ctx.beginPath(); ctx.ellipse(cx, cy - 6, 34, 16, 0, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#6b4a2b"; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(cx, cy - 22); ctx.lineTo(cx + 4, cy - 40); ctx.stroke();
    } else if (naam === "TULP") {
      ctx.strokeStyle = lijn; ctx.fillStyle = "#e0355c";
      ctx.beginPath(); ctx.moveTo(cx - 30, cy - 10);
      ctx.quadraticCurveTo(cx - 34, cy - 70, cx - 8, cy - 70);
      ctx.quadraticCurveTo(cx, cy - 58, cx + 8, cy - 70);
      ctx.quadraticCurveTo(cx + 34, cy - 70, cx + 30, cy - 10);
      ctx.quadraticCurveTo(cx, cy + 8, cx - 30, cy - 10);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#4d8a3a"; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(cx, cy - 6); ctx.lineTo(cx, cy + 64); ctx.stroke();
      ctx.lineWidth = 8;
      ctx.beginPath(); ctx.moveTo(cx, cy + 30); ctx.quadraticCurveTo(cx - 40, cy + 10, cx - 46, cy + 56); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy + 30); ctx.quadraticCurveTo(cx + 40, cy + 10, cx + 46, cy + 56); ctx.stroke();
    } else if (naam === "VLINDER") {
      ctx.strokeStyle = lijn; ctx.fillStyle = "#2b3444";
      ctx.beginPath(); ctx.ellipse(cx, cy, 8, 40, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#f2a03f";
      ctx.beginPath(); ctx.ellipse(cx - 34, cy - 14, 32, 26, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx + 34, cy - 14, 32, 26, 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#e0355c";
      ctx.beginPath(); ctx.ellipse(cx - 30, cy + 24, 24, 20, 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx + 30, cy + 24, 24, 20, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = lijn; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx - 4, cy - 38); ctx.lineTo(cx - 16, cy - 58);
      ctx.moveTo(cx + 4, cy - 38); ctx.lineTo(cx + 16, cy - 58); ctx.stroke();
    } else if (naam === "NEST") {
      ctx.strokeStyle = "#6b4a2b"; ctx.fillStyle = "#8b5a2b";
      ctx.beginPath(); ctx.ellipse(cx, cy + 26, 66, 30, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#a9713a";
      ctx.beginPath(); ctx.ellipse(cx, cy + 16, 50, 20, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fdf6e3"; ctx.strokeStyle = "#c9b98a"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(cx - 18, cy + 4, 12, 16, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx + 14, cy + 6, 12, 16, 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx - 2, cy - 6, 12, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (naam === "ZON") {
      ctx.strokeStyle = "#e2a03f"; ctx.fillStyle = "#f6c945"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx, cy, 40, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.lineWidth = 5;
      for (var z = 0; z < 12; z++) {
        var az = z / 12 * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(az) * 50, cy + Math.sin(az) * 50);
        ctx.lineTo(cx + Math.cos(az) * 66, cy + Math.sin(az) * 66); ctx.stroke();
      }
      ctx.fillStyle = "#7a5a12"; ctx.beginPath();
      ctx.arc(cx - 12, cy - 8, 4, 0, Math.PI * 2); ctx.arc(cx + 12, cy - 8, 4, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#7a5a12"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx, cy + 4, 16, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    } else if (naam === "BIJ") {
      ctx.strokeStyle = lijn; ctx.fillStyle = "#f6c945"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(cx, cy + 6, 40, 30, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.save();
      ctx.beginPath(); ctx.ellipse(cx, cy + 6, 40, 30, 0, 0, Math.PI * 2); ctx.clip();
      ctx.strokeStyle = "#2b3444"; ctx.lineWidth = 8;
      for (var b = -1; b <= 1; b++) { ctx.beginPath(); ctx.moveTo(cx + b * 16, cy - 40); ctx.lineTo(cx + b * 16, cy + 50); ctx.stroke(); }
      ctx.restore();
      ctx.fillStyle = "#dbeafe"; ctx.strokeStyle = lijn; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(cx - 8, cy - 30, 22, 16, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cx + 14, cy - 32, 20, 14, 0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#2b3444"; ctx.beginPath(); ctx.arc(cx + 38, cy + 6, 12, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = lijn; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx + 42, cy - 4); ctx.lineTo(cx + 52, cy - 18);
      ctx.moveTo(cx + 46, cy - 2); ctx.lineTo(cx + 58, cy - 12); ctx.stroke();
    }
  }

  function nieuw() { ronde = 0; score = 0; klaar = false; beginTijd = Date.now(); Speelhal.bezig(0); toon(); }
  function toon() {
    if (klaar) return;
    if (ronde >= ANTWOORDEN.length) return einde();
    var juist = ANTWOORDEN[ronde];
    teken(juist);
    kop.textContent = "Ronde " + (ronde + 1) + " van " + ANTWOORDEN.length + ": welk woord is dit?";
    var opties = [juist];
    var budget = 0;
    while (opties.length < 4 && budget++ < 200) {
      var a = ANTWOORDEN[Math.floor(Math.random() * ANTWOORDEN.length)];
      if (opties.indexOf(a) < 0) opties.push(a);
    }
    rooster.innerHTML = "";
    schud(opties).forEach(function (a) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "font-size:1.05rem;padding:.7rem;font-weight:600";
      b.textContent = a;
      b.addEventListener("click", function () {
        if (klaar) return;
        if (a === juist) { score += 10; Speelhal.bezig(score); ronde++; toon(); }
        else kop.textContent = "Niet goed. Kijk nog eens naar de tekening.";
      });
      rooster.appendChild(b);
    });
  }
  function einde() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, zetten: ronde, gewonnen: score >= 30, detail: (score / 10) + " van " + ANTWOORDEN.length + " geraden" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();