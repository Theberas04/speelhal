// Sneeuwmannen bouwen: rol de sneeuwbal, groei door sneeuw en ontwijk de stenen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  var B = 360, H = 540;
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var bal, sneeuw, stenen, sneeuwTeller, steenTeller, score, klaar, beginTijd, doel = 3.0, gen = 0, laatste = 0;
  var naar = { x: 0, y: 0 };

  function nieuw() {
    bal = { x: B / 2, y: H / 2, r: 14, grootte: 0.6 };
    sneeuw = []; stenen = []; sneeuwTeller = 0; steenTeller = 0;
    score = 0; klaar = false; beginTijd = Date.now(); naar.x = naar.y = 0;
    Speelhal.bezig(bal.grootte); start();
  }

  function nieuwSneeuw() { sneeuw.push({ x: 20 + Math.random() * (B - 40), y: 20 + Math.random() * (H - 40), r: 12 }); }
  function nieuweSteen() { stenen.push({ x: 20 + Math.random() * (B - 40), y: 20 + Math.random() * (H - 40), r: 13 }); }

  function stap(dt) {
    bal.x += naar.x * 150 * dt; bal.y += naar.y * 150 * dt;
    bal.x = Math.max(20, Math.min(B - 20, bal.x));
    bal.y = Math.max(20, Math.min(H - 20, bal.y));
    sneeuwTeller -= dt; steenTeller -= dt;
    if (sneeuwTeller <= 0) { nieuwSneeuw(); sneeuwTeller = 0.6; }
    if (steenTeller <= 0) { nieuweSteen(); steenTeller = 1.1; }
    for (var i = sneeuw.length - 1; i >= 0; i--) {
      var s = sneeuw[i], dx = s.x - bal.x, dy = s.y - bal.y;
      if (dx * dx + dy * dy < (s.r + bal.r) * (s.r + bal.r)) {
        sneeuw.splice(i, 1); bal.grootte += 0.12; score = bal.grootte; Speelhal.bezig(Math.round(bal.grootte * 10) / 10);
      }
    }
    for (var j = stenen.length - 1; j >= 0; j--) {
      var k = stenen[j], ex = k.x - bal.x, ey = k.y - bal.y;
      if (ex * ex + ey * ey < (k.r + bal.r) * (k.r + bal.r)) {
        stenen.splice(j, 1); bal.grootte = Math.max(0.3, bal.grootte - 0.2);
      }
    }
    if (bal.grootte >= doel) return stop(true, "de sneeuwman is klaar");
  }

  function teken() {
    ctx.fillStyle = "#dff1ff"; ctx.fillRect(0, 0, B, H);
    sneeuw.forEach(function (s) {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
    });
    stenen.forEach(function (k) {
      ctx.fillStyle = "#8a8f9c";
      ctx.beginPath(); ctx.arc(k.x, k.y, k.r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#6b7089";
      ctx.beginPath(); ctx.arc(k.x - 3, k.y - 3, k.r / 3, 0, Math.PI * 2); ctx.fill();
    });
    var r = 12 + bal.grootte * 16;
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#bcd9ef"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(bal.x, bal.y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#111";
    ctx.beginPath(); ctx.arc(bal.x - r / 3, bal.y - r / 4, 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(bal.x + r / 3, bal.y - r / 4, 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#1b1f2a"; ctx.font = "700 20px system-ui"; ctx.textAlign = "center";
    ctx.fillText("sneeuwbal " + bal.grootte.toFixed(1) + " / " + doel.toFixed(1), B / 2, 30);
  }

  function stop(gewonnen, detail) {
    if (klaar) return; klaar = true;
    Speelhal.klaar({ score: Math.round(bal.grootte * 10) / 10, tijdMs: Date.now() - beginTijd,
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

  document.addEventListener("keydown", function (e) {
    if (e.key === "ArrowUp") { naar.x = 0; naar.y = -1; }
    else if (e.key === "ArrowDown") { naar.x = 0; naar.y = 1; }
    else if (e.key === "ArrowLeft") { naar.x = -1; naar.y = 0; }
    else if (e.key === "ArrowRight") { naar.x = 1; naar.y = 0; }
  });
  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); naar.x = naar.y = 0; });
  doek.addEventListener("pointermove", function (e) {
    if (e.buttons === 0 && e.pointerType === "mouse") return;
    var r = doek.getBoundingClientRect();
    bal.x = Math.max(20, Math.min(B - 20, (e.clientX - r.left) * B / r.width));
    bal.y = Math.max(20, Math.min(H - 20, (e.clientY - r.top) * H / r.height));
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
