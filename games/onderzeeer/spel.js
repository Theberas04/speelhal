// Onderzeeër: duik weg voor de mijnen en bereik de gevraagde diepte.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 540;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var boot, mijnen, score, klaar, beginTijd, doel = 400, gen = 0, laatste = 0, teller;
  var op = false, neer = false, diepte = 0;

  function nieuw() {
    boot = { x: 70, y: H / 2, r: 16 };
    mijnen = []; teller = 0; score = 0; klaar = false; beginTijd = Date.now();
    op = neer = false;
    Speelhal.bezig(0); start();
  }

  function mijn() {
    var r = 14 + Math.random() * 10;
    var gat = 110;
    mijnen.push({ x: B + r, y: 30 + Math.random() * (H - 60), r: r, v: 120 + Math.random() * 140,
      gatY: 30 + Math.random() * (H - 60), gat: gat });
  }

  function stap(dt) {
    if (op) boot.y -= 240 * dt;
    if (neer) boot.y += 240 * dt;
    boot.y = Math.max(20, Math.min(H - 20, boot.y));
    diepte += 55 * dt;
    score = Math.round(diepte); Speelhal.bezig(score);
    if (score >= doel) return stop(true, "de gewenste diepte bereikt");
    teller -= dt;
    if (teller <= 0) { mijn(); teller = Math.max(0.5, 0.95 - score / 800); }
    for (var i = mijnen.length - 1; i >= 0; i--) {
      var m = mijnen[i];
      m.x -= m.v * dt;
      if (m.x + m.r < 0) { mijnen.splice(i, 1); continue; }
      var dx = m.x - boot.x, dy = m.y - boot.y;
      if (dx * dx + dy * dy < (m.r + boot.r) * (m.r + boot.r)) return stop(false, "op een mijn gevaren");
    }
  }

  function teken() {
    var lg = ctx.createLinearGradient(0, 0, 0, H);
    lg.addColorStop(0, "#0a3b5c"); lg.addColorStop(1, "#02121f");
    ctx.fillStyle = lg; ctx.fillRect(0, 0, B, H);
    for (var i = 0; i < 40; i++) {
      ctx.fillStyle = "rgba(180,220,255,.12)";
      ctx.beginPath(); ctx.arc((i * 71 + (Date.now() / 40) % 71), (i * 47) % H, 2, 0, Math.PI * 2); ctx.fill();
    }
    mijnen.forEach(function (m) {
      ctx.fillStyle = "#39404d";
      ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#39404d"; ctx.lineWidth = 3;
      for (var k = 0; k < 8; k++) {
        var a = k / 8 * Math.PI * 2;
        ctx.beginPath(); ctx.moveTo(m.x + Math.cos(a) * m.r, m.y + Math.sin(a) * m.r);
        ctx.lineTo(m.x + Math.cos(a) * (m.r + 6), m.y + Math.sin(a) * (m.r + 6)); ctx.stroke();
      }
      ctx.fillStyle = "#e0a11f";
      ctx.beginPath(); ctx.arc(m.x, m.y, 3, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = "#f2c14e";
    ctx.beginPath(); ctx.ellipse(boot.x, boot.y, boot.r + 6, boot.r, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#c99a2e";
    ctx.fillRect(boot.x - 4, boot.y - boot.r - 9, 8, 10);
    ctx.fillStyle = "#111";
    ctx.beginPath(); ctx.arc(boot.x + 6, boot.y - 3, 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "700 20px system-ui"; ctx.textAlign = "center";
    ctx.fillText("diepte " + score + " / " + doel + " m", B / 2, 30);
  }

  function stop(gewonnen, detail) {
    if (klaar) return; klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, gewonnen: gewonnen, detail: detail });
  }

  function start() {
    laatste = 0; var mijn2 = ++gen;
    requestAnimationFrame(function lus(nu) {
      if (mijn2 !== gen || klaar) return;
      if (!laatste) laatste = nu;
      var dt = Math.min(0.04, (nu - laatste) / 1000); laatste = nu;
      stap(dt); teken();
      requestAnimationFrame(lus);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowUp") op = true;
    if (e.key === "ArrowDown") neer = true;
  });
  document.addEventListener("keyup", function (e) {
    if (e.key === "ArrowUp") op = false;
    if (e.key === "ArrowDown") neer = false;
  });
  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); op = true; });
  doek.addEventListener("pointerup", function () { op = false; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
