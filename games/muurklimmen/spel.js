// Muurklimmen: blijf op een greep staan terwijl de muur naar beneden schuift.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KOL = 5, RIJEN = 7, HOL = 40, W = 300, H = RIJEN * HOL;
  var doek = document.createElement("canvas");
  doek.width = W; doek.height = H;
  doek.style.cssText = "display:block;margin:0 auto;max-width:100%;height:auto;border-radius:12px;background:#1a2233;touch-action:none;";
  vlak.appendChild(doek);
  var ctx = doek.getContext("2d");
  var balk = document.createElement("div");
  balk.style.cssText = "display:flex;gap:14px;justify-content:center;margin-top:10px;";
  vlak.appendChild(balk);
  function maakKnop(teken) {
    var k = document.createElement("button");
    k.type = "button"; k.className = "knopje";
    k.style.cssText = "min-width:130px;min-height:56px;font-size:1.2rem;font-weight:700;";
    k.textContent = teken;
    return k;
  }
  var links = maakKnop("\u25c0 Links");
  var rechts = maakKnop("Rechts \u25b6");
  balk.appendChild(links); balk.appendChild(rechts);
  var klad = document.createElement("p"); klad.className = "klad";
  klad.textContent = "Schuif naar een greep in de rij die net boven je komt.";
  vlak.appendChild(klad);

  var rijen, kolom, score, afgelopen, interval, timer, loopt, laatste;

  function nieuweRij() {
    var r = [];
    for (var i = 0; i < KOL; i++) r.push(false);
    var aantal = 2 + Math.floor(Math.random() * 3);
    var poging = 0;
    while (aantal > 0 && poging < 40) {
      poging++;
      var k = Math.floor(Math.random() * KOL);
      if (!r[k]) { r[k] = true; aantal--; }
    }
    return r;
  }
  function beweeg(d) {
    if (afgelopen) return;
    kolom = Math.max(0, Math.min(KOL - 1, kolom + d));
    teken();
  }
  function reset() {
    rijen = []; for (var i = 0; i < RIJEN; i++) rijen.push(nieuweRij());
    kolom = 2; rijen[RIJEN - 1][kolom] = true;
    score = 0; afgelopen = false; interval = 1150; timer = 0; laatste = performance.now();
    Speelhal.bezig(0); teken();
  }
  function duw() {
    rijen.pop(); rijen.unshift(nieuweRij());
    if (!rijen[RIJEN - 1][kolom]) {
      afgelopen = true;
      Speelhal.klaar({ score: score, tijdMs: 0, zetten: score, gewonnen: false, detail: "geoefend tot hoogte " + score });
      return;
    }
    score += 1; Speelhal.bezig(score);
    interval = Math.max(430, interval - 16);
    teken();
  }
  function stap(dt) {
    if (afgelopen) return;
    timer += dt * 1000;
    if (timer >= interval) { timer = 0; duw(); }
  }
  function teken() {
    ctx.fillStyle = "#1a2233"; ctx.fillRect(0, 0, W, H);
    for (var r = 0; r < RIJEN; r++) {
      for (var c = 0; c < KOL; c++) {
        var x = c * (W / KOL) + 6, y = r * HOL + 6, b = W / KOL - 12;
        ctx.fillStyle = rijen[r][c] ? "#93c5fd" : "#28324a";
        if (rijen[r][c]) { ctx.fillRect(x, y, b, HOL - 12); }
        else { ctx.strokeStyle = "#28324a"; ctx.strokeRect(x, y, b, HOL - 12); }
      }
    }
    var cx = kolom * (W / KOL) + W / KOL / 2, cy = (RIJEN - 1) * HOL + HOL / 2;
    ctx.fillStyle = "#f59e0b";
    ctx.beginPath(); ctx.arc(cx, cy, HOL / 2 - 8, 0, 6.283); ctx.fill();
  }
  function lus() {
    if (!loopt) return;
    var nu = performance.now(), dt = Math.min(0.05, (nu - laatste) / 1000); laatste = nu;
    stap(dt);
    requestAnimationFrame(lus);
  }
  function start() { if (loopt) return; loopt = true; laatste = performance.now(); requestAnimationFrame(lus); }
  links.addEventListener("click", function () { beweeg(-1); });
  rechts.addEventListener("click", function () { beweeg(1); });
  document.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") beweeg(-1); if (e.key === "ArrowRight") beweeg(1); });
  window.spelOpnieuw = function () { reset(); start(); };
  reset(); start();
})();
