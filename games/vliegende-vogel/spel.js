// Vliegende vogel: fladder met een tik of de spatie en glijd tussen de buizen door.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 540;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var vogel, buizen, score, klaar, beginTijd, doel = 10, gen = 0, laatste = 0;

  function flap() { if (!klaar) vogel.vy = -430; }

  function nieuw() {
    vogel = { x: 96, y: 250, vy: 0, r: 13 };
    buizen = [];
    for (var i = 0; i < 4; i++) buis(430 + i * 180);
    score = 0; klaar = false; beginTijd = Date.now();
    Speelhal.bezig(0);
    start();
  }

  function buis(x) {
    var gat = 140, top = 40 + Math.random() * (H - gat - 90);
    buizen.push({ x: x, top: top, gat: gat, gehad: false });
  }

  function stap(dt) {
    vogel.vy += 1500 * dt;
    vogel.y += vogel.vy * dt;
    if (vogel.y < vogel.r) { vogel.y = vogel.r; vogel.vy = 0; }
    if (vogel.y > H - vogel.r) return stop("de grond geraakt");
    for (var i = buizen.length - 1; i >= 0; i--) {
      var b = buizen[i];
      b.x -= 150 * dt;
      if (b.x < -50) { buizen.splice(i, 1); continue; }
      if (vogel.x + vogel.r > b.x && vogel.x - vogel.r < b.x + 46) {
        if (vogel.y - vogel.r < b.top || vogel.y + vogel.r > b.top + b.gat) return stop("tegen een buis gevlogen");
      }
      if (!b.gehad && b.x + 46 < vogel.x) { b.gehad = true; score += 1; Speelhal.bezig(score); }
    }
    var verste = 0;
    buizen.forEach(function (b) { verste = Math.max(verste, b.x); });
    if (verste < B - 180) buis(verste + 180);
  }

  function teken() {
    ctx.fillStyle = "#bfe3ff"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#8ec9a0"; ctx.fillRect(0, H - 40, B, 40);
    ctx.fillStyle = "#3f9d5a";
    buizen.forEach(function (b) {
      ctx.fillRect(b.x, 0, 46, b.top);
      ctx.fillRect(b.x, b.top + b.gat, 46, H - b.top - b.gat);
    });
    ctx.fillStyle = "#f5b83d";
    ctx.beginPath(); ctx.arc(vogel.x, vogel.y, vogel.r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#e08a1e";
    ctx.beginPath(); ctx.moveTo(vogel.x + vogel.r, vogel.y);
    ctx.lineTo(vogel.x + vogel.r + 10, vogel.y + 4); ctx.lineTo(vogel.x + vogel.r, vogel.y + 7); ctx.fill();
    ctx.fillStyle = "#2b2b2b";
    ctx.beginPath(); ctx.arc(vogel.x + 4, vogel.y - 4, 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#1b1f2a"; ctx.font = "700 30px system-ui";
    ctx.textAlign = "center"; ctx.fillText(score, B / 2, 52);
  }

  function stop(reden) {
    if (klaar) return; klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, zetten: score,
      gewonnen: score >= doel, detail: reden });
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

  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); flap(); });
  document.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "ArrowUp") flap(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
