// Raad het woord uit eten en drinken aan de hand van een tekening.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["appel", "ei", "banaan", "wortel", "tomaat", "druif", "kaas", "brood", "melk", "water", "vis", "ijs", "koffie", "soep"];
  var RONDEN = 6;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px;width:100%";
  vlak.appendChild(scherm);
  var canvas = document.createElement("canvas");
  canvas.width = 220; canvas.height = 170;
  canvas.style.cssText = "background:#fff;border-radius:12px;";
  var ctx = canvas.getContext("2d");
  var kop = document.createElement("p");
  kop.className = "klad";
  var optiesVak = document.createElement("div");
  optiesVak.className = "grid";
  optiesVak.style.cssText = "grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;width:100%";
  scherm.appendChild(kop);
  scherm.appendChild(canvas);
  scherm.appendChild(optiesVak);
  var ronde, score, klaar, bezig, huidig;

  function tekenWoord(w) {
    ctx.clearRect(0, 0, 220, 170);
    var cx = 110, cy = 90;
    if (w === "appel") {
      ctx.fillStyle = "#d64545"; ctx.beginPath(); ctx.arc(cx, cy, 44, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#5a3a1a"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx, cy - 42); ctx.lineTo(cx + 3, cy - 62); ctx.stroke();
      ctx.fillStyle = "#3f9d4a"; ctx.beginPath(); ctx.ellipse(cx + 24, cy - 60, 16, 9, -0.5, 0, Math.PI * 2); ctx.fill();
    } else if (w === "ei") {
      ctx.fillStyle = "#f7f7f2"; ctx.beginPath(); ctx.ellipse(cx, cy, 40, 52, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#d8d8d0"; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = "#f2b21a"; ctx.beginPath(); ctx.arc(cx, cy, 20, 0, Math.PI * 2); ctx.fill();
    } else if (w === "banaan") {
      ctx.strokeStyle = "#f2c94c"; ctx.lineWidth = 26; ctx.lineCap = "round";
      ctx.beginPath(); ctx.arc(cx, cy + 30, 55, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
      ctx.fillStyle = "#6b5a20"; ctx.beginPath(); ctx.arc(cx - 46, cy - 12, 5, 0, Math.PI * 2); ctx.fill();
    } else if (w === "wortel") {
      ctx.fillStyle = "#e8842b"; ctx.beginPath(); ctx.moveTo(cx - 22, cy - 30); ctx.lineTo(cx + 22, cy - 30); ctx.lineTo(cx, cy + 60); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#3f9d4a"; ctx.lineWidth = 6; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(cx, cy - 30); ctx.lineTo(cx - 16, cy - 60); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy - 30); ctx.lineTo(cx, cy - 64); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy - 30); ctx.lineTo(cx + 16, cy - 60); ctx.stroke();
    } else if (w === "tomaat") {
      ctx.fillStyle = "#d63b3b"; ctx.beginPath(); ctx.arc(cx, cy + 6, 42, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#3f9d4a"; ctx.lineWidth = 6; ctx.lineCap = "round";
      for (var a = 0; a < 5; a++) { var ang = a * Math.PI / 2.5; ctx.beginPath(); ctx.moveTo(cx, cy - 34); ctx.lineTo(cx + Math.cos(ang) * 20, cy - 34 + Math.sin(ang) * 12); ctx.stroke(); }
    } else if (w === "druif") {
      ctx.fillStyle = "#7d4fb0";
      var kralen = [[0, -30], [-20, -12], [20, -12], [-20, 12], [20, 12], [0, 8], [0, 34]];
      kralen.forEach(function (k) { ctx.beginPath(); ctx.arc(cx + k[0], cy + k[1], 14, 0, Math.PI * 2); ctx.fill(); });
      ctx.strokeStyle = "#3f9d4a"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx, cy - 44); ctx.lineTo(cx + 10, cy - 62); ctx.stroke();
    } else if (w === "kaas") {
      ctx.fillStyle = "#f2c94c"; ctx.beginPath(); ctx.moveTo(cx - 52, cy + 36); ctx.lineTo(cx + 52, cy + 36); ctx.lineTo(cx + 24, cy - 40); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#e0a92e";
      [[-16, 14], [10, 22], [-6, -6], [22, 4]].forEach(function (h) { ctx.beginPath(); ctx.arc(cx + h[0], cy + h[1], 7, 0, Math.PI * 2); ctx.fill(); });
    } else if (w === "brood") {
      ctx.fillStyle = "#c98a3d"; ctx.beginPath(); ctx.moveTo(cx - 52, cy + 34); ctx.lineTo(cx + 52, cy + 34);
      ctx.quadraticCurveTo(cx + 62, cy - 34, cx, cy - 34); ctx.quadraticCurveTo(cx - 62, cy - 34, cx - 52, cy + 34); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#a06a25"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(cx - 30, cy - 8); ctx.lineTo(cx - 6, cy - 12); ctx.moveTo(cx + 4, cy - 12); ctx.lineTo(cx + 28, cy - 8); ctx.stroke();
    } else if (w === "melk") {
      ctx.fillStyle = "#eef3ff"; ctx.strokeStyle = "#9bb0d8"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.rect(cx - 32, cy - 34, 64, 78); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 32, cy - 34); ctx.lineTo(cx, cy - 62); ctx.lineTo(cx + 32, cy - 34); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#4a6fb0"; ctx.beginPath(); ctx.arc(cx, cy + 10, 16, 0, Math.PI * 2); ctx.fill();
    } else if (w === "water") {
      ctx.strokeStyle = "#9bb0d8"; ctx.lineWidth = 4; ctx.fillStyle = "#dcecff";
      ctx.beginPath(); ctx.moveTo(cx - 30, cy - 40); ctx.lineTo(cx + 30, cy - 40); ctx.lineTo(cx + 20, cy + 46); ctx.lineTo(cx - 20, cy + 46); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#4a9eea"; ctx.beginPath(); ctx.rect(cx - 25, cy - 6, 50, 50); ctx.fill();
    } else if (w === "vis") {
      ctx.fillStyle = "#3d8fd6"; ctx.beginPath(); ctx.ellipse(cx - 6, cy, 48, 30, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(cx + 36, cy); ctx.lineTo(cx + 66, cy - 24); ctx.lineTo(cx + 66, cy + 24); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(cx - 24, cy - 6, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#1b1f2a"; ctx.beginPath(); ctx.arc(cx - 24, cy - 6, 3, 0, Math.PI * 2); ctx.fill();
    } else if (w === "ijs") {
      ctx.fillStyle = "#e8c58a"; ctx.beginPath(); ctx.moveTo(cx - 26, cy + 6); ctx.lineTo(cx + 26, cy + 6); ctx.lineTo(cx, cy + 62); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#f2a8c0"; ctx.beginPath(); ctx.arc(cx, cy - 14, 30, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#f6e27a"; ctx.beginPath(); ctx.arc(cx - 8, cy - 34, 16, 0, Math.PI * 2); ctx.fill();
    } else if (w === "koffie") {
      ctx.fillStyle = "#fff"; ctx.strokeStyle = "#7a5230"; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.rect(cx - 34, cy - 14, 58, 48); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 30, cy + 8, 16, -Math.PI / 2, Math.PI / 2); ctx.stroke();
      ctx.fillStyle = "#5a3a1a"; ctx.beginPath(); ctx.ellipse(cx - 5, cy - 14, 29, 8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#b9b9b9"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(cx - 16, cy - 40); ctx.lineTo(cx - 16, cy - 56); ctx.moveTo(cx + 4, cy - 40); ctx.lineTo(cx + 4, cy - 56); ctx.stroke();
    } else if (w === "soep") {
      ctx.fillStyle = "#b5651d"; ctx.beginPath(); ctx.arc(cx, cy + 6, 46, Math.PI, Math.PI * 2, true); ctx.fill();
      ctx.fillStyle = "#e08b3a"; ctx.beginPath(); ctx.ellipse(cx, cy - 20, 46, 12, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#b9b9b9"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(cx - 18, cy - 40); ctx.lineTo(cx - 18, cy - 60); ctx.moveTo(cx + 6, cy - 40); ctx.lineTo(cx + 6, cy - 60); ctx.stroke();
    } else {
      ctx.strokeStyle = "#c9c9c9"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, 40, 0, Math.PI * 2); ctx.stroke();
    }
  }

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuw() {
    ronde = 0; score = 0; klaar = false; bezig = false;
    Speelhal.bezig(0);
    volgende();
  }

  function volgende() {
    if (klaar) return;
    if (ronde >= RONDEN) { einde(); return; }
    ronde++;
    huidig = WOORDEN[Math.floor(Math.random() * WOORDEN.length)];
    tekenWoord(huidig);
    kop.textContent = "Vraag " + ronde + " van " + RONDEN + "   Goed: " + score;
    var opties = [huidig];
    while (opties.length < 4) {
      var k = WOORDEN[Math.floor(Math.random() * WOORDEN.length)];
      if (opties.indexOf(k) < 0) opties.push(k);
    }
    schud(opties);
    optiesVak.innerHTML = "";
    opties.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "font-size:1.05rem;font-weight:700;padding:.65rem;";
      b.textContent = o;
      b.addEventListener("click", function () { kies(o); });
      optiesVak.appendChild(b);
    });
  }

  function kies(o) {
    if (klaar || bezig) return;
    bezig = true;
    if (o === huidig) score++;
    Speelhal.bezig(score * 10);
    setTimeout(function () { bezig = false; volgende(); }, 450);
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: score * 10, zetten: RONDEN, gewonnen: score >= 4,
      detail: score + " van " + RONDEN + " tekeningen goed geraden" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
