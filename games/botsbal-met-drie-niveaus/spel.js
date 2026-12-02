// Botsbal met drie niveaus: kaats de bal en tik alle blokken weg. Drie verdiepingen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 440, H = 520;
  var doek = document.createElement("canvas"), stift;
  doek.width = B; doek.height = H;
  doek.style.cssText = "width:100%;max-width:440px;touch-action:none";
  vlak.appendChild(doek);
  stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad";
  klad.textContent = "Sleep of gebruik de pijltjes om te bewegen. Tik of spatie om te starten.";
  vlak.appendChild(klad);
  var plank, bal, blokken, score, ballen, niveau, loop, bezig, gepakt;

  function maakBlokken(lv) {
    blokken = [];
    var rijen = 3 + lv, kols = 9;
    for (var r = 0; r < rijen; r++) for (var k = 0; k < kols; k++) {
      blokken.push({ x: 24 + k * ((B - 48) / kols), y: 44 + r * 24, b: (B - 48) / kols - 5, h: 17,
        kleur: ["#2563eb", "#7c3aed", "#0f9d58", "#f7c948", "#ef5350", "#0e7490"][r % 6] });
    }
  }

  function nieuw() {
    plank = { x: B / 2 - 55, y: H - 26, b: 110, h: 12 };
    score = 0; ballen = 3; niveau = 1; bezig = false; gepakt = true;
    maakBlokken(1);
    nieuweBal();
    Speelhal.bezig(0);
    teken();
    clearInterval(loop);
    loop = setInterval(stap, 1000 / 60);
  }

  function nieuweBal() { bal = { x: plank.x + plank.b / 2, y: plank.y - 8, vx: 0, vy: 0, r: 7 }; }

  function start() {
    if (bezig) return;
    bezig = true; gepakt = false;
    bal.vx = 3.2 * (Math.random() < 0.5 ? -1 : 1);
    bal.vy = -4.2;
  }

  function stap() {
    if (gepakt) { bal.x = plank.x + plank.b / 2; bal.y = plank.y - 8; teken(); return; }
    bal.x += bal.vx; bal.y += bal.vy;
    if (bal.x < bal.r || bal.x > B - bal.r) bal.vx *= -1;
    if (bal.y < bal.r) bal.vy *= -1;
    if (bal.y > H + 20) {
      ballen--; gepakt = true;
      if (ballen <= 0) return einde(false);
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
        bal.vy *= -1; score += 10; Speelhal.bezig(score);
        break;
      }
    }
    if (!blokken.length) {
      niveau++;
      if (niveau > 3) return einde(true);
      ballen = 3; bezig = false; gepakt = true;
      maakBlokken(niveau); nieuweBal(); plank.x = B / 2 - 55;
      klad.textContent = "Niveau " + niveau + "! Nog " + (4 - niveau) + " te gaan.";
      return;
    }
    teken();
  }

  function einde(gewonnen) {
    clearInterval(loop); bezig = false;
    Speelhal.klaar({ score: score, gewonnen: !!gewonnen, detail: gewonnen ? "drie niveaus uitgespeeld" : "af in niveau " + niveau });
  }

  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, B, H);
    blokken.forEach(function (bl) {
      stift.fillStyle = bl.kleur; stift.beginPath();
      stift.roundRect ? stift.roundRect(bl.x, bl.y, bl.b, bl.h, 5) : stift.rect(bl.x, bl.y, bl.b, bl.h);
      stift.fill();
    });
    stift.fillStyle = "#1b1f2a"; stift.beginPath();
    stift.roundRect ? stift.roundRect(plank.x, plank.y, plank.b, plank.h, 6) : stift.rect(plank.x, plank.y, plank.b, plank.h);
    stift.fill();
    stift.beginPath(); stift.arc(bal.x, bal.y, bal.r, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#6b7280"; stift.font = "600 14px system-ui";
    stift.fillText("Score " + score + "  niveau " + niveau + "  ballen " + Math.max(0, ballen), 12, 24);
  }

  function verplaats(clientX) {
    var r = doek.getBoundingClientRect();
    plank.x = Math.max(0, Math.min(B - plank.b, (clientX - r.left) * (B / r.width) - plank.b / 2));
  }
  doek.addEventListener("mousemove", function (e) { verplaats(e.clientX); });
  doek.addEventListener("touchmove", function (e) { verplaats(e.touches[0].clientX); e.preventDefault(); }, { passive: false });
  doek.addEventListener("mousedown", start);
  doek.addEventListener("touchstart", function (e) { verplaats(e.touches[0].clientX); start(); }, { passive: true });
  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") plank.x = Math.max(0, plank.x - 26);
    else if (e.key === "ArrowRight") plank.x = Math.min(B - plank.b, plank.x + 26);
    else if (e.key === " ") start();
  });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
