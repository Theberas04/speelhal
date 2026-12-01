// galaga-lite: ruimtewezens die duiken.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 480, H = 380, doek = document.createElement("canvas"), stift;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  stift = doek.getContext("2d");
  var vijanden, spelerX, kogels, score, levens, golf, tikker, gedaan, raf, laatste, toetsen = {};

  function zetGolf(n) {
    golf = n; vijanden = [];
    for (var r = 0; r < 3; r++) for (var c = 0; c < 6; c++) {
      vijanden.push({ x: 70 + c * 60, y: 40 + r * 40, huis: { x: 70 + c * 60, y: 40 + r * 40 }, duik: false, levend: true });
    }
    golf *= 1;
  }

  function nieuw() {
    score = 0; levens = 3; gedaan = false; spelerX = B / 2; kogels = []; tikker = 0;
    zetGolf(1); Speelhal.bezig(0); laatste = 0;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);
  }

  function loop(ts) {
    if (!laatste) laatste = ts;
    var dt = Math.min(40, ts - laatste) / 1000; laatste = ts;
    stap(dt); teken();
    if (!gedaan) raf = requestAnimationFrame(loop);
  }

  function stap(dt) {
    if (toetsen["arrowleft"] || toetsen["a"]) spelerX -= 250 * dt;
    if (toetsen["arrowright"] || toetsen["d"]) spelerX += 250 * dt;
    spelerX = Math.max(18, Math.min(B - 18, spelerX));

    tikker += dt;
    var levend = vijanden.filter(function (v) { return v.levend; });
    if (!levend.length) { zetGolf(golf + 1); Speelhal.bezig(score); return; }
    if (tikker > 1.4) {
      tikker = 0;
      var k = levend[Math.floor(Math.random() * levend.length)];
      k.duik = true;
    }

    vijanden.forEach(function (v) {
      if (!v.levend) return;
      if (v.duik) {
        var hoek = Math.atan2(H - 40 - v.y, spelerX - v.x);
        var sp = 90 + golf * 20;
        v.x += Math.cos(hoek) * sp * dt;
        v.y += Math.sin(hoek) * sp * dt;
        if (v.y > H - 30) { v.x = v.huis.x; v.y = v.huis.y; v.duik = false; }
      } else {
        v.x = v.huis.x + Math.sin((tikker + v.huis.y) * 1.5) * 26;
      }
    });

    kogels.forEach(function (k) { k.y -= 460 * dt; });
    kogels = kogels.filter(function (k) { return k.y > -8; });
    kogels.forEach(function (k) {
      vijanden.forEach(function (v) {
        if (v.levend && k && k.x > v.x && k.x < v.x + 30 && k.y < v.y + 24 && k.y > v.y) { v.levend = false; k.y = -99; score += 20; Speelhal.bezig(score); }
      });
    });
    kogels = kogels.filter(function (k) { return k.y > -8; });

    levend.concat([]).forEach(function (v) {
      if (!v.levend) return;
      if (Math.abs(v.x + 15 - spelerX) < 20 && Math.abs(v.y + 12 - (H - 24)) < 18) {
        levens--; v.duik = false; v.x = v.huis.x; v.y = v.huis.y;
      }
    });
    if (levens <= 0) einde(false);
  }

  function einde(gewonnen) {
    gedaan = true;
    Speelhal.klaar({ score: score, gewonnen: gewonnen, detail: "golf " + golf });
  }

  function teken() {
    stift.fillStyle = "#0b0f1a"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#1c2230";
    for (var i = 0; i < 60; i++) { var x = (i * 83) % B, y = (i * 47) % (H - 40); stift.fillRect(x, y, 2, 2); }
    vijanden.forEach(function (v) {
      if (!v.levend) return;
      stift.fillStyle = v.duik ? "#f59e0b" : "#db2777";
      stift.beginPath(); stift.arc(v.x + 15, v.y + 12, 13, 0, Math.PI * 2); stift.fill();
      stift.fillStyle = "#0b0f1a"; stift.fillRect(v.x + 8, v.y + 8, 5, 5); stift.fillRect(v.x + 17, v.y + 8, 5, 5);
    });
    stift.fillStyle = "#2563eb"; stift.fillRect(spelerX - 16, H - 24, 32, 12);
    stift.fillRect(spelerX - 3, H - 32, 6, 8);
    stift.fillStyle = "#fff";
    kogels.forEach(function (k) { stift.fillRect(k.x - 2, k.y, 4, 12); });
    stift.fillStyle = "#94a3b8"; stift.font = "14px system-ui, sans-serif";
    stift.fillText("Golf " + golf + "  Levens " + levens + "  Score " + score, 12, 20);
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase(); toetsen[k] = true;
    if (k === " " && !gedaan) kogels.push({ x: spelerX, y: H - 34 });
  });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
