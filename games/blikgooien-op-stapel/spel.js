// Blikgooien op stapel: gooi de ballen en raak de blikken toren.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 540;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var blikken, bal, worpen, klaar, beginTijd, maxWorpen = 6, gen = 0, laatste = 0;
  var richten = false, begin, richtpunt;

  function nieuw() {
    blikken = [];
    var bx = B / 2, by = H - 120;
    for (var rij = 0; rij < 3; rij++) {
      var aantal = 3 - rij;
      for (var k = 0; k < aantal; k++) {
        blikken.push({ x: bx + (k - (aantal - 1) / 2) * 40, y: by - rij * 46, b: 32, h: 42, weg: false });
      }
    }
    bal = null; worpen = 0; klaar = false; beginTijd = Date.now();
    richten = false; begin = null; richtpunt = null;
    Speelhal.bezig(0); start();
  }

  function punt(e) {
    var r = doek.getBoundingClientRect();
    return { x: (e.clientX - r.left) * B / r.width, y: (e.clientY - r.top) * H / r.height };
  }

  function over() { return blikken.filter(function (b) { return !b.weg; }).length; }

  function schiet() {
    if (klaar || bal || worpen >= maxWorpen || !richtpunt) return;
    var dx = richtpunt.x - 60, dy = richtpunt.y - (H - 40);
    bal = { x: 60, y: H - 40, vx: dx * 2.2, vy: dy * 2.2, r: 12 };
    worpen++;
  }

  function stap(dt) {
    if (!bal) return;
    bal.vy += 420 * dt;
    bal.x += bal.vx * dt; bal.y += bal.vy * dt;
    for (var i = 0; i < blikken.length; i++) {
      var b = blikken[i];
      if (b.weg) continue;
      if (bal.x + bal.r > b.x - b.b / 2 && bal.x - bal.r < b.x + b.b / 2 &&
          bal.y + bal.r > b.y - b.h / 2 && bal.y - bal.r < b.y + b.h / 2) {
        b.weg = true; bal.vx *= 0.6;
        Speelhal.bezig((9 - over()) * 100);
      }
    }
    if (over() === 0) return stop(true, "de hele toren omgegooid in " + worpen + " worpen");
    if (bal.x < -20 || bal.x > B + 20 || bal.y > H + 20) {
      bal = null;
      if (worpen >= maxWorpen) return stop(false, "geen ballen meer, " + over() + " blikken staan nog");
    }
  }

  function teken() {
    ctx.fillStyle = "#bfe3ff"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#6fae54"; ctx.fillRect(0, H - 40, B, 40);
    blikken.forEach(function (b) {
      if (b.weg) return;
      ctx.fillStyle = "#c9ccd4";
      ctx.beginPath(); ctx.roundRect(b.x - b.b / 2, b.y - b.h / 2, b.b, b.h, 4); ctx.fill();
      ctx.fillStyle = "#e05252"; ctx.fillRect(b.x - b.b / 2, b.y - 8, b.b, 16);
      ctx.fillStyle = "#9aa0ab"; ctx.fillRect(b.x - b.b / 2, b.y - b.h / 2, b.b, 4);
    });
    if (bal) { ctx.fillStyle = "#e0662f"; ctx.beginPath(); ctx.arc(bal.x, bal.y, bal.r, 0, Math.PI * 2); ctx.fill(); }
    if (richten && richtpunt) {
      ctx.strokeStyle = "rgba(0,0,0,.35)"; ctx.lineWidth = 2; ctx.setLineDash([6, 6]);
      ctx.beginPath(); ctx.moveTo(60, H - 40); ctx.lineTo(richtpunt.x, richtpunt.y); ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.fillStyle = "#1b1f2a"; ctx.font = "700 20px system-ui"; ctx.textAlign = "center";
    ctx.fillText("worpen " + worpen + "/" + maxWorpen, B / 2, 32);
    ctx.font = "600 14px system-ui";
    ctx.fillText("sleep vanaf de bal om te mikken", B / 2, 54);
  }

  function stop(gewonnen, detail) {
    if (klaar) return; klaar = true;
    Speelhal.klaar({ score: (9 - over()) * 100, tijdMs: Date.now() - beginTijd, zetten: worpen,
      gewonnen: gewonnen, detail: detail });
  }

  function start() {
    laatste = 0; var mijn = ++gen;
    requestAnimationFrame(function lus(nu) {
      if (mijn !== gen || klaar) return;
      if (!laatste) laatste = nu;
      var dt = Math.min(0.04, (nu - laatste) / 1000); laatste = nu;
      stap(dt); teken();
      requestAnimationFrame(lus);
    });
  }

  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); richten = true; richtpunt = punt(e); });
  doek.addEventListener("pointermove", function (e) { if (richten) richtpunt = punt(e); });
  doek.addEventListener("pointerup", function () { if (richten) { schiet(); richten = false; } });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
