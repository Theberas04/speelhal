// Raad het woord met plaatjes: planten
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["BLOEM", "BOOM", "BLAD", "WORTEL", "ZAAD", "GRAS"];
  var MAXFOUT = 6;
  var woord, geraden, fout, klaar;
  var canvas = document.createElement("canvas");
  canvas.width = 240; canvas.height = 200;
  canvas.style.cssText = "display:block;background:#f7f8fc;border-radius:10px;margin-bottom:8px;";
  var ctx = canvas.getContext("2d");
  var woordvak = document.createElement("p");
  woordvak.style.cssText = "font-size:1.5rem;letter-spacing:8px;font-weight:700;margin:6px 0;";
  var klad = document.createElement("p");
  klad.className = "klad";
  var knoppen = document.createElement("div");
  knoppen.className = "grid";
  knoppen.style.gridTemplateColumns = "repeat(7, 40px)";
  knoppen.style.gap = "5px";
  vlak.appendChild(canvas);
  vlak.appendChild(woordvak);
  vlak.appendChild(klad);
  vlak.appendChild(knoppen);

  function lijn(x1, y1, x2, y2) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }

  function tekenPlaatje() {
    ctx.clearRect(0, 0, 240, 200);
    ctx.strokeStyle = "#2f6f3e"; ctx.fillStyle = "#4caf50"; ctx.lineWidth = 4;
    if (woord === "BLOEM") {
      lijn(120, 120, 120, 190);
      ctx.beginPath(); ctx.ellipse(95, 150, 22, 12, -0.5, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "#e91e63";
      for (var i = 0; i < 6; i++) {
        var a = i * Math.PI / 3;
        ctx.beginPath(); ctx.arc(120 + 26 * Math.cos(a), 80 + 26 * Math.sin(a), 15, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = "#fdd835";
      ctx.beginPath(); ctx.arc(120, 80, 13, 0, Math.PI * 2); ctx.fill();
    } else if (woord === "BOOM") {
      ctx.fillStyle = "#8d5524";
      ctx.fillRect(105, 120, 30, 75);
      ctx.fillStyle = "#4caf50";
      ctx.beginPath(); ctx.arc(120, 85, 55, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(85, 110, 35, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(155, 110, 35, 0, Math.PI * 2); ctx.fill();
    } else if (woord === "BLAD") {
      ctx.fillStyle = "#4caf50";
      ctx.beginPath(); ctx.ellipse(120, 95, 45, 65, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#2f6f3e";
      lijn(120, 30, 120, 160);
      lijn(120, 70, 85, 55); lijn(120, 90, 80, 95); lijn(120, 110, 90, 130);
      lijn(120, 70, 155, 55); lijn(120, 90, 160, 95); lijn(120, 110, 150, 130);
    } else if (woord === "WORTEL") {
      ctx.fillStyle = "#f57c00";
      ctx.beginPath(); ctx.moveTo(120, 180); ctx.lineTo(90, 70); ctx.lineTo(150, 70); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#2f6f3e"; ctx.fillStyle = "#4caf50";
      for (var k = 0; k < 3; k++) {
        ctx.beginPath(); ctx.ellipse(105 + k * 15, 50, 10, 25, 0, 0, Math.PI * 2); ctx.fill();
      }
    } else if (woord === "ZAAD") {
      ctx.fillStyle = "#8d5524";
      ctx.beginPath(); ctx.ellipse(120, 140, 30, 22, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#2f6f3e"; ctx.lineWidth = 5;
      lijn(120, 120, 120, 70);
      ctx.beginPath(); ctx.ellipse(140, 80, 20, 10, -0.4, 0, Math.PI * 2); ctx.stroke();
    } else {
      ctx.strokeStyle = "#4caf50"; ctx.lineWidth = 5;
      for (var b = 0; b < 6; b++) lijn(70 + b * 20, 170, 60 + b * 20 + b * 4, 70);
    }
  }

  function nieuw() {
    woord = WOORDEN[Math.floor(Math.random() * WOORDEN.length)];
    geraden = []; fout = 0; klaar = false;
    Speelhal.bezig(0);
    klad.textContent = "Welk woord uit planten zie je? Er zijn " + MAXFOUT + " fouten toegestaan.";
    tekenPlaatje();
    teken();
  }
  function teken() {
    woordvak.textContent = woord.split("").map(function (c) { return geraden.indexOf(c) >= 0 ? c : "_"; }).join(" ");
    knoppen.innerHTML = "";
    for (var i = 0; i < 26; i++) {
      (function (ch) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "knopje";
        btn.style.cssText = "width:40px;height:40px;padding:0;font-weight:700;";
        btn.textContent = ch;
        if (geraden.indexOf(ch) >= 0) { btn.style.background = "#0f9d58"; btn.style.color = "#fff"; }
        else btn.addEventListener("click", function () { gok(ch); });
        knoppen.appendChild(btn);
      })("ABCDEFGHIJKLMNOPQRSTUVWXYZ"[i]);
    }
  }
  function gok(ch) {
    if (klaar || geraden.indexOf(ch) >= 0) return;
    geraden.push(ch);
    if (woord.indexOf(ch) < 0) fout++;
    Speelhal.bezig(woord.split("").filter(function (c) { return geraden.indexOf(c) >= 0; }).length);
    teken();
    if (woord.split("").every(function (c) { return geraden.indexOf(c) >= 0; })) einde(true);
    else if (fout >= MAXFOUT) einde(false);
  }
  function einde(gewonnen) {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: gewonnen ? 1 : 0, zetten: geraden.length, gewonnen: gewonnen,
      detail: (gewonnen ? "geraden: " : "het woord was ") + woord });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
