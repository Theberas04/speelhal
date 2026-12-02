// Ballonnen doorprikken: knal ze allemaal voor de tijd om is.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 460, Ho = 420, TOTAAL = 20, TIJD = 25;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = Ho;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var ballonnen = [], geboren = 0, geprikt = 0, tijd = TIJD, loop = null, klokLoop = null, klaar = false, begin = Date.now();

  var KLEUREN = ["#ef476f", "#f59e0b", "#22c55e", "#3b82f6", "#a855f7"];

  function nieuw() {
    ballonnen = []; geboren = 0; geprikt = 0; tijd = TIJD; klaar = false; begin = Date.now();
    Speelhal.bezig(0);
    teken();
    clearInterval(loop); clearInterval(klokLoop);
    loop = setInterval(stap, 33);
    klokLoop = setInterval(function () { tijd--; if (tijd <= 0) einde(); }, 1000);
  }

  function nieuwe() {
    if (geboren >= TOTAAL) return;
    geboren++;
    ballonnen.push({
      x: 40 + Math.random() * (W - 90), y: Ho + 30,
      r: 18 + Math.random() * 10, v: 0.8 + Math.random() * 0.9,
      kleur: KLEUREN[Math.floor(Math.random() * KLEUREN.length)]
    });
  }

  function stap() {
    if (klaar) return;
    if (geboren < TOTAAL && Math.random() < 0.08) nieuwe();
    ballonnen.forEach(function (b) { b.y -= b.v; });
    ballonnen = ballonnen.filter(function (b) { return b.y > -30; });
    if (geprikt >= TOTAAL) return einde();
    teken();
  }

  doek.addEventListener("click", function (e) {
    if (klaar) return;
    var r = doek.getBoundingClientRect();
    var mx = (e.clientX - r.left) * (W / r.width), my = (e.clientY - r.top) * (Ho / r.height);
    for (var i = ballonnen.length - 1; i >= 0; i--) {
      var b = ballonnen[i];
      if ((mx - b.x) * (mx - b.x) + (my - b.y) * (my - b.y) <= b.r * b.r) {
        ballonnen.splice(i, 1);
        geprikt++; Speelhal.bezig(geprikt);
        if (geprikt >= TOTAAL) return einde();
        return;
      }
    }
  });

  function einde() {
    if (klaar) return;
    klaar = true;
    clearInterval(loop); clearInterval(klokLoop);
    Speelhal.klaar({ score: geprikt * 5, tijdMs: Date.now() - begin, zetten: geprikt,
      gewonnen: geprikt >= TOTAAL, detail: geprikt + " van " + TOTAAL + " doorgeprikt" });
  }

  function teken() {
    var lucht = stift.createLinearGradient(0, 0, 0, Ho);
    lucht.addColorStop(0, "#dbeafe");
    lucht.addColorStop(1, "#fef3c7");
    stift.fillStyle = lucht;
    stift.fillRect(0, 0, W, Ho);
    stift.fillStyle = "#1b1f2a";
    stift.font = "700 16px system-ui";
    stift.fillText("Tijd: " + tijd + "s   Doorgeprikt: " + geprikt + "/" + TOTAAL, 14, 26);
    ballonnen.forEach(function (b) {
      stift.strokeStyle = "#94a3b8";
      stift.beginPath();
      stift.moveTo(b.x, b.y + b.r);
      stift.lineTo(b.x, b.y + b.r + 20);
      stift.stroke();
      stift.fillStyle = b.kleur;
      stift.beginPath();
      stift.ellipse(b.x, b.y, b.r * 0.85, b.r, 0, 0, Math.PI * 2);
      stift.fill();
      stift.fillStyle = "rgba(255,255,255,0.5)";
      stift.beginPath();
      stift.ellipse(b.x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.18, b.r * 0.26, 0, 0, Math.PI * 2);
      stift.fill();
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
