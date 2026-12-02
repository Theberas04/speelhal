// Penalty's nemen: schiet de bal langs de keeper.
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

  var bal, keeper, score, schoten, doel = 10, gericht, vliegt, klaarSchot;
  function nieuw() {
    bal = { x: doek.width / 2, y: 410, tx: doek.width / 2, ty: 140 };
    keeper = { x: doek.width / 2, richting: 1 };
    score = 0; schoten = 0; gericht = null; vliegt = false; klaarSchot = false; klaar = false; lopend = false;
    klad.textContent = "Tik in het doel om te richten en te schieten.";
    Speelhal.bezig(0); teken(); start();
  }
  function stap(dt) {
    if (klaar) return;
    keeper.x += keeper.richting * 90 * dt / 1000;
    if (keeper.x < 120) keeper.richting = 1;
    if (keeper.x > doek.width - 120) keeper.richting = -1;
    if (vliegt) {
      bal.y += (bal.ty - bal.y) * Math.min(1, dt / 260);
      bal.x += (bal.tx - bal.x) * Math.min(1, dt / 260);
      if (Math.abs(bal.y - bal.ty) < 6) {
        vliegt = false; schoten++;
        if (Math.abs(bal.x - keeper.x) < 34) { /* gered */ }
        else score++;
        Speelhal.bezig(score);
        if (schoten >= doel) { einde(); return; }
        bal.x = doek.width / 2; bal.y = 410;
      }
    }
  }
  function einde() { if (klaar) return; klaar = true; stop(); teken(); Speelhal.klaar({ score: score, gewonnen: score >= 5, detail: score + " van " + doel + " penalty's raak" }); }
  function teken() {
    ctx.fillStyle = "#6fbf5a"; ctx.fillRect(0, 0, doek.width, doek.height);
    ctx.fillStyle = "#57a844"; for (var i = 0; i < 6; i++) ctx.fillRect(0, 120 + i * 50, doek.width, 4);
    ctx.fillStyle = "#e6e8f0"; ctx.fillRect(70, 60, doek.width - 140, 8);
    ctx.fillRect(70, 60, 8, 80); ctx.fillRect(doek.width - 78, 60, 8, 80);
    ctx.strokeStyle = "rgba(255,255,255,.6)"; ctx.lineWidth = 1;
    for (var x = 78; x < doek.width - 78; x += 12) { ctx.beginPath(); ctx.moveTo(x, 60); ctx.lineTo(x + 8, 140); ctx.stroke(); }
    ctx.fillStyle = "#f2c31b";
    ctx.fillRect(keeper.x - 16, 100, 32, 6);
    ctx.fillRect(keeper.x - 12, 106, 24, 30);
    ctx.beginPath(); ctx.arc(keeper.x, 96, 9, 0, Math.PI * 2); ctx.fillStyle = "#f0dcc0"; ctx.fill();
    schijf(bal.x, bal.y, 11, "#fff");
    ctx.strokeStyle = "#333"; ctx.beginPath(); ctx.arc(bal.x, bal.y, 11, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = "#12351b"; ctx.font = "bold 16px sans-serif"; ctx.textAlign = "left";
    ctx.fillText("Doelpunten: " + score + "   Schot " + Math.min(doel, schoten + 1) + "/" + doel, 10, 24);
  }
  doek.addEventListener("pointerdown", function (e) {
    e.preventDefault();
    if (vliegt || klaar) return;
    var p = punt(e);
    if (p.y > 150) return;
    bal.tx = Math.max(90, Math.min(doek.width - 90, p.x));
    bal.ty = 130;
    vliegt = true;
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
