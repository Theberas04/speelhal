// Luchtballonwedstrijd: zweef met de ballon door de ringen, de wind duwt mee.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 540;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var ballon, ringen, score, klaar, beginTijd, doel = 10, gen = 0, laatste = 0, teller, ringTeller;
  var op = false, neer = false, wind, windTeller;

  function nieuw() {
    ballon = { x: 80, y: H / 2, vy: 0, r: 18 };
    ringen = []; teller = 0; ringTeller = 0.8; wind = 0; windTeller = 1.5;
    score = 0; klaar = false; beginTijd = Date.now(); op = neer = false;
    Speelhal.bezig(0); start();
  }

  function ring() { ringen.push({ x: B + 40, y: 60 + Math.random() * (H - 120), r: 40, gehad: false }); }

  function stap(dt) {
    var kracht = (neer ? 1 : 0) - (op ? 1 : 0);
    ballon.vy += kracht * 260 * dt;
    ballon.vy += wind * dt;
    ballon.vy *= 0.96;
    ballon.y += ballon.vy * dt;
    if (ballon.y < 40) { ballon.y = 40; ballon.vy = 0; }
    if (ballon.y > H - 40) { ballon.y = H - 40; ballon.vy = 0; }
    windTeller -= dt;
    if (windTeller <= 0) { wind = (Math.random() - 0.5) * 260; windTeller = 1.2 + Math.random() * 1.2; }
    teller -= dt; ringTeller -= dt;
    if (ringTeller <= 0) { ring(); ringTeller = 1.4; }
    for (var i = ringen.length - 1; i >= 0; i--) {
      var r = ringen[i]; r.x -= 135 * dt;
      if (r.x + r.r < 0) { ringen.splice(i, 1); continue; }
      if (!r.gehad && Math.abs(r.x - ballon.x) < 6) {
        r.gehad = true;
        if (Math.abs(r.y - ballon.y) < r.r) { score++; Speelhal.bezig(score); }
        if (score >= doel) return stop(true, "alle ringen gepasseerd");
      }
    }
    void teller;
  }

  function teken() {
    var lg = ctx.createLinearGradient(0, 0, 0, H);
    lg.addColorStop(0, "#8fd0ff"); lg.addColorStop(1, "#dff1ff");
    ctx.fillStyle = lg; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "rgba(255,255,255,.6)";
    for (var i = 0; i < 4; i++) ctx.fillRect(0, (i * 140 + (Date.now() / 40) % 140), B, 2);
    ringen.forEach(function (r) {
      ctx.strokeStyle = r.gehad ? "#9aa5b5" : "#f6a623"; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2); ctx.stroke();
    });
    ctx.fillStyle = "#e05252";
    ctx.beginPath(); ctx.arc(ballon.x, ballon.y - 12, 20, Math.PI, 0); ctx.fill();
    ctx.fillStyle = "#b73f3f";
    ctx.beginPath(); ctx.arc(ballon.x, ballon.y - 12, 20, 0, Math.PI); ctx.fill();
    ctx.strokeStyle = "#6b4a2a"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(ballon.x - 10, ballon.y + 2); ctx.lineTo(ballon.x - 4, ballon.y + 20);
    ctx.moveTo(ballon.x + 10, ballon.y + 2); ctx.lineTo(ballon.x + 4, ballon.y + 20); ctx.stroke();
    ctx.fillStyle = "#8a5a33";
    ctx.beginPath(); ctx.roundRect(ballon.x - 8, ballon.y + 18, 16, 12, 3); ctx.fill();
    ctx.fillStyle = "#1b1f2a"; ctx.font = "700 22px system-ui"; ctx.textAlign = "center";
    ctx.fillText("ringen " + score + "/" + doel, B / 2, 32);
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

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowUp") op = true;
    if (e.key === "ArrowDown") neer = true;
  });
  document.addEventListener("keyup", function (e) {
    if (e.key === "ArrowUp") op = false;
    if (e.key === "ArrowDown") neer = false;
  });
  doek.addEventListener("pointerdown", function (e) {
    e.preventDefault();
    var r = doek.getBoundingClientRect();
    if ((e.clientY - r.top) > r.height / 2) neer = true; else op = true;
  });
  doek.addEventListener("pointerup", function () { op = neer = false; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
