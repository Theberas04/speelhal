// Basketbal schieten: sleep om te mikken en schiet binnen de tijd.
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

  var bal, mik, score, tijd, doel = 60, bezig, ketel, raak;
  function nieuw() {
    bal = { x: doek.width / 2, y: 400, vx: 0, vy: 0, r: 13, vliegt: false };
    mik = { van: null, tot: null };
    score = 0; tijd = 0; bezig = false; raak = false; klaar = false; lopend = false;
    ketel = { x: 240, y: 110, w: 60 };
    klad.textContent = "Sleep vanaf de bal om te mikken. Schiet binnen 60 seconden.";
    Speelhal.bezig(0); teken(); start();
  }
  function stap(dt) {
    if (klaar) return;
    tijd += dt;
    if (tijd >= doel * 1000) { einde(); return; }
    if (bal.vliegt) {
      var d = dt / 1000;
      bal.vy += 520 * d;
      bal.x += bal.vx * d; bal.y += bal.vy * d;
      if (bal.x < bal.r || bal.x > doek.width - bal.r) { bal.vx = -bal.vx * 0.7; bal.x = Math.max(bal.r, Math.min(doek.width - bal.r, bal.x)); }
      if (!raak && bal.vy > 0 && bal.y > ketel.y && bal.y - bal.vy * (dt / 1000) <= ketel.y && bal.x > ketel.x && bal.x < ketel.x + ketel.w) {
        raak = true; score += 2; Speelhal.bezig(score);
      }
      if (bal.y > 420 && bal.vy > 0) { bal = { x: doek.width / 2, y: 400, vx: 0, vy: 0, r: 13, vliegt: false }; raak = false; }
      if (bal.y < -30) { bal = { x: doek.width / 2, y: 400, vx: 0, vy: 0, r: 13, vliegt: false }; raak = false; }
    }
  }
  function einde() { if (klaar) return; klaar = true; stop(); teken(); Speelhal.klaar({ score: score, gewonnen: score >= 8, detail: score + " punten geschoten" }); }
  function teken() {
    ctx.fillStyle = "#f7ecd6"; ctx.fillRect(0, 0, doek.width, doek.height);
    ctx.fillStyle = "#d8b98a"; ctx.fillRect(0, 410, doek.width, doek.height - 410);
    ctx.fillStyle = "#e6e8f0"; ctx.fillRect(ketel.x, ketel.y, ketel.w, 8);
    ctx.strokeStyle = "#c0272d"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(ketel.x + ketel.w / 2, ketel.y + 8); ctx.lineTo(ketel.x + ketel.w / 2, ketel.y + 26); ctx.stroke();
    ctx.beginPath(); ctx.arc(ketel.x + ketel.w / 2, ketel.y + 30, 16, 0, Math.PI * 2); ctx.stroke(); ctx.lineWidth = 1;
    if (mik.van && mik.tot && !bal.vliegt) {
      ctx.strokeStyle = "#0d3b52"; ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.moveTo(bal.x, bal.y); ctx.lineTo(bal.x + (bal.x - mik.tot.x), bal.y + (bal.y - mik.tot.y)); ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.beginPath(); ctx.arc(bal.x, bal.y, bal.r, 0, Math.PI * 2); ctx.fillStyle = "#f2872b"; ctx.fill();
    ctx.strokeStyle = "#8a3b0b"; ctx.beginPath(); ctx.arc(bal.x, bal.y, bal.r, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(bal.x - bal.r, bal.y); ctx.lineTo(bal.x + bal.r, bal.y); ctx.stroke();
    ctx.fillStyle = "#0d3b52"; ctx.font = "bold 16px sans-serif"; ctx.textAlign = "left";
    ctx.fillText("Punten: " + score + "   Tijd: " + Math.max(0, doel - Math.floor(tijd / 1000)) + "s", 10, 24);
  }
  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); mik.van = punt(e); mik.tot = mik.van; });
  doek.addEventListener("pointermove", function (e) { if (mik.van) { e.preventDefault(); mik.tot = punt(e); } });
  doek.addEventListener("pointerup", function (e) {
    e.preventDefault();
    if (!mik.van || bal.vliegt) { mik.van = null; return; }
    var dx = bal.x - mik.tot.x, dy = bal.y - mik.tot.y;
    var kracht = Math.min(1.6, Math.hypot(dx, dy) / 90);
    bal.vx = dx * 2.4 * kracht; bal.vy = dy * 2.4 * kracht;
    bal.vliegt = true; mik.van = null;
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
