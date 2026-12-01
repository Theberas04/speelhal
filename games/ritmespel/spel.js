// Ritmespel: tik op de maat
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 600; doek.height = 380;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  var BANEN = 4, baanB = 600 / 4, noten = [], klok = 0, gespawn, gemist, score, levend, raf;
  var HIT = 320, MAXNOTEN = 25, volgendeSpawn = 0;
  function nieuw() {
    noten = []; gespawn = 0; gemist = 0; score = 0; klok = 0; volgendeSpawn = 0; levend = true; Speelhal.bezig(0);
    klad.textContent = "Druk 1-4 als een noot op de lijn staat.";
    if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(lus);
  }
  function spawn() {
    noten.push({ x: (Math.floor(Math.random() * BANEN) + 0.5) * baanB, y: -20, baan: 0 });
    gespawn++;
  }
  function tik(baan) {
    if (!levend) return;
    var beste = -1, besteY = 1e9;
    for (var i = 0; i < noten.length; i++) {
      if (Math.floor(noten[i].x / baanB) !== baan) continue;
      var d = Math.abs(noten[i].y - HIT);
      if (d < besteY) { besteY = d; beste = i; }
    }
    if (beste >= 0 && besteY < 44) {
      score += 10; Speelhal.bezig(score); noten.splice(beste, 1);
    } else { score = Math.max(0, score - 4); Speelhal.bezig(score); }
  }
  function stap() {
    klok++;
    if (klok >= volgendeSpawn && gespawn < MAXNOTEN) { spawn(); volgendeSpawn = klok + 42; }
    for (var i = noten.length - 1; i >= 0; i--) {
      noten[i].y += 4.4;
      if (noten[i].y > HIT + 46) { noten.splice(i, 1); gemist++; score = Math.max(0, score - 5); Speelhal.bezig(score); }
    }
    if (gespawn >= MAXNOTEN && noten.length === 0) einde();
  }
  function einde() { levend = false; Speelhal.klaar({ score: score, gewonnen: score > 0, detail: score + " punten, " + gemist + " gemist" }); }
  function lus() { if (!levend) return; stap(); teken(); raf = requestAnimationFrame(lus); }
  function teken() {
    stift.fillStyle = "#141824"; stift.fillRect(0, 0, 600, 380);
    for (var b = 1; b < BANEN; b++) { stift.strokeStyle = "#2a3346"; stift.lineWidth = 2; stift.beginPath(); stift.moveTo(b * baanB, 0); stift.lineTo(b * baanB, 380); stift.stroke(); }
    stift.fillStyle = "#0f9d58"; stift.fillRect(0, HIT - 3, 600, 6);
    noten.forEach(function (n) {
      stift.fillStyle = "#e0a800"; stift.beginPath();
      stift.roundRect ? stift.roundRect(n.x - 22, n.y - 9, 44, 18, 6) : stift.rect(n.x - 22, n.y - 9, 44, 18);
      stift.fill();
    });
    stift.fillStyle = "#fff"; stift.font = "700 16px system-ui"; stift.fillText("Score " + score, 14, 26);
  }
  document.addEventListener("keydown", function (e) {
    var i = ["1", "2", "3", "4"].indexOf(e.key);
    if (i >= 0) tik(i);
  });
  doek.addEventListener("click", function (e) { var r = doek.getBoundingClientRect(); tik(Math.max(0, Math.min(3, Math.floor((e.clientX - r.left) * 600 / r.width / baanB)))); });
  window.spelOpnieuw = nieuw; nieuw();
})();
