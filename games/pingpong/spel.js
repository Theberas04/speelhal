// Pingpong tegen de computer, tot vijf punten.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas"), stift, B = 560, H = 380;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Beweeg je plankje met de muis of de pijltjes.";
  vlak.appendChild(klad);

  var jij, computer, bal, scoreJij, scoreComp, loop, klaar;

  function nieuw() {
    jij = { x: 18, y: H / 2 - 42, h: 84, b: 11 };
    computer = { x: B - 29, y: H / 2 - 42, h: 84, b: 11 };
    scoreJij = scoreComp = 0; klaar = false;
    bal = { x: B / 2, y: H / 2, vx: 4.6 * (Math.random() < .5 ? -1 : 1), vy: 3.1 * (Math.random() < .5 ? -1 : 1), r: 7 };
    Speelhal.bezig(0);
    teken();
    clearInterval(loop);
    loop = setInterval(stap, 1000 / 60);
  }

  function stap() {
    if (klaar) return;
    bal.x += bal.vx; bal.y += bal.vy;
    if (bal.y < bal.r || bal.y > H - bal.r) bal.vy *= -1;
    // de computer volgt de bal, maar niet sneller dan hij kan
    var doel = bal.y - computer.h / 2 + (Math.random() - .5) * 42;
    computer.y += Math.max(-4.4, Math.min(4.4, doel - computer.y));
    computer.y = Math.max(0, Math.min(H - computer.h, computer.y));
    if (bal.x - bal.r < jij.x + jij.b && bal.y > jij.y && bal.y < jij.y + jij.h && bal.vx < 0) {
      bal.vx = Math.abs(bal.vx) * 1.03;
      bal.vy += ((bal.y - (jij.y + jij.h / 2)) / (jij.h / 2)) * 1.4;
    }
    if (bal.x + bal.r > computer.x && bal.y > computer.y && bal.y < computer.y + computer.h && bal.vx > 0) {
      bal.vx = -Math.abs(bal.vx) * 1.03;
      bal.vy += ((bal.y - (computer.y + computer.h / 2)) / (computer.h / 2)) * 1.4;
    }
    if (bal.x < -20) { scoreComp++; punt(); }
    else if (bal.x > B + 20) { scoreJij++; punt(); }
    teken();
  }

  function punt() {
    Speelhal.bezig(scoreJij * 10);
    if (scoreJij >= 5 || scoreComp >= 5) {
      klaar = true;
      clearInterval(loop);
      klad.textContent = scoreJij >= 5 ? "Gewonnen!" : "De computer won.";
      Speelhal.klaar({ score: scoreJij * 10, gewonnen: scoreJij >= 5, detail: scoreJij + "-" + scoreComp });
      return;
    }
    bal.x = B / 2; bal.y = H / 2;
    bal.vx = 4.6 * (scoreJij > scoreComp ? 1 : -1);
    bal.vy = 3.1 * (Math.random() < .5 ? -1 : 1);
  }

  function teken() {
    stift.fillStyle = "#f7f8fc";
    stift.fillRect(0, 0, B, H);
    stift.setLineDash([7, 9]);
    stift.strokeStyle = "#d8dced";
    stift.beginPath(); stift.moveTo(B / 2, 0); stift.lineTo(B / 2, H); stift.stroke();
    stift.setLineDash([]);
    stift.fillStyle = "#2563eb";
    stift.fillRect(jij.x, jij.y, jij.b, jij.h);
    stift.fillStyle = "#ef5350";
    stift.fillRect(computer.x, computer.y, computer.b, computer.h);
    stift.fillStyle = "#1b1f2a";
    stift.beginPath(); stift.arc(bal.x, bal.y, bal.r, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#6b7280";
    stift.font = "700 20px system-ui";
    stift.fillText(scoreJij + " - " + scoreComp, B / 2 - 30, 30);
  }

  doek.addEventListener("mousemove", function (e) {
    var r = doek.getBoundingClientRect();
    jij.y = Math.max(0, Math.min(H - jij.h, (e.clientY - r.top) * (H / r.height) - jij.h / 2));
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowUp") jij.y = Math.max(0, jij.y - 28);
    if (e.key === "ArrowDown") jij.y = Math.min(H - jij.h, jij.y + 28);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
