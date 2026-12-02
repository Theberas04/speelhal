// Touwtjespringen: spring over het draaiende touw op het juiste moment.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 460;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var touwHoek, snelheid, speler, score, klaar, beginTijd, doel = 20, gen = 0, laatste = 0, wasLaag;

  function nieuw() {
    touwHoek = 0; snelheid = 3.4; score = 0; wasLaag = false;
    speler = { y: 0, vy: 0 };
    klaar = false; beginTijd = Date.now();
    Speelhal.bezig(0); start();
  }

  function spring() {
    if (klaar) return;
    if (speler.y === 0) speler.vy = -520;
  }

  function stap(dt) {
    if (speler.vy !== 0 || speler.y !== 0) {
      speler.vy += 1700 * dt;
      speler.y += speler.vy * dt;
      if (speler.y >= 0) { speler.y = 0; speler.vy = 0; }
    }
    if (speler.vy === 0 && speler.y === 0) speler.vy = 0.0001;
    touwHoek += snelheid * dt;
    if (touwHoek > Math.PI * 2) touwHoek -= Math.PI * 2;
    // het touw is laag als de tip bijna de grond raakt
    var laag = touwHoek < 0.5 || touwHoek > Math.PI * 2 - 0.5;
    if (laag && !wasLaag) {
      if (speler.y > -30) return stop(false, "over het touw gestruikeld");
      score++; snelheid += 0.12; Speelhal.bezig(score);
      if (score >= doel) return stop(true, "alle sprongen gehaald");
    }
    wasLaag = laag;
    if (speler.y === 0) speler.vy = 0.0001;
  }

  function teken() {
    ctx.fillStyle = "#eaf5e0"; ctx.fillRect(0, 0, B, H);
    var cx = B / 2, cy = 120, L = 260, grond = H - 90;
    ctx.strokeStyle = "#8a8a8a"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx - 150, cy); ctx.lineTo(cx + 150, cy); ctx.stroke();
    var tx = cx + Math.sin(touwHoek) * L, ty = cy + Math.cos(touwHoek) * L;
    ctx.strokeStyle = "#37414f"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(tx, ty); ctx.stroke();
    ctx.fillStyle = "#37414f";
    ctx.beginPath(); ctx.arc(tx, ty, 7, 0, Math.PI * 2); ctx.fill();
    var py = grond + speler.y;
    ctx.fillStyle = "#f2c14e";
    ctx.beginPath(); ctx.arc(cx, py - 18, 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#2b3a55";
    ctx.beginPath(); ctx.roundRect(cx - 10, py - 4, 20, 26, 6); ctx.fill();
    ctx.fillStyle = "#111";
    ctx.beginPath(); ctx.arc(cx - 5, py - 22, 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + 5, py - 22, 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#1b1f2a"; ctx.font = "700 20px system-ui"; ctx.textAlign = "center";
    ctx.fillText("sprongen " + score + "/" + doel, B / 2, 34);
    ctx.font = "600 14px system-ui";
    ctx.fillText("tik om te springen als het touw laag komt", B / 2, 56);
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
