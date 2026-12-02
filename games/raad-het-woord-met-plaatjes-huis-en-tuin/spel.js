// Raad het woord met plaatjes: huis en tuin: Raad het woord uit huis en tuin aan de hand van tekeningen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var canvas = document.createElement("canvas");
  canvas.width = 220; canvas.height = 170;
  canvas.style.width = "min(220px, 70vw)"; canvas.style.height = "auto";
  vlak.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var WOORDEN = ["HUIS", "BOOM", "BLOEM", "RAAM", "DEUR"];
  var ronde, score, klaar, beginTijd;
  var kop = document.createElement("p"); kop.className = "klad";
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(2, minmax(110px, 1fr))"; rooster.style.gap = "10px";
  vlak.appendChild(kop); vlak.appendChild(rooster);

  function schud(a) { for (var j = a.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[r]; a[r] = t; } return a; }
  function tekenWoord(naam) {
    ctx.clearRect(0, 0, 220, 170);
    ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, 220, 170);
    ctx.strokeStyle = "#1f2937"; ctx.lineWidth = 3; ctx.fillStyle = "#f1f2f7";
    if (naam === "HUIS") {
      ctx.fillRect(60, 80, 100, 70); ctx.strokeRect(60, 80, 100, 70);
      ctx.beginPath(); ctx.moveTo(50, 80); ctx.lineTo(110, 40); ctx.lineTo(170, 80); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillRect(95, 110, 26, 40); ctx.strokeRect(95, 110, 26, 40);
      ctx.strokeRect(70, 92, 18, 18);
    } else if (naam === "BOOM") {
      ctx.fillRect(100, 100, 18, 55); ctx.strokeRect(100, 100, 18, 55);
      ctx.beginPath(); ctx.arc(109, 80, 46, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (naam === "BLOEM") {
      ctx.beginPath(); ctx.moveTo(110, 90); ctx.lineTo(110, 155); ctx.stroke();
      for (var i = 0; i < 6; i++) { var a = i * Math.PI / 3; ctx.beginPath(); ctx.ellipse(110 + Math.cos(a) * 24, 80 + Math.sin(a) * 24, 16, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
      ctx.beginPath(); ctx.arc(110, 80, 14, 0, Math.PI * 2); ctx.fillStyle = "#fde68a"; ctx.fill(); ctx.stroke();
    } else if (naam === "RAAM") {
      ctx.fillStyle = "#cfe3ff"; ctx.fillRect(55, 45, 110, 90); ctx.strokeRect(55, 45, 110, 90);
      ctx.beginPath(); ctx.moveTo(110, 45); ctx.lineTo(110, 135); ctx.moveTo(55, 90); ctx.lineTo(165, 90); ctx.stroke();
    } else {
      ctx.fillRect(75, 40, 70, 115); ctx.strokeRect(75, 40, 70, 115);
      ctx.beginPath(); ctx.arc(135, 100, 5, 0, Math.PI * 2); ctx.fillStyle = "#1f2937"; ctx.fill();
      ctx.strokeRect(88, 55, 44, 30); ctx.strokeRect(88, 100, 44, 40);
    }
  }
  function nieuw() { ronde = 0; score = 0; klaar = false; beginTijd = Date.now(); Speelhal.bezig(0); toon(); }
  function toon() {
    if (ronde >= WOORDEN.length) return einde();
    var juist = WOORDEN[ronde];
    tekenWoord(juist);
    kop.textContent = "Ronde " + (ronde + 1) + " van " + WOORDEN.length + ": wat is dit?";
    var opties = [juist];
    while (opties.length < 4) { var d = WOORDEN[Math.floor(Math.random() * WOORDEN.length)]; if (opties.indexOf(d) < 0) opties.push(d); }
    rooster.innerHTML = "";
    schud(opties).forEach(function (d) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "font-size:1.05rem;padding:.7rem;font-weight:600"; b.textContent = d;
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
      detail: (score / 10) + " van " + WOORDEN.length + " geraden" });
  }
  window.spelOpnieuw = nieuw; nieuw();
})();
