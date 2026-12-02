// Raket landen: daal zachtjes op het platform met je stuwraket.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var W = 380, H = 560, G = 95;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = H;
  doek.style.cssText = "display:block;margin:0 auto;max-width:100%;height:auto;border-radius:12px;background:#05070f;touch-action:none;";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var balk = document.createElement("div");
  balk.style.cssText = "display:flex;gap:14px;justify-content:center;margin-top:10px;";
  vlak.appendChild(balk);
  function knop(t) { var k = document.createElement("button"); k.type = "button"; k.className = "knopje"; k.style.cssText = "min-width:110px;min-height:54px;font-size:1.2rem;font-weight:700;"; k.textContent = t; return k; }
  var links = knop("\u25c0"), rechts = knop("\u25b6");
  balk.appendChild(links); balk.appendChild(rechts);
  var klad = document.createElement("p"); klad.className = "klad";
  klad.textContent = "Houd het scherm vast om te stuwen. Land zacht op het platform.";
  vlak.appendChild(klad);

  var raket, platform, score, niveau, stuw, stuur, afgelopen, loopt, laatste;

  function nieuwNiveau() {
    platform = { x: 60 + Math.random() * (W - 200), w: 90, y: H - 40 };
    raket = { x: 60 + Math.random() * (W - 120), y: 40, vx: (Math.random() - 0.5) * 40, vy: 0 };
    stuw = false; stuur = 0;
  }
  function reset() { score = 0; niveau = 1; afgelopen = false; nieuwNiveau(); laatste = performance.now(); Speelhal.bezig(0); }
  function punt(e) { var r = doek.getBoundingClientRect(); return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) }; }
  function einde(win, zachtheid) {
    if (afgelopen) return;
    afgelopen = true;
    Speelhal.klaar({ score: score, tijdMs: 0, zetten: niveau - 1, gewonnen: win,
      detail: win ? "alle platformen gehaald" : "neergestort op niveau " + niveau + " (" + zachtheid + ")" });
  }
  function stap(dt) {
    if (stuw) raket.vy -= 150 * dt;
    raket.vy += G * dt;
    raket.vx += stuur * 70 * dt;
    raket.vx = Math.max(-70, Math.min(70, raket.vx));
    raket.x += raket.vx * dt; raket.y += raket.vy * dt;
    if (raket.x < 14) { raket.x = 14; raket.vx = 0; }
    if (raket.x > W - 14) { raket.x = W - 14; raket.vx = 0; }
    if (raket.y < 10) { raket.y = 10; raket.vy = 0; }
    if (raket.y >= platform.y) {
      var opPlatform = raket.x > platform.x && raket.x < platform.x + platform.w;
      if (opPlatform && raket.vy < 75 && Math.abs(raket.vx) < 60) {
        score += Math.round(200 - raket.vy);
        Speelhal.bezig(score);
        niveau += 1;
        if (niveau > 5) return einde(true, "veilig");
        nieuwNiveau();
      } else {
        einde(false, "te hard");
      }
    }
    if (raket.y > H + 40) einde(false, "gemist");
  }
  function teken() {
    ctx.fillStyle = "#05070f"; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#334155"; ctx.fillRect(0, platform.y, W, H - platform.y);
    ctx.fillStyle = "#84cc16"; ctx.fillRect(platform.x, platform.y - 8, platform.w, 8);
    ctx.fillStyle = "#e2e8f0";
    ctx.beginPath(); ctx.moveTo(raket.x, raket.y - 14); ctx.lineTo(raket.x - 10, raket.y + 12); ctx.lineTo(raket.x + 10, raket.y + 12); ctx.closePath(); ctx.fill();
    if (stuw) { ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.moveTo(raket.x - 7, raket.y + 12); ctx.lineTo(raket.x + 7, raket.y + 12); ctx.lineTo(raket.x, raket.y + 30 + Math.random() * 10); ctx.closePath(); ctx.fill(); }
  }
  function lus() {
    if (!loopt) return;
    var nu = performance.now(), dt = Math.min(0.033, (nu - laatste) / 1000); laatste = nu;
    if (!afgelopen) stap(dt);
    teken();
    requestAnimationFrame(lus);
  }
  function start() { if (loopt) return; loopt = true; laatste = performance.now(); requestAnimationFrame(lus); }
  doek.addEventListener("pointerdown", function () { stuw = true; });
  doek.addEventListener("pointerup", function () { stuw = false; });
  doek.addEventListener("pointerleave", function () { stuw = false; });
  links.addEventListener("pointerdown", function () { stuur = -1; });
  rechts.addEventListener("pointerdown", function () { stuur = 1; });
  links.addEventListener("pointerup", function () { stuur = 0; });
  rechts.addEventListener("pointerup", function () { stuur = 0; });
  document.addEventListener("keydown", function (e) { if (e.key === " ") stuw = true; if (e.key === "ArrowLeft") stuur = -1; if (e.key === "ArrowRight") stuur = 1; });
  document.addEventListener("keyup", function (e) { if (e.key === " ") stuw = false; if (e.key === "ArrowLeft" || e.key === "ArrowRight") stuur = 0; });
  window.spelOpnieuw = function () { reset(); start(); };
  reset(); start();
})();
