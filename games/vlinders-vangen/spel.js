// Vlinders vangen: beweeg het net over de vlinders.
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

  var net, vlinders, score, tijd, spawn, doel = 30;
  function nieuw() {
    net = { x: doek.width / 2, y: doek.height / 2, r: 34 };
    vlinders = []; score = 0; tijd = 0; spawn = 0; klaar = false; lopend = false;
    klad.textContent = "Beweeg het net met je vinger over de vlinders.";
    Speelhal.bezig(0); teken(); start();
  }
  function nieuweVlinder() {
    vlinders.push({ x: 40 + Math.random() * (doek.width - 80), y: 50 + Math.random() * 330,
      a: Math.random() * Math.PI * 2, fase: Math.random() * Math.PI * 2 });
  }
  function stap(dt) {
    if (klaar) return;
    tijd += dt;
    if (tijd >= doel * 1000) { einde(); return; }
    spawn -= dt;
    if (spawn <= 0 && vlinders.length < 5) { spawn = 800; nieuweVlinder(); }
    for (var i = vlinders.length - 1; i >= 0; i--) {
      var v = vlinders[i];
      v.a += (Math.random() - 0.5) * 0.6;
      v.x += Math.cos(v.a) * 50 * dt / 1000;
      v.y += Math.sin(v.a) * 50 * dt / 1000 + Math.sin((tijd / 300) + v.fase) * 0.4;
      v.x = Math.max(20, Math.min(doek.width - 20, v.x));
      v.y = Math.max(30, Math.min(doek.height - 20, v.y));
      if (Math.hypot(v.x - net.x, v.y - net.y) < net.r) {
        vlinders.splice(i, 1); score++; Speelhal.bezig(score);
      }
    }
  }
  function einde() { if (klaar) return; klaar = true; stop(); teken(); Speelhal.klaar({ score: score, gewonnen: score >= 10, detail: score + " vlinders gevangen" }); }
  function teken() {
    ctx.fillStyle = "#eaf7e2"; ctx.fillRect(0, 0, doek.width, doek.height);
    for (var i = 0; i < 40; i++) {
      ctx.fillStyle = i % 2 ? "#d6efc6" : "#c3e7ad";
      ctx.fillRect((i * 53) % doek.width, (i * 97) % doek.height, 6, 6);
    }
    for (var k = 0; k < vlinders.length; k++) {
      var v = vlinders[k];
      ctx.fillStyle = "#c34fd0";
      ctx.beginPath(); ctx.ellipse(v.x - 7, v.y, 8, 11, 0.4, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(v.x + 7, v.y, 8, 11, -0.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#3a2340"; ctx.beginPath(); ctx.ellipse(v.x, v.y, 2.5, 9, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.beginPath(); ctx.arc(net.x, net.y, net.r, 0, Math.PI * 2);
    ctx.strokeStyle = "#0d3b52"; ctx.lineWidth = 3; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(net.x + net.r * 0.7, net.y + net.r * 0.7); ctx.lineTo(net.x + net.r * 1.7, net.y + net.r * 1.7);
    ctx.strokeStyle = "#8a5a2b"; ctx.lineWidth = 5; ctx.stroke(); ctx.lineWidth = 1;
    ctx.fillStyle = "#134a1c"; ctx.font = "bold 16px sans-serif"; ctx.textAlign = "left";
    ctx.fillText("Vlinders: " + score + "   Tijd: " + Math.max(0, doel - Math.floor(tijd / 1000)) + "s", 10, 24);
  }
  doek.addEventListener("pointermove", function (e) { e.preventDefault(); var p = punt(e); net.x = p.x; net.y = p.y; });
  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); var p = punt(e); net.x = p.x; net.y = p.y; });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
