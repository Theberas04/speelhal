// Boodschappen dragen: balanceer de tas naar huis.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 460, Ho = 400;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = Ho;
  doek.style.touchAction = "none";
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var hoek, duw, afstand, loop, klaar, score, tijd, klokLoop;

  function nieuw() {
    hoek = 0; duw = 0; afstand = 0; klaar = false; score = 0; tijd = 30;
    Speelhal.bezig(0); teken();
    clearInterval(loop); clearInterval(klokLoop);
    loop = setInterval(stap, 33);
    klokLoop = setInterval(function () { tijd--; if (tijd <= 0) einde(true); }, 1000);
  }

  function stap() {
    if (klaar) return;
    hoek += duw * 0.9 + (Math.random() - 0.5) * 1.2;
    duw *= 0.85;
    if (hoek > 40) hoek = 40;
    if (hoek < -40) hoek = -40;
    afstand += 1;
    if (Math.abs(hoek) >= 38) { return einde(false); }
    if (afstand % 60 === 0) { score += 10; Speelhal.bezig(score); }
    if (afstand >= 1800) return einde(true);
    teken();
  }

  function duwKant(d) { duw += d; if (duw > 2) duw = 2; if (duw < -2) duw = -2; }
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") duwKant(-1);
    if (e.key === "ArrowRight") duwKant(1);
  });
  doek.addEventListener("pointerdown", function (e) {
    var r = doek.getBoundingClientRect();
    duwKant(e.clientX - r.left < r.width / 2 ? -1 : 1);
  });

  function einde(gewonnen) {
    klaar = true;
    clearInterval(loop); clearInterval(klokLoop);
    Speelhal.klaar({ score: score + (gewonnen ? 50 : 0), gewonnen: gewonnen, zetten: Math.round(afstand / 60), detail: gewonnen ? "thuisgekomen!" : "de tas viel" });
  }

  function teken() {
    stift.fillStyle = "#e8f0fe"; stift.fillRect(0, 0, W, Ho);
    stift.fillStyle = "#1b1f2a"; stift.font = "700 15px system-ui";
    stift.fillText("Tijd: " + tijd + "s   Punten: " + score, 12, 22);
    var px = W / 2, py = Ho - 70;
    stift.save();
    stift.translate(px, py);
    stift.rotate(hoek * Math.PI / 180);
    stift.fillStyle = "#4b5563";
    stift.fillRect(-6, -30, 12, -110);
    stift.fillStyle = "#8d6e63";
    stift.beginPath(); stift.arc(0, 0, 26, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#f6c000";
    stift.fillRect(-22, -18, 44, -60);
    stift.fillStyle = "#ea580c";
    stift.fillRect(-22, -50, 44, -28);
    stift.restore();
    stift.fillStyle = "#94a3b8"; stift.font = "13px system-ui";
    stift.fillText("Links/rechts of tik om te corrigeren", 12, Ho - 12);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
