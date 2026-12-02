// Schaduwzoeker: klik de schaduw die precies bij het plaatje hoort.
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
  klad.textContent = "Kijk goed naar het figuur en klik de juiste schaduw eronder.";
  vlak.appendChild(klad);

  var figuur, opties, correct, ronde, score, klaar, melding;
  var RONDEN = 5, VAK = 118, OY = 300;

  function maakFiguur() {
    var n = 8, pts = [];
    for (var k = 0; k < n; k++) {
      var a = (k / n) * Math.PI * 2;
      var r = 30 + Math.random() * 22;
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    return pts;
  }
  function transformeer(pts, sx, sy) { return pts.map(function (p) { return [p[0] * sx, p[1] * sy]; }); }

  function nieuweRonde() {
    figuur = maakFiguur();
    var varianten = [
      transformeer(figuur, 1, 1),
      transformeer(figuur, -1, 1),
      transformeer(figuur, 1, 0.62),
      transformeer(figuur, 0.62, 1)
    ];
    opties = varianten.slice();
    for (var i = opties.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = opties[i]; opties[i] = opties[j]; opties[j] = t;
    }
    correct = opties.indexOf(varianten[0]);
    melding = "";
    teken();
  }

  function tekenVorm(pts, cx, cy, kleur) {
    stift.fillStyle = kleur;
    stift.beginPath();
    stift.moveTo(cx + pts[0][0], cy + pts[0][1]);
    for (var i = 1; i < pts.length; i++) stift.lineTo(cx + pts[i][0], cy + pts[i][1]);
    stift.closePath(); stift.fill();
  }

  function teken() {
    stift.fillStyle = "#eef7ff"; stift.fillRect(0, 0, B, H);
    tekenVorm(figuur, B / 2, 130, "#1b1f2a");
    opties.forEach(function (o, i) {
      var x = 40 + i * (VAK + 14);
      stift.fillStyle = "#ffffff"; stift.fillRect(x, OY, VAK, VAK);
      stift.strokeStyle = "#cbd5e1"; stift.strokeRect(x, OY, VAK, VAK);
      tekenVorm(o, x + VAK / 2, OY + VAK / 2, "#4b5563");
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
      setTimeout(function () {
        Speelhal.klaar({ score: score, zetten: RONDEN, gewonnen: score >= 60, detail: score + " punten" });
      }, 400);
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
