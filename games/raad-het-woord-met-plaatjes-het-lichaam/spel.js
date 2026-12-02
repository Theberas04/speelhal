// Raad het woord met plaatjes: het lichaam. Raad het lichaamsdeel bij de tekening.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var canvas = document.createElement("canvas");
  canvas.width = 220; canvas.height = 170;
  canvas.style.width = "min(220px, 70vw)"; canvas.style.height = "auto";
  vlak.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var WOORDEN = ["OOG", "OOR", "NEUS", "HAND", "VOET", "TAND"];
  var ronde, score, klaar, beginTijd;
  var kop = document.createElement("p"); kop.className = "klad";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(2, minmax(110px, 1fr));gap:10px;";
  vlak.appendChild(kop); vlak.appendChild(rooster);

  function schud(a) { for (var j = a.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[r]; a[r] = t; } return a; }

  function tekenDeel(naam) {
    ctx.clearRect(0, 0, 220, 170);
    ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, 220, 170);
    ctx.strokeStyle = "#1f2937"; ctx.lineWidth = 3; ctx.fillStyle = "#f1f2f7";
    if (naam === "OOG") {
      ctx.beginPath(); ctx.ellipse(110, 85, 75, 42, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#1f2937";
      ctx.beginPath(); ctx.arc(110, 85, 22, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(102, 77, 7, 0, Math.PI * 2); ctx.fill();
    } else if (naam === "OOR") {
      ctx.beginPath(); ctx.moveTo(140, 30); ctx.bezierCurveTo(170, 40, 165, 110, 135, 135);
      ctx.bezierCurveTo(100, 155, 75, 120, 90, 90); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(128, 55); ctx.bezierCurveTo(142, 70, 140, 100, 122, 115); ctx.stroke();
    } else if (naam === "NEUS") {
      ctx.beginPath(); ctx.moveTo(110, 25); ctx.lineTo(85, 120); ctx.quadraticCurveTo(110, 140, 135, 120); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(95, 112, 5, 0, Math.PI * 2); ctx.arc(125, 112, 5, 0, Math.PI * 2); ctx.stroke();
    } else if (naam === "HAND") {
      ctx.beginPath(); ctx.roundRect ? ctx.roundRect(80, 80, 60, 65, 12) : ctx.rect(80, 80, 60, 65); ctx.fill(); ctx.stroke();
      for (var i = 0; i < 4; i++) { ctx.beginPath(); ctx.rect(82 + i * 14, 35, 10, 50); ctx.fill(); ctx.stroke(); }
      ctx.beginPath(); ctx.rect(70, 90, 12, 40); ctx.fill(); ctx.stroke();
    } else if (naam === "VOET") {
      ctx.beginPath(); ctx.ellipse(105, 110, 60, 30, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      for (var j = 0; j < 5; j++) { ctx.beginPath(); ctx.arc(60 + j * 22, 75, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
    } else {
      ctx.beginPath(); ctx.moveTo(75, 40); ctx.quadraticCurveTo(110, 15, 145, 40);
      ctx.lineTo(135, 120); ctx.quadraticCurveTo(110, 140, 85, 120); ctx.closePath(); ctx.fillStyle = "#fff"; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(110, 40); ctx.lineTo(110, 128); ctx.stroke();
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
    tekenDeel(juist);
    kop.textContent = "Ronde " + (ronde + 1) + " van " + WOORDEN.length + ": welk lichaamsdeel is dit?";
    var opties = [juist];
    while (opties.length < 4) { var d = WOORDEN[Math.floor(Math.random() * WOORDEN.length)]; if (opties.indexOf(d) < 0) opties.push(d); }
    rooster.innerHTML = "";
    schud(opties).forEach(function (d) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "font-size:1.05rem;padding:.7rem;font-weight:600;min-height:56px";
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
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, zetten: ronde,
      gewonnen: score >= 40, detail: (score / 10) + " van " + WOORDEN.length + " geraden" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
