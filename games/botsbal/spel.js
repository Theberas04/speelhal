// Botsbal (breakout) met de muis of de pijltjes.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas"), stift;
  var B = 480, H = 520;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Beweeg met de muis of de pijltjes. Spatie om te starten.";
  vlak.appendChild(klad);

  var plank, bal, blokken, score, ballen, loop, bezig, gepakt;

  function nieuw() {
    plank = { x: B / 2 - 55, y: H - 26, b: 110, h: 12 };
    score = 0; ballen = 3; bezig = false; gepakt = true;
    blokken = [];
    for (var rij = 0; rij < 5; rij++) for (var k = 0; k < 9; k++) {
      blokken.push({ x: 24 + k * 49, y: 46 + rij * 26, b: 44, h: 18, kleur: ["#2563eb", "#7c3aed", "#0f9d58", "#f7c948", "#ef5350"][rij] });
    }
    nieuweBal();
    Speelhal.bezig(0);
    teken();
    clearInterval(loop);
    loop = setInterval(stap, 1000 / 60);
  }

  function nieuweBal() {
    bal = { x: plank.x + plank.b / 2, y: plank.y - 8, vx: 0, vy: 0, r: 7 };
  }

  function start() {
    if (bezig) return;
    bezig = true; gepakt = false;
    bal.vx = 3.4 * (Math.random() < 0.5 ? -1 : 1);
    bal.vy = -4.4;
  }

  function stap() {
    if (gepakt) { bal.x = plank.x + plank.b / 2; bal.y = plank.y - 8; teken(); return; }
    bal.x += bal.vx; bal.y += bal.vy;
    if (bal.x < bal.r || bal.x > B - bal.r) bal.vx *= -1;
    if (bal.y < bal.r) bal.vy *= -1;
    if (bal.y > H + 20) {
      ballen--;
      gepakt = true;
      if (ballen <= 0) return einde();
      nieuweBal();
    }
    if (bal.vy > 0 && bal.y + bal.r > plank.y && bal.y - bal.r < plank.y + plank.h &&
        bal.x > plank.x - bal.r && bal.x < plank.x + plank.b + bal.r) {
      bal.vy = -Math.abs(bal.vy);
      bal.vx += ((bal.x - (plank.x + plank.b / 2)) / (plank.b / 2)) * 1.6;
      bal.vx = Math.max(-6, Math.min(6, bal.vx));
    }
    for (var i = 0; i < blokken.length; i++) {
      var bl = blokken[i];
      if (bal.x + bal.r > bl.x && bal.x - bal.r < bl.x + bl.b && bal.y + bal.r > bl.y && bal.y - bal.r < bl.y + bl.h) {
        blokken.splice(i, 1);
        bal.vy *= -1;
        score += 10;
        Speelhal.bezig(score);
        break;
      }
    }
    if (!blokken.length) return einde(true);
    teken();
  }

  function einde(gewonnen) {
    clearInterval(loop);
    bezig = false;
    Speelhal.klaar({ score: score, gewonnen: !!gewonnen, detail: gewonnen ? "alle blokken weg" : ballen + " ballen verspeeld" });
  }

  function teken() {
    stift.fillStyle = "#f7f8fc";
    stift.fillRect(0, 0, B, H);
    blokken.forEach(function (bl) {
      stift.fillStyle = bl.kleur;
      stift.beginPath();
      stift.roundRect ? stift.roundRect(bl.x, bl.y, bl.b, bl.h, 5) : stift.rect(bl.x, bl.y, bl.b, bl.h);
      stift.fill();
    });
    stift.fillStyle = "#1b1f2a";
    stift.beginPath();
    stift.roundRect ? stift.roundRect(plank.x, plank.y, plank.b, plank.h, 6) : stift.rect(plank.x, plank.y, plank.b, plank.h);
    stift.fill();
    stift.beginPath();
    stift.arc(bal.x, bal.y, bal.r, 0, Math.PI * 2);
    stift.fill();
    stift.fillStyle = "#6b7280";
    stift.font = "600 13px system-ui";
    stift.fillText("Score " + score + " -- ballen " + Math.max(0, ballen), 14, 24);
  }

  doek.addEventListener("mousemove", function (e) {
    var r = doek.getBoundingClientRect();
    plank.x = Math.max(0, Math.min(B - plank.b, (e.clientX - r.left) * (B / r.width) - plank.b / 2));
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") plank.x = Math.max(0, plank.x - 26);
    else if (e.key === "ArrowRight") plank.x = Math.min(B - plank.b, plank.x + 26);
    else if (e.key === " ") start();
  });
  doek.addEventListener("click", start);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
