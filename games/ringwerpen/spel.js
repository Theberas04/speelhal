// Ringwerpen: gooi de ring om de fles.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 540;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var fles, ring, worpen, klaar, beginTijd, maxWorpen = 6, gen = 0, laatste = 0;
  var richten = false, begin, richtpunt, gelukt;

  function nieuw() {
    fles = { x: 110 + Math.random() * (B - 220), y: H - 130, h: 90 };
    ring = null; worpen = 0; klaar = false; beginTijd = Date.now();
    richten = false; begin = null; richtpunt = null; gelukt = false;
    Speelhal.bezig(0); start();
  }

  function punt(e) {
    var r = doek.getBoundingClientRect();
    return { x: (e.clientX - r.left) * B / r.width, y: (e.clientY - r.top) * H / r.height };
  }

  function schiet() {
    if (klaar || ring || worpen >= maxWorpen || !richtpunt) return;
    var dx = richtpunt.x - 60, dy = richtpunt.y - (H - 50);
    ring = { x: 60, y: H - 50, vx: dx * 1.9, vy: dy * 1.9 };
    worpen++;
  }

  function stap(dt) {
    if (!ring) return;
    ring.vy += 360 * dt;
    ring.x += ring.vx * dt; ring.y += ring.vy * dt;
    // de ring moet netjes om de hals van de fles zakken
    if (ring.vy > 0) {
      var halsTop = fles.y - fles.h / 2;
      if (ring.y >= halsTop - 6 && ring.y <= halsTop + 14) {
        if (Math.abs(ring.x - fles.x) < 14) {
          gelukt = true;
          Speelhal.bezig(1000);
          return stop(true, "de ring om de fles in " + worpen + " worpen");
        }
      }
    }
    if (ring.y > H + 20 || ring.x < -20 || ring.x > B + 20) {
      ring = null;
      if (worpen >= maxWorpen) return stop(false, "geen ringen meer");
    }
  }

  function teken() {
    ctx.fillStyle = "#eaf5e0"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#cfe3b8"; ctx.fillRect(0, H - 40, B, 40);
    // de fles
    ctx.fillStyle = "#2f7d4f";
    ctx.beginPath(); ctx.roundRect(fles.x - 14, fles.y - fles.h / 2, 28, fles.h, 8); ctx.fill();
    ctx.fillStyle = "#1f5c38";
    ctx.fillRect(fles.x - 5, fles.y - fles.h / 2 - 16, 10, 20);
    ctx.fillStyle = "#e7c14b";
    ctx.fillRect(fles.x - 15, fles.y - 6, 30, 16);
    var halsTop = fles.y - fles.h / 2;
    ctx.fillStyle = "#e05252";
    ctx.beginPath(); ctx.arc(fles.x, halsTop, 5, 0, Math.PI * 2); ctx.fill();
    if (ring) {
      ctx.strokeStyle = gelukt ? "#0f9d58" : "#e0662f"; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.ellipse(ring.x, ring.y, 14, 6, 0, 0, Math.PI * 2); ctx.stroke();
    }
    if (richten && richtpunt) {
      ctx.strokeStyle = "rgba(0,0,0,.3)"; ctx.lineWidth = 2; ctx.setLineDash([6, 6]);
      ctx.beginPath(); ctx.moveTo(60, H - 50); ctx.lineTo(richtpunt.x, richtpunt.y); ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.fillStyle = "#1b1f2a"; ctx.font = "700 20px system-ui"; ctx.textAlign = "center";
    ctx.fillText("worpen " + worpen + "/" + maxWorpen, B / 2, 32);
    ctx.font = "600 14px system-ui";
    ctx.fillText("sleep om te mikken; laat los op de hals", B / 2, 54);
  }

  function stop(gewonnen, detail) {
    if (klaar) return; klaar = true;
    Speelhal.klaar({ score: gewonnen ? Math.max(0, 1000 - worpen * 100) : 0,
      tijdMs: Date.now() - beginTijd, zetten: worpen, gewonnen: gewonnen, detail: detail });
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
