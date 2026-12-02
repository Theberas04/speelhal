// Bal overgooien: gooi de bal precies over het net in het vak.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 540;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var netX = B / 2, grond = H - 70, doelvak, bal, worpen, raak, klaar, beginTijd, maxWorpen = 5;
  var gen = 0, laatste = 0, richten = false, richtpunt, gelukt;

  function nieuw() {
    doelvak = { x: netX + 40 + Math.random() * (B - netX - 120), b: 60 };
    bal = null; worpen = 0; raak = 0; klaar = false; beginTijd = Date.now();
    richten = false; richtpunt = null; gelukt = "";
    Speelhal.bezig(0); start();
  }

  function punt(e) {
    var r = doek.getBoundingClientRect();
    return { x: (e.clientX - r.left) * B / r.width, y: (e.clientY - r.top) * H / r.height };
  }

  function schiet() {
    if (klaar || bal || worpen >= maxWorpen || !richtpunt) return;
    var dx = richtpunt.x - 50, dy = richtpunt.y - (H - 40);
    bal = { x: 50, y: H - 40, vx: dx * 1.9, vy: dy * 1.9 };
    worpen++;
  }

  function stap(dt) {
    if (!bal) return;
    bal.vy += 380 * dt;
    bal.x += bal.vx * dt; bal.y += bal.vy * dt;
    if (bal.y >= grond) {
      var inVak = bal.x > doelvak.x && bal.x < doelvak.x + doelvak.b;
      if (inVak) { raak++; gelukt = "goed"; Speelhal.bezig(raak * 50); }
      else gelukt = "mis";
      bal = null;
      if (raak >= 3 || worpen >= maxWorpen) return stop(raak >= 3, raak >= 3 ? "genoeg ballen overgegooid" : "te vaak mis");
    }
    if (bal && (bal.x < -20 || bal.x > B + 20 || bal.y > H + 20)) {
      bal = null;
      if (worpen >= maxWorpen) return stop(false, "geen worpen meer");
    }
  }

  function teken() {
    ctx.fillStyle = "#bfe3ff"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#7c9a4f"; ctx.fillRect(0, grond, B, H - grond);
    ctx.fillStyle = "rgba(15,157,88,.35)"; ctx.fillRect(doelvak.x, grond, doelvak.b, H - grond);
    ctx.fillStyle = "#37414f";
    ctx.fillRect(netX - 3, grond - 150, 6, 150);
    for (var i = 0; i < 8; i++) ctx.fillRect(netX - 3, grond - 150 + i * 20, 6, 10);
    if (bal) { ctx.fillStyle = "#e0662f"; ctx.beginPath(); ctx.arc(bal.x, bal.y, 12, 0, Math.PI * 2); ctx.fill(); }
    if (richten && richtpunt) {
      ctx.strokeStyle = "rgba(0,0,0,.3)"; ctx.lineWidth = 2; ctx.setLineDash([6, 6]);
      ctx.beginPath(); ctx.moveTo(50, H - 40); ctx.lineTo(richtpunt.x, richtpunt.y); ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.fillStyle = "#1b1f2a"; ctx.font = "700 20px system-ui"; ctx.textAlign = "center";
    ctx.fillText("raak " + raak + "  -  worpen " + worpen + "/" + maxWorpen, B / 2, 32);
    ctx.font = "600 14px system-ui";
    ctx.fillText(gelukt === "goed" ? "mooi overgegooid!" : (gelukt === "mis" ? "ernaast" : "sleep om te mikken"), B / 2, 54);
  }

  function stop(gewonnen, detail) {
    if (klaar) return; klaar = true;
    Speelhal.klaar({ score: raak * 100, tijdMs: Date.now() - beginTijd, zetten: worpen,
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

  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); if (!bal) { richten = true; richtpunt = punt(e); } });
  doek.addEventListener("pointermove", function (e) { if (richten) richtpunt = punt(e); });
  doek.addEventListener("pointerup", function () { if (richten) { schiet(); richten = false; } });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
