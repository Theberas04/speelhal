// Klimmen: spring van platform naar platform en klim zo hoog mogelijk.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 420, Ho = 480;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = Ho;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var speler, platforms, camera, score, loop, klaar, links, rechts, hoogte;

  function nieuw() {
    speler = { x: W / 2, y: Ho - 100, vy: 0 };
    platforms = [{ x: W / 2 - 45, y: Ho - 60, breedte: 90 }];
    for (var i = 1; i < 8; i++) platforms.push({ x: 40 + Math.random() * (W - 130), y: Ho - 60 - i * 62, breedte: 90 });
    camera = 0; score = 0; klaar = false; links = false; rechts = false; hoogte = Ho - 60;
    Speelhal.bezig(0);
    teken();
    clearInterval(loop);
    loop = setInterval(stap, 25);
  }

  function stap() {
    if (klaar) return;
    if (links) speler.x -= 4.5;
    if (rechts) speler.x += 4.5;
    if (speler.x < 20) speler.x = 20;
    if (speler.x > W - 20) speler.x = W - 20;
    speler.vy += 0.45;
    speler.y += speler.vy;
    if (speler.vy > 0) {
      for (var i = 0; i < platforms.length; i++) {
        var p = platforms[i];
        if (speler.x > p.x - 10 && speler.x < p.x + p.breedte + 10 &&
            speler.y > p.y - 6 && speler.y < p.y + 20) {
          speler.vy = -10.5;
          break;
        }
      }
    }
    // hoger klimmen: nieuwe platforms boven
    if (speler.y < hoogte + 80) {
      hoogte -= 62;
      platforms.push({ x: 40 + Math.random() * (W - 130), y: hoogte, breedte: 90 });
      platforms = platforms.filter(function (p) { return p.y < speler.y + Ho; });
    }
    var schermY = speler.y - camera;
    if (schermY < Ho * 0.35) camera += (schermY - Ho * 0.35);
    if (speler.y - camera > Ho + 40) return einde();
    score = Math.max(score, Math.floor((Ho - 60 - hoogte) / 6));
    Speelhal.bezig(score);
    teken();
  }

  function einde() {
    klaar = true;
    clearInterval(loop);
    Speelhal.klaar({ score: score, gewonnen: score >= 100, detail: "hoogte " + score });
  }

  function teken() {
    var lucht = stift.createLinearGradient(0, 0, 0, Ho);
    lucht.addColorStop(0, "#1e3a8a");
    lucht.addColorStop(1, "#0ea5e9");
    stift.fillStyle = lucht;
    stift.fillRect(0, 0, W, Ho);
    platforms.forEach(function (p) {
      var y = p.y - camera;
      if (y < -20 || y > Ho + 20) return;
      stift.fillStyle = "#22c55e";
      stift.fillRect(p.x, y, p.breedte, 12);
    });
    stift.fillStyle = "#facc15";
    stift.beginPath(); stift.arc(speler.x, speler.y - camera - 12, 13, 0, Math.PI * 2); stift.fill();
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
