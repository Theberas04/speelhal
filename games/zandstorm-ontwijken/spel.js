// Zandstorm ontwijken: blijf in beweging en raak de neerkomende brokken zand niet aan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 380, H = 560, PW = 48, PH = 14;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = H;
  doek.style.cssText = "display:block;margin:0 auto;max-width:100%;height:auto;border-radius:12px;background:#3b2f22;touch-action:none;";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad";
  klad.textContent = "Beweeg met je vinger of de pijltjes en ontwijk het zand.";
  vlak.appendChild(klad);

  var px, korrels, score, tijd, afgelopen, loopt, laatste, spawn, wind;

  function reset() {
    px = W / 2; korrels = []; score = 0; tijd = 0; afgelopen = false; spawn = 0; wind = 0;
    laatste = performance.now(); Speelhal.bezig(0);
  }
  function punt(e) { var r = doek.getBoundingClientRect(); return (e.clientX - r.left) * (W / r.width); }
  function stap(dt) {
    tijd += dt;
    score = Math.floor(tijd * 10);
    Speelhal.bezig(score);
    wind = Math.sin(tijd / 3) * 45;
    spawn += dt;
    if (spawn > 0.12) {
      spawn = 0;
      korrels.push({ x: Math.random() * W, y: -10, r: 5 + Math.random() * 6, vy: 150 + Math.random() * 160 + tijd * 6, vx: wind * (0.5 + Math.random()) });
    }
    var py = H - 26;
    for (var i = korrels.length - 1; i >= 0; i--) {
      var k = korrels[i];
      k.x += k.vx * dt; k.y += k.vy * dt;
      if (k.y > H + 12) { korrels.splice(i, 1); continue; }
      if (k.y + k.r > py && k.y - k.r < py + PH && k.x > px - PW / 2 - k.r && k.x < px + PW / 2 + k.r) return einde();
    }
  }
  function einde() {
    if (afgelopen) return;
    afgelopen = true;
    Speelhal.klaar({ score: score, tijdMs: Math.round(tijd * 1000), zetten: 0, gewonnen: false, detail: Math.round(tijd) + " seconden volgehouden" });
  }
  function teken() {
    ctx.fillStyle = "#3b2f22"; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "rgba(210,180,130,0.25)"; ctx.lineWidth = 2;
    for (var i = 0; i < 12; i++) { var y = ((i * 53 + tijd * 140) % (H + 60)) - 30; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y + wind * 0.3); ctx.stroke(); }
    korrels.forEach(function (k) { ctx.fillStyle = "#d8b877"; ctx.beginPath(); ctx.arc(k.x, k.y, k.r, 0, 6.283); ctx.fill(); });
    ctx.fillStyle = "#2563eb"; ctx.fillRect(px - PW / 2, H - 26, PW, PH);
  }
  function lus() {
    if (!loopt) return;
    var nu = performance.now(), dt = Math.min(0.033, (nu - laatste) / 1000); laatste = nu;
    if (!afgelopen) stap(dt);
    teken();
    requestAnimationFrame(lus);
  }
  function start() { if (loopt) return; loopt = true; laatste = performance.now(); requestAnimationFrame(lus); }
  doek.addEventListener("pointerdown", function (e) { px = punt(e); });
  doek.addEventListener("pointermove", function (e) { if (e.buttons || e.pointerType === "touch") px = punt(e); });
  document.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") px -= 40; if (e.key === "ArrowRight") px += 40; });
  window.spelOpnieuw = function () { reset(); start(); };
  reset(); start();
})();
