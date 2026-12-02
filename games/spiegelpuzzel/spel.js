// Spiegelpuzzel: kies het spiegelbeeld dat precies bij de figuur past.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 560, H = 440;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Kies de figuur die het spiegelbeeld is van het voorbeeld.";
  vlak.appendChild(klad);

  var figuur, opties, correct, ronde, score, klaar, melding;
  var RONDEN = 5, VAK = 118, OY = 300;

  function maakFiguur() {
    var pts = [], n = 5;
    for (var k = 0; k < n; k++) {
      pts.push([-40 + Math.random() * 80, -40 + Math.random() * 60]);
    }
    return pts;
  }
  function tekenVorm(pts, cx, cy, kleur) {
    stift.fillStyle = kleur;
    stift.beginPath();
    stift.moveTo(cx + pts[0][0], cy + pts[0][1]);
    for (var i = 1; i < pts.length; i++) stift.lineTo(cx + pts[i][0], cy + pts[i][1]);
    stift.closePath(); stift.fill();
    stift.strokeStyle = "rgba(0,0,0,0.4)"; stift.lineWidth = 2; stift.stroke();
  }
  function spiegel(pts) { return pts.map(function (p) { return [-p[0], p[1]]; }); }
  function draai(pts) { return pts.map(function (p) { return [-p[0], -p[1]]; }); }
  function scheef(pts) { return pts.map(function (p) { return [p[0] * 0.7, p[1]]; }); }

  function nieuweRonde() {
    figuur = maakFiguur();
    var juist = spiegel(figuur);
    var varianten = [juist, figuur, draai(figuur), scheef(figuur)];
    opties = varianten.slice();
    for (var i = opties.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = opties[i]; opties[i] = opties[j]; opties[j] = t;
    }
    correct = opties.indexOf(juist);
    melding = "";
    teken();
  }

  function teken() {
    stift.fillStyle = "#eef7ff"; stift.fillRect(0, 0, B, H);
    tekenVorm(figuur, B / 2, 130, "#1b1f2a");
    stift.strokeStyle = "#94a3b8"; stift.setLineDash([6, 5]); stift.lineWidth = 2;
    stift.beginPath(); stift.moveTo(B / 2, 60); stift.lineTo(B / 2, 200); stift.stroke();
    stift.setLineDash([]);
    opties.forEach(function (o, i) {
      var x = 40 + i * (VAK + 14);
      stift.fillStyle = "#ffffff"; stift.fillRect(x, OY, VAK, VAK);
      stift.strokeStyle = "#cbd5e1"; stift.strokeRect(x, OY, VAK, VAK);
      tekenVorm(o, x + VAK / 2, OY + VAK / 2, "#2563eb");
    });
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Score " + score + "   Ronde " + ronde + "/" + RONDEN, 16, 30);
    if (melding) { stift.fillStyle = melding === "goed" ? "#0f9d58" : "#dc2626"; stift.fillText(melding, B - 120, 30); }
  }

  function klik(e) {
    if (klaar || melding) return;
    var r = doek.getBoundingClientRect();
    var cx = ((e.touches ? e.touches[0].clientX : e.clientX) - r.left) * (B / r.width);
    var cy = ((e.touches ? e.touches[0].clientY : e.clientY) - r.top) * (H / r.height);
    if (cy < OY || cy > OY + VAK) return;
    var i = Math.floor((cx - 40) / (VAK + 14));
    if (i < 0 || i > 3 || cx < 40 + i * (VAK + 14) || cx > 40 + i * (VAK + 14) + VAK) return;
    if (i === correct) { score += 20; melding = "goed"; } else melding = "mis";
    Speelhal.bezig(score);
    ronde++;
    teken();
    if (ronde > RONDEN) {
      klaar = true;
      setTimeout(function () { Speelhal.klaar({ score: score, zetten: RONDEN, gewonnen: score >= 60, detail: score + " punten" }); }, 400);
    } else {
      setTimeout(function () { if (!klaar) nieuweRonde(); }, 450);
    }
  }

  function nieuw() {
    ronde = 1; score = 0; klaar = false;
    Speelhal.bezig(0);
    nieuweRonde();
  }
  doek.addEventListener("click", klik);
  doek.addEventListener("touchstart", function (e) { klik(e); e.preventDefault(); }, { passive: false });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
