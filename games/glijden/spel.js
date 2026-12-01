// Glijden: blijf op de glijbaan en val er niet af.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 460, Ho = 480;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = Ho;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var px, wereld, score, loop, klaar, links, rechts, tem;

  function middenBij(y) {
    return W / 2 + Math.sin((wereld + y) * 0.008) * 120 + Math.sin((wereld + y) * 0.021) * 40;
  }

  function nieuw() {
    px = W / 2; wereld = 0; score = 0; klaar = false; links = false; rechts = false; tem = 3;
    Speelhal.bezig(0);
    teken();
    clearInterval(loop);
    loop = setInterval(stap, 30);
  }

  function stap() {
    if (klaar) return;
    if (links) px -= 6;
    if (rechts) px += 6;
    wereld += tem;
    if (tem < 8) tem += 0.004;
    var py = Ho * 0.7;
    var c = middenBij(py);
    var half = 96;
    if (px < c - half || px > c + half) return einde();
    score = Math.floor(wereld / 6);
    Speelhal.bezig(score);
    teken();
  }

  function einde() {
    klaar = true;
    clearInterval(loop);
    Speelhal.klaar({ score: score, gewonnen: score >= 150, detail: "afstand " + score });
  }

  function teken() {
    stift.fillStyle = "#0f172a";
    stift.fillRect(0, 0, W, Ho);
    for (var y = 0; y < Ho; y += 8) {
      var c = middenBij(y);
      stift.fillStyle = "#38bdf8";
      stift.fillRect(c - 96, y, 192, 8);
      stift.fillStyle = "#0284c7";
      stift.fillRect(c - 96, y, 6, 8);
      stift.fillRect(c + 90, y, 6, 8);
    }
    stift.fillStyle = "#facc15";
    stift.beginPath(); stift.arc(px, Ho * 0.7, 12, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#1e293b";
    stift.beginPath(); stift.arc(px, Ho * 0.7, 5, 0, Math.PI * 2); stift.fill();
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowleft" || k === "a") links = true;
    if (k === "arrowright" || k === "d") rechts = true;
  });
  document.addEventListener("keyup", function (e) {
    var k = e.key.toLowerCase();
    if (k === "arrowleft" || k === "a") links = false;
    if (k === "arrowright" || k === "d") rechts = false;
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
