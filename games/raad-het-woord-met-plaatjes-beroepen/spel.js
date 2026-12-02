// Raad het woord met plaatjes: Raad het woord met plaatjes: beroepen -- raad het beroep bij de tekening.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var canvas = document.createElement("canvas");
  canvas.width = 220; canvas.height = 170;
  canvas.style.width = "min(220px, 70vw)"; canvas.style.height = "auto";
  vlak.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var WOORDEN = ["BAKKER", "PILOOT", "KAPPER", "BOER", "DOKTER"];
  var ronde, score, klaar, beginTijd;
  var kop = document.createElement("p"); kop.className = "klad";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(2, minmax(110px, 1fr))";
  rooster.style.gap = "10px";
  vlak.appendChild(kop); vlak.appendChild(rooster);

  function schud(a) { for (var j = a.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[r]; a[r] = t; } return a; }

  function tekenBeroep(naam) {
    ctx.clearRect(0, 0, 220, 170);
    ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, 220, 170);
    ctx.strokeStyle = "#1f2937"; ctx.lineWidth = 3; ctx.fillStyle = "#f1f2f7";
    if (naam === "BAKKER") {
      ctx.beginPath(); ctx.moveTo(50, 120); ctx.lineTo(50, 80); ctx.quadraticCurveTo(110, 40, 170, 80); ctx.lineTo(170, 120); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(75, 75); ctx.lineTo(95, 55); ctx.moveTo(100, 70); ctx.lineTo(120, 50); ctx.moveTo(125, 72); ctx.lineTo(145, 52); ctx.stroke();
    } else if (naam === "PILOOT") {
      ctx.beginPath(); ctx.ellipse(110, 90, 60, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(90, 86); ctx.lineTo(60, 130); ctx.lineTo(140, 130); ctx.lineTo(110, 86); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(160, 84); ctx.lineTo(190, 60); ctx.lineTo(190, 92); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#1f2937"; ctx.beginPath(); ctx.arc(90, 90, 4, 0, Math.PI * 2); ctx.arc(110, 90, 4, 0, Math.PI * 2); ctx.arc(130, 90, 4, 0, Math.PI * 2); ctx.fill();
    } else if (naam === "KAPPER") {
      ctx.beginPath(); ctx.moveTo(70, 40); ctx.lineTo(150, 110); ctx.lineTo(140, 118); ctx.lineTo(62, 52); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(150, 40); ctx.lineTo(70, 110); ctx.lineTo(80, 118); ctx.lineTo(158, 52); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(70, 132, 14, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(150, 132, 14, 0, Math.PI * 2); ctx.stroke();
    } else if (naam === "BOER") {
      ctx.beginPath(); ctx.moveTo(80, 130); ctx.lineTo(80, 70); ctx.quadraticCurveTo(110, 55, 140, 70); ctx.lineTo(140, 130); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(95, 70); ctx.lineTo(95, 48); ctx.lineTo(125, 48); ctx.lineTo(125, 70); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(90, 44); ctx.lineTo(130, 44); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(140, 80); ctx.quadraticCurveTo(170, 90, 150, 110); ctx.stroke();
    } else {
      ctx.fillStyle = "#c0272d";
      ctx.fillRect(95, 45, 30, 90); ctx.fillRect(65, 75, 90, 30);
      ctx.strokeStyle = "#c0272d"; ctx.strokeRect(95, 45, 30, 90); ctx.strokeRect(65, 75, 90, 30);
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
    tekenBeroep(juist);
    kop.textContent = "Ronde " + (ronde + 1) + " van " + WOORDEN.length + ": welk beroep is dit?";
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
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, zetten: ronde, gewonnen: score >= 40,
      detail: (score / 10) + " van " + WOORDEN.length + " beroepen geraden" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();