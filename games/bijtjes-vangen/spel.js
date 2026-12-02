// Bijtjes vangen: schuif met het potje en vang de honingdruppels.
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

  var potX, vulling, levens, druppels, valSnelheid, spawn, score;
  function nieuw() {
    potX = doek.width / 2; vulling = 0; levens = 3; druppels = []; valSnelheid = 90; spawn = 0;
    score = 0; klaar = false; lopend = false;
    klad.textContent = "Schuif het potje onder de druppels. Vang 20 druppels.";
    Speelhal.bezig(0); teken(); start();
  }
  function stap(dt) {
    if (klaar) return;
    spawn -= dt;
    if (spawn <= 0) {
      spawn = 900 - Math.min(400, score * 20);
      var bij = Math.random() < 0.18;
      druppels.push({ x: 30 + Math.random() * (doek.width - 60), y: -10, type: bij ? "bij" : "honing" });
    }
    for (var i = druppels.length - 1; i >= 0; i--) {
      var d = druppels[i];
      d.y += valSnelheid * dt / 1000;
      if (d.y > 392 && d.y < 430 && Math.abs(d.x - potX) < 42) {
        if (d.type === "honing") { vulling += 5; score++; Speelhal.bezig(score); }
        else { levens--; }
        druppels.splice(i, 1);
        if (vulling >= 100) { win(); return; }
        if (levens <= 0) { einde(false); return; }
      } else if (d.y > doek.height + 12) {
        if (d.type === "honing") levens--;
        druppels.splice(i, 1);
        if (levens <= 0) { einde(false); return; }
      }
    }
  }
  function win() { if (klaar) return; klaar = true; stop(); teken(); Speelhal.klaar({ score: score, gewonnen: true, detail: "potje vol honing" }); }
  function einde(g) { if (klaar) return; klaar = true; stop(); teken(); Speelhal.klaar({ score: score, gewonnen: g, detail: score + " druppels gevangen" }); }
  function teken() {
    ctx.fillStyle = "#fef7d6"; ctx.fillRect(0, 0, doek.width, doek.height);
    ctx.fillStyle = "#f2e08a"; ctx.fillRect(0, 400, doek.width, doek.height - 400);
    for (var i = 0; i < druppels.length; i++) {
      var d = druppels[i];
      if (d.type === "honing") {
        ctx.beginPath(); ctx.arc(d.x, d.y, 9, 0, Math.PI * 2); ctx.fillStyle = "#f2a71b"; ctx.fill();
        ctx.beginPath(); ctx.arc(d.x - 3, d.y - 3, 3, 0, Math.PI * 2); ctx.fillStyle = "#ffd97a"; ctx.fill();
      } else {
        ctx.beginPath(); ctx.ellipse(d.x, d.y, 11, 8, 0, 0, Math.PI * 2); ctx.fillStyle = "#2b2b2b"; ctx.fill();
        ctx.fillStyle = "#f2c31b"; ctx.fillRect(d.x - 7, d.y - 8, 5, 16); ctx.fillRect(d.x + 1, d.y - 8, 5, 16);
        ctx.beginPath(); ctx.ellipse(d.x, d.y - 6, 14, 5, 0, 0, Math.PI * 2); ctx.strokeStyle = "#cfd6e2"; ctx.stroke();
      }
    }
    var px = potX - 40;
    ctx.fillStyle = "#8a5a2b"; ctx.fillRect(px, 392, 80, 44);
    var h = vulling / 100 * 34;
    ctx.fillStyle = "#f2a71b"; ctx.fillRect(px + 3, 392 + (34 - h), 74, h);
    ctx.fillStyle = "#0d3b52"; ctx.font = "bold 16px sans-serif"; ctx.textAlign = "left";
    ctx.fillText("Honing: " + vulling + "%  Levens: " + levens, 10, 24);
  }
  doek.addEventListener("pointermove", function (e) { if (!klaar) { e.preventDefault(); potX = Math.max(42, Math.min(doek.width - 42, punt(e).x)); } });
  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); potX = Math.max(42, Math.min(doek.width - 42, punt(e).x)); });
  document.addEventListener("keydown", function (e) {
    if (klaar) return;
    if (e.key === "ArrowLeft") potX = Math.max(42, potX - 24);
    if (e.key === "ArrowRight") potX = Math.min(doek.width - 42, potX + 24);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
