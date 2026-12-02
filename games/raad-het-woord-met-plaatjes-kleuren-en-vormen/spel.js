// Raad het woord met plaatjes: kleuren en vormen -- raad het woord bij de tekening.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var canvas = document.createElement("canvas");
  canvas.width = 220; canvas.height = 200;
  canvas.style.width = "min(220px, 70vw)"; canvas.style.height = "auto";
  vlak.appendChild(canvas);
  var ctx = canvas.getContext("2d");
  var WOORDEN = ["CIRKEL", "VIERKANT", "DRIEHOEK", "STER", "HART", "KUBUS", "OVAAL"];
  var ronde, score, klaar, beginTijd;
  var kop = document.createElement("p"); kop.className = "klad";
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(2, minmax(110px, 1fr))"; rooster.style.gap = "10px";
  vlak.appendChild(kop); vlak.appendChild(rooster);

  function schud(a) { for (var j = a.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[r]; a[r] = t; } return a; }

  function tekenVorm(naam) {
    ctx.clearRect(0, 0, 220, 200);
    ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, 220, 200);
    ctx.fillStyle = "#c7d7ff"; ctx.strokeStyle = "#2563eb"; ctx.lineWidth = 4;
    var cx = 110, cy = 100, r = 60, i;
    if (naam === "CIRKEL") {
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (naam === "VIERKANT") {
      ctx.beginPath(); ctx.rect(cx - r, cy - r, r * 2, r * 2); ctx.fill(); ctx.stroke();
    } else if (naam === "DRIEHOEK") {
      ctx.beginPath(); ctx.moveTo(cx, cy - r); ctx.lineTo(cx + r, cy + r); ctx.lineTo(cx - r, cy + r); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (naam === "STER") {
      ctx.beginPath();
      for (i = 0; i < 10; i++) { var rr = i % 2 === 0 ? r : r * 0.4; var a = -Math.PI / 2 + i * Math.PI / 5; var x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr; if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (naam === "OVAAL") {
      ctx.beginPath(); ctx.ellipse(cx, cy, r + 12, r - 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (naam === "HART") {
      ctx.beginPath(); ctx.moveTo(cx, cy + r);
      ctx.bezierCurveTo(cx - r * 1.4, cy - r * 0.2, cx - r * 0.5, cy - r, cx, cy - r * 0.4);
      ctx.bezierCurveTo(cx + r * 0.5, cy - r, cx + r * 1.4, cy - r * 0.2, cx, cy + r);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else { // KUBUS
      var o = 24;
      ctx.beginPath(); ctx.rect(cx - r + o, cy - r + o, r * 2 - o, r * 2 - o); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.rect(cx - r, cy - r, r * 2 - o, r * 2 - o); ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - r, cy - r); ctx.lineTo(cx - r + o, cy - r + o);
      ctx.moveTo(cx + r - o, cy - r); ctx.lineTo(cx + r, cy - r + o);
      ctx.moveTo(cx - r, cy + r - o); ctx.lineTo(cx - r + o, cy + r);
      ctx.moveTo(cx + r - o, cy + r - o); ctx.lineTo(cx + r, cy + r);
      ctx.stroke();
    }
  }

  function nieuw() {
    ronde = 0; score = 0; klaar = false; beginTijd = Date.now();
    Speelhal.bezig(0); toon();
  }
  function toon() {
    if (ronde >= WOORDEN.length) return einde();
    var juist = WOORDEN[ronde];
    tekenVorm(juist);
    kop.textContent = "Ronde " + (ronde + 1) + " van " + WOORDEN.length + ": welk woord past bij de tekening?";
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