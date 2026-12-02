// Pinguïnspringen: spring van ijsschots naar ijsschots en blijf boven het water.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 540;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var pinguin, schotsen, score, klaar, beginTijd, doel = 12, gen = 0, laatste = 0, wereldX, opGrond;
  var vasteX = 84, zwaarte = 1900, sprongkracht = -720, waterY = H - 90;

  function nieuw() {
    schotsen = []; wereldX = 0;
    var x = 0;
    for (var i = 0; i < 16; i++) {
      var breedte = 80 + Math.random() * 60;
      schotsen.push({ x: x, b: breedte, geraakt: i === 0, drift: (Math.random() - 0.5) * 12 });
      x += breedte + 66 + Math.random() * 55;
    }
    pinguin = { x: 40, y: waterY - 40, vy: 0, r: 14 };
    score = 0; klaar = false; beginTijd = Date.now(); opGrond = true;
    Speelhal.bezig(0); start();
  }

  function schotsBij(px) {
    for (var i = 0; i < schotsen.length; i++) {
      var s = schotsen[i];
      if (px >= s.x - wereldX && px <= s.x + s.b - wereldX) return s;
    }
    return null;
  }

  function spring() { if (!klaar && opGrond) { pinguin.vy = sprongkracht; opGrond = false; } }

  function stap(dt) {
    wereldX += 150 * dt;
    pinguin.vy += zwaarte * dt;
    pinguin.y += pinguin.vy * dt;
    var s = schotsBij(pinguin.x);
    if (s && pinguin.vy >= 0 && pinguin.y + pinguin.r >= waterY) {
      pinguin.y = waterY - pinguin.r; pinguin.vy = 0; opGrond = true;
    } else if (!s) {
      opGrond = false;
    }
    if (pinguin.y - pinguin.r > H + 30) return stop(false, "in het water gevallen");
    var voetX = pinguin.x + wereldX;
    schotsen.forEach(function (z) {
      if (!z.geraakt && z.x + z.b < voetX) { z.geraakt = true; score++; Speelhal.bezig(score); }
    });
    if (score >= doel) return stop(true, "alle schotsen overgestoken");
    if (schotsen.length && schotsen[schotsen.length - 1].x - wereldX < B + 400) {
      var laatste = schotsen[schotsen.length - 1];
      schotsen.push({ x: laatste.x + laatste.b + 66 + Math.random() * 55, b: 80 + Math.random() * 60,
        geraakt: false, drift: (Math.random() - 0.5) * 12 });
    }
  }

  function teken() {
    ctx.fillStyle = "#1f6fb2"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "rgba(255,255,255,.12)";
    for (var i = 0; i < 6; i++) ctx.fillRect(0, (i * 90 + (Date.now() / 30) % 90), B, 2);
    schotsen.forEach(function (s) {
      var sx = s.x - wereldX;
      if (sx > B || sx + s.b < 0) return;
      ctx.fillStyle = "#eaf6ff";
      ctx.beginPath(); ctx.roundRect(sx, waterY, s.b, 26, 8); ctx.fill();
      ctx.fillStyle = "#bcd9ef";
      ctx.fillRect(sx + 6, waterY + 20, s.b - 12, 6);
    });
    ctx.fillStyle = "#22314a";
    ctx.beginPath(); ctx.ellipse(pinguin.x, pinguin.y, pinguin.r, pinguin.r + 2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.beginPath(); ctx.ellipse(pinguin.x, pinguin.y + 4, pinguin.r * 0.6, pinguin.r * 0.8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#e0662f";
    ctx.beginPath(); ctx.moveTo(pinguin.x + 4, pinguin.y - 2);
    ctx.lineTo(pinguin.x + 14, pinguin.y + 1); ctx.lineTo(pinguin.x + 4, pinguin.y + 4); ctx.fill();
    ctx.fillStyle = "#111";
    ctx.beginPath(); ctx.arc(pinguin.x + 2, pinguin.y - 5, 2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "700 22px system-ui"; ctx.textAlign = "center";
    ctx.fillText("schotsen " + score + "/" + doel, B / 2, 32);
  }

  function stop(gewonnen, detail) {
    if (klaar) return; klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, gewonnen: gewonnen, detail: detail });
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

  document.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "ArrowUp") spring(); });
  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); spring(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
