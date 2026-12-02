// Raad het woord met plaatjes Raad het woord met plaatjes: de boerderij -- raad het woord bij de tekening.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var canvas = document.createElement("canvas");
  canvas.width = 220; canvas.height = 170;
  canvas.style.cssText = "width:min(220px,70vw);height:auto";
  vlak.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var ANTWOORDEN = ["KOE", "KIP", "TRACTOR", "MOLEN", "SCHAAP"];
  var ronde, score, klaar, beginTijd;
  var kop = document.createElement("p"); kop.className = "klad";
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(2, minmax(110px, 1fr));gap:10px;";
  vlak.appendChild(kop); vlak.appendChild(rooster);

  function schud(a) { for (var j = a.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[r]; a[r] = t; } return a; }

  function teken(naam) {
    ctx.clearRect(0, 0, 220, 170);
    ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, 220, 170);
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    var cx = 110, cy = 92;
    var lijn = "#1f2937";
    var vul = "#f1f3f9";
    function ronde_vorm(x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = vul; ctx.fill(); ctx.strokeStyle = lijn; ctx.stroke(); }
    
    if (naam === "KOE") {
      ctx.strokeStyle = lijn;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.ellipse(cx - 6, cy + 10, 56, 30, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#cfd6e6";
      ctx.beginPath(); ctx.ellipse(cx - 22, cy + 2, 12, 9, 0.3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx + 12, cy + 20, 10, 7, -0.3, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(cx - 40, cy + 38); ctx.lineTo(cx - 40, cy + 56);
      ctx.moveTo(cx + 20, cy + 38); ctx.lineTo(cx + 20, cy + 56);
      ctx.moveTo(cx - 56, cy + 6); ctx.lineTo(cx - 66, cy + 40); ctx.stroke();
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.ellipse(cx + 56, cy - 8, 22, 20, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#1f2937";
      ctx.beginPath(); ctx.arc(cx + 62, cy - 12, 3, 0, Math.PI * 2); ctx.arc(cx + 50, cy - 12, 3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(cx + 42, cy - 26); ctx.lineTo(cx + 34, cy - 40); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx + 70, cy - 26); ctx.lineTo(cx + 78, cy - 40); ctx.stroke();
    } else if (naam === "KIP") {
      ctx.strokeStyle = lijn;
      ctx.beginPath(); ctx.ellipse(cx - 8, cy + 12, 40, 34, 0, 0, Math.PI * 2); ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 26, cy - 26, 20, 0, Math.PI * 2); ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#e2a03f"; ctx.beginPath(); ctx.moveTo(cx + 44, cy - 26); ctx.lineTo(cx + 62, cy - 20); ctx.lineTo(cx + 44, cy - 14); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#d23b3b";
      ctx.beginPath(); ctx.arc(cx + 20, cy - 48, 7, 0, Math.PI * 2); ctx.arc(cx + 32, cy - 48, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#1f2937"; ctx.beginPath(); ctx.arc(cx + 30, cy - 30, 3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx - 14, cy + 14, 20, 16, -0.4, 0, Math.PI * 2); ctx.fillStyle = "#eef1f8"; ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#e2a03f"; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(cx - 14, cy + 44); ctx.lineTo(cx - 14, cy + 58);
      ctx.moveTo(cx + 8, cy + 44); ctx.lineTo(cx + 8, cy + 58); ctx.stroke();
    } else if (naam === "TRACTOR") {
      ctx.strokeStyle = lijn; ctx.fillStyle = "#2f6f3e";
      ctx.beginPath(); ctx.rect(cx - 60, cy - 10, 80, 40); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#3b7ec2";
      ctx.beginPath(); ctx.rect(cx + 10, cy - 48, 40, 78); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#cfe0f2";
      ctx.beginPath(); ctx.rect(cx + 18, cy - 38, 24, 26); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#1f2937";
      ctx.beginPath(); ctx.arc(cx - 30, cy + 44, 30, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#6b7280"; ctx.beginPath(); ctx.arc(cx - 30, cy + 44, 12, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + 40, cy + 50, 18, 0, Math.PI * 2); ctx.fillStyle = "#1f2937"; ctx.fill();
      ctx.fillStyle = "#cbd5e1"; ctx.beginPath(); ctx.arc(cx + 40, cy + 50, 7, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#1f2937"; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(cx + 46, cy - 48); ctx.lineTo(cx + 46, cy - 70); ctx.stroke();
    } else if (naam === "MOLEN") {
      ctx.strokeStyle = lijn; ctx.fillStyle = "#e8d9b5";
      ctx.beginPath(); ctx.moveTo(cx - 26, cy + 60); ctx.lineTo(cx - 14, cy - 30); ctx.lineTo(cx + 14, cy - 30); ctx.lineTo(cx + 26, cy + 60); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#8b5a2b";
      ctx.beginPath(); ctx.moveTo(cx - 20, cy - 30); ctx.lineTo(cx, cy - 52); ctx.lineTo(cx + 20, cy - 30); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#6b4a2b"; ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 30); ctx.lineTo(cx, cy - 90);
      ctx.moveTo(cx, cy - 30); ctx.lineTo(cx + 52, cy - 2);
      ctx.moveTo(cx, cy - 30); ctx.lineTo(cx, cy + 30);
      ctx.moveTo(cx, cy - 30); ctx.lineTo(cx - 52, cy - 2);
      ctx.stroke();
    } else if (naam === "SCHAAP") {
      ctx.strokeStyle = lijn; ctx.fillStyle = "#ffffff"; ctx.lineWidth = 3;
      var bollen = [[-40, 6], [-18, -6], [10, -8], [36, 4], [16, 24], [-30, 26]];
      bollen.forEach(function (b) { ctx.beginPath(); ctx.arc(cx + b[0], cy + b[1], 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); });
      ctx.fillStyle = "#2b3444";
      ctx.beginPath(); ctx.ellipse(cx + 54, cy + 8, 16, 15, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(cx + 58, cy + 4, 3, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#2b3444"; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(cx - 30, cy + 40); ctx.lineTo(cx - 30, cy + 60);
      ctx.moveTo(cx + 20, cy + 40); ctx.lineTo(cx + 20, cy + 60); ctx.stroke();
    } else if (naam === "KWAST") {
      ctx.strokeStyle = lijn; ctx.fillStyle = "#8b5a2b";
      ctx.beginPath(); ctx.rect(cx - 12, cy - 70, 24, 50); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#b8c1d0";
      ctx.beginPath(); ctx.rect(cx - 14, cy - 22, 28, 16); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#e2a03f";
      ctx.beginPath(); ctx.moveTo(cx - 16, cy - 6); ctx.lineTo(cx + 16, cy - 6); ctx.lineTo(cx + 10, cy + 44); ctx.lineTo(cx - 10, cy + 44); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#b8801f"; ctx.lineWidth = 2;
      for (var kw = -10; kw <= 10; kw += 5) { ctx.beginPath(); ctx.moveTo(cx + kw, cy - 4); ctx.lineTo(cx + kw * 0.7, cy + 42); ctx.stroke(); }
    } else if (naam === "PALET") {
      ctx.strokeStyle = lijn; ctx.fillStyle = "#e9d3a3";
      ctx.beginPath(); ctx.ellipse(cx - 6, cy, 66, 52, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath(); ctx.arc(cx + 34, cy + 24, 13, 0, Math.PI * 2); ctx.fill();
      ctx.globalCompositeOperation = "source-over";
      var verven = [["#d23b3b", -40, -20], ["#2f6f3e", -10, -28], ["#3b7ec2", 22, -22], ["#e2a03f", -34, 16]];
      verven.forEach(function (v) { ctx.fillStyle = v[0]; ctx.beginPath(); ctx.arc(cx + v[1], cy + v[2], 9, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = lijn; ctx.lineWidth = 2; ctx.stroke(); });
    } else if (naam === "EZEL") {
      ctx.strokeStyle = "#8b5a2b"; ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(cx - 40, cy + 60); ctx.lineTo(cx - 6, cy - 60);
      ctx.moveTo(cx + 40, cy + 60); ctx.lineTo(cx + 6, cy - 60);
      ctx.moveTo(cx - 30, cy + 24); ctx.lineTo(cx + 30, cy + 24);
      ctx.stroke();
      ctx.strokeStyle = lijn; ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.rect(cx - 44, cy - 60, 88, 64); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#9aa4b6"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx - 34, cy - 6); ctx.lineTo(cx - 6, cy - 34); ctx.lineTo(cx + 20, cy - 10); ctx.stroke();
      ctx.fillStyle = "#e2a03f"; ctx.beginPath(); ctx.arc(cx + 22, cy - 44, 8, 0, Math.PI * 2); ctx.fill();
    } else if (naam === "BEELD") {
      ctx.strokeStyle = lijn; ctx.fillStyle = "#c9cdd6";
      ctx.beginPath(); ctx.rect(cx - 34, cy + 30, 68, 22); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.rect(cx - 24, cy + 12, 48, 20); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#d8dde7";
      ctx.beginPath(); ctx.ellipse(cx, cy + 4, 24, 14, 0, Math.PI, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy - 26, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#1f2937";
      ctx.beginPath(); ctx.arc(cx - 7, cy - 28, 3, 0, Math.PI * 2); ctx.arc(cx + 7, cy - 28, 3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(cx - 6, cy - 16); ctx.lineTo(cx + 6, cy - 16); ctx.stroke();
    } else if (naam === "LIJST") {
      ctx.strokeStyle = "#8b5a2b"; ctx.fillStyle = "#8b5a2b"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.rect(cx - 62, cy - 56, 124, 106); ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.rect(cx - 50, cy - 44, 100, 82); ctx.fill();
      ctx.fillStyle = "#7fb5e6";
      ctx.beginPath(); ctx.rect(cx - 50, cy - 12, 100, 50); ctx.fill();
      ctx.fillStyle = "#4f9e57";
      ctx.beginPath(); ctx.moveTo(cx - 50, cy + 20); ctx.lineTo(cx - 10, cy - 12); ctx.lineTo(cx + 24, cy + 22); ctx.lineTo(cx + 50, cy + 2); ctx.lineTo(cx + 50, cy + 38); ctx.lineTo(cx - 50, cy + 38); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#e2a03f"; ctx.beginPath(); ctx.arc(cx + 28, cy - 26, 11, 0, Math.PI * 2); ctx.fill();
    } else if (naam === "BLIJ" || naam === "BOOS" || naam === "BANG" || naam === "VERDRIETIG" || naam === "VERLIEFD") {
      var gezicht = naam === "BOOS" ? "#f2c9a0" : "#fbe3a3";
      if (naam === "BANG") gezicht = "#efe6d0";
      if (naam === "VERDRIETIG") gezicht = "#e8eef7";
      ctx.strokeStyle = lijn; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx, cy, 62, 0, Math.PI * 2); ctx.fillStyle = gezicht; ctx.fill(); ctx.stroke();
      if (naam === "VERLIEFD") {
        function hart(hx, hy, h) {
          ctx.beginPath();
          ctx.moveTo(hx, hy + h * 0.6);
          ctx.bezierCurveTo(hx - h, hy - h * 0.2, hx - h * 0.4, hy - h, hx, hy - h * 0.3);
          ctx.bezierCurveTo(hx + h * 0.4, hy - h, hx + h, hy - h * 0.2, hx, hy + h * 0.6);
          ctx.closePath(); ctx.fillStyle = "#e0355c"; ctx.fill();
        }
        hart(cx - 22, cy - 14, 15); hart(cx + 22, cy - 14, 15);
      } else {
        ctx.fillStyle = "#1f2937";
        ctx.beginPath(); ctx.arc(cx - 22, cy - 14, naam === "BANG" ? 8 : 5, 0, Math.PI * 2);
        ctx.arc(cx + 22, cy - 14, naam === "BANG" ? 8 : 5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.strokeStyle = lijn; ctx.lineWidth = 4;
      if (naam === "BLIJ") { ctx.beginPath(); ctx.arc(cx, cy + 8, 26, 0.12 * Math.PI, 0.88 * Math.PI); ctx.stroke(); }
      else if (naam === "BOOS") {
        ctx.beginPath(); ctx.arc(cx, cy + 34, 22, 1.15 * Math.PI, 1.85 * Math.PI); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx - 34, cy - 26); ctx.lineTo(cx - 12, cy - 16);
        ctx.moveTo(cx + 34, cy - 26); ctx.lineTo(cx + 12, cy - 16); ctx.stroke();
      } else if (naam === "BANG") {
        ctx.beginPath(); ctx.ellipse(cx, cy + 30, 12, 16, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx - 32, cy - 34); ctx.lineTo(cx - 12, cy - 30);
        ctx.moveTo(cx + 32, cy - 34); ctx.lineTo(cx + 12, cy - 30); ctx.stroke();
      } else if (naam === "VERDRIETIG") {
        ctx.beginPath(); ctx.arc(cx, cy + 40, 22, 1.15 * Math.PI, 1.85 * Math.PI); ctx.stroke();
        ctx.fillStyle = "#5aa9e6";
        ctx.beginPath(); ctx.ellipse(cx - 22, cy + 2, 5, 9, 0, 0, Math.PI * 2); ctx.fill();
      }
      return;
    }

  }
  function tekenAntwoord(naam) { teken(naam); }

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
  function __dummy() { return tekenAntwoord; }
})();