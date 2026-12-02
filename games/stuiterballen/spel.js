// Stuiterballen: kaats de bal en breek alle blokken.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 320; doek.height = 440;
  doek.style.touchAction = "none";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(doek);
  vlak.appendChild(klad);
  var ctx = doek.getContext("2d");
  var lopend = false, laatste = 0, klaar = false;
  function start() { if (lopend) return; lopend = true; laatste = 0; requestAnimationFrame(lus); }
  function lus(t) {
    if (!lopend) return;
    if (!laatste) laatste = t;
    var dt = Math.min(48, t - laatste); laatste = t;
    stap(dt);
    teken();
    if (lopend) requestAnimationFrame(lus);
  }
  function stop() { lopend = false; }
  function punt(e) {
    var r = doek.getBoundingClientRect();
    return { x: (e.clientX - r.left) * doek.width / r.width, y: (e.clientY - r.top) * doek.height / r.height };
  }
  function schijf(x, y, r, kleur) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = kleur; ctx.fill(); }

  var peddel, bal, blokken, score, levens, klaarBal;
  var B = 8, R = 4;
  function nieuw() {
    peddel = { x: doek.width / 2 - 42, w: 84, h: 12, y: 410 };
    bal = { x: doek.width / 2, y: 300, vx: 120, vy: -150, r: 8 };
    blokken = [];
    for (var r = 0; r < R; r++) for (var c = 0; c < B; c++) blokken.push({ x: 14 + c * 37, y: 50 + r * 26, w: 33, h: 20, heel: true });
    score = 0; levens = 3; klaar = false; lopend = false;
    klad.textContent = "Schuif de balk en kaats de bal. Breek alle blokken.";
    Speelhal.bezig(0); teken(); start();
  }
  function stap(dt) {
    if (klaar) return;
    var d = dt / 1000;
    bal.x += bal.vx * d; bal.y += bal.vy * d;
    if (bal.x < bal.r || bal.x > doek.width - bal.r) { bal.vx = -bal.vx; bal.x = Math.max(bal.r, Math.min(doek.width - bal.r, bal.x)); }
    if (bal.y < bal.r) { bal.vy = -bal.vy; bal.y = bal.r; }
    if (bal.y > peddel.y - bal.r && bal.y < peddel.y + peddel.h && bal.x > peddel.x && bal.x < peddel.x + peddel.w && bal.vy > 0) {
      bal.vy = -Math.abs(bal.vy); bal.y = peddel.y - bal.r;
      bal.vx += (bal.x - (peddel.x + peddel.w / 2)) * 2.2;
      bal.vx = Math.max(-260, Math.min(260, bal.vx));
    }
    for (var i = 0; i < blokken.length; i++) {
      var b = blokken[i];
      if (!b.heel) continue;
      if (bal.x > b.x - bal.r && bal.x < b.x + b.w + bal.r && bal.y > b.y - bal.r && bal.y < b.y + b.h + bal.r) {
        b.heel = false; score += 10; bal.vy = -bal.vy; Speelhal.bezig(score);
      }
    }
    if (bal.y > doek.height + 10) {
      levens--; bal = { x: peddel.x + peddel.w / 2, y: 300, vx: 120, vy: -150, r: 8 };
      if (levens <= 0) { einde(false); return; }
    }
    if (!blokken.some(function (b) { return b.heel; })) { einde(true); return; }
  }
  function einde(gewonnen) { if (klaar) return; klaar = true; stop(); teken(); Speelhal.klaar({ score: score, gewonnen: gewonnen, detail: gewonnen ? "alle blokken kapot" : score + " punten" }); }
  function teken() {
    ctx.fillStyle = "#0f1830"; ctx.fillRect(0, 0, doek.width, doek.height);
    for (var i = 0; i < blokken.length; i++) {
      var b = blokken[i];
      if (!b.heel) continue;
      ctx.fillStyle = ["#4f7cf2", "#7c3aed", "#0f9d58", "#f2a71b"][(Math.floor((b.y - 50) / 26)) % 4];
      ctx.fillRect(b.x, b.y, b.w, b.h);
    }
    ctx.fillStyle = "#e6e8f0"; ctx.fillRect(peddel.x, peddel.y, peddel.w, peddel.h);
    schijf(bal.x, bal.y, bal.r, "#fff");
    ctx.fillStyle = "#9fd0ff"; ctx.font = "bold 16px sans-serif"; ctx.textAlign = "left";
    ctx.fillText("Punten: " + score + "   Ballen: " + levens, 10, 26);
  }
  doek.addEventListener("pointermove", function (e) { if (!klaar) { e.preventDefault(); peddel.x = Math.max(0, Math.min(doek.width - peddel.w, punt(e).x - peddel.w / 2)); } });
  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); peddel.x = Math.max(0, Math.min(doek.width - peddel.w, punt(e).x - peddel.w / 2)); });
  document.addEventListener("keydown", function (e) {
    if (klaar) return;
    if (e.key === "ArrowLeft") peddel.x = Math.max(0, peddel.x - 26);
    if (e.key === "ArrowRight") peddel.x = Math.min(doek.width - peddel.w, peddel.x + 26);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
