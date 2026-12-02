// Eendenjacht: mik en schiet de eenden uit de lucht.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 520, H = 400;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Beweeg om te mikken en klik of tik om te schieten. Je hebt drie schoten mis.";
  vlak.appendChild(klad);

  var eenden, score, mis, richt, klaar, raf = 0, laatste = 0, wacht, doel;

  function nieuw() {
    eenden = []; score = 0; mis = 0; klaar = false; laatste = 0; wacht = 0;
    doel = { x: B / 2, y: H / 2 }; richt = 0;
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
  }
  function spaw() {
    var dir = Math.random() < 0.5 ? 1 : -1;
    eenden.push({ x: dir > 0 ? -30 : B + 30, y: 60 + Math.random() * 200, v: dir * (1.4 + Math.random()), slag: Math.random() * 6 });
  }

  function loop(ts) {
    if (klaar) return;
    if (!laatste) laatste = ts;
    var dt = Math.min(40, ts - laatste) / 16.67; laatste = ts;
    stap(dt);
    if (klaar) return;
    teken();
    raf = requestAnimationFrame(loop);
  }

  function stap(dt) {
    wacht -= dt;
    if (wacht <= 0) { spaw(); wacht = 60 + Math.random() * 50; }
    richt += dt;
    eenden.forEach(function (e) { e.x += e.v * dt; e.slag += 0.2 * dt; });
    for (var i = eenden.length - 1; i >= 0; i--) { var e = eenden[i]; if (e.x < -50 || e.x > B + 50) { mis++; eenden.splice(i, 1); if (mis >= 3) eindig(); } }
  }
  function eindig() { klaar = true; cancelAnimationFrame(raf); Speelhal.klaar({ score: score, gewonnen: false, detail: score / 10 + " eenden geraakt" }); }

  function schiet(px, py) {
    if (klaar) return;
    var geraakt = false;
    for (var i = eenden.length - 1; i >= 0; i--) {
      if (Math.hypot(eenden[i].x - px, eenden[i].y - py) < 26) { geraakt = true; score += 10; Speelhal.bezig(score); eenden.splice(i, 1); break; }
    }
    if (!geraakt) { mis++; Speelhal.bezig(score); if (mis >= 3) eindig(); }
  }

  function teken() {
    stift.fillStyle = "#9fd0e8"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#bfe3a0"; stift.fillRect(0, H - 70, B, 70);
    stift.fillStyle = "#6fae6f"; stift.fillRect(0, H - 70, B, 10);
    eenden.forEach(function (e) {
      stift.fillStyle = "#5a3d22"; stift.beginPath(); stift.ellipse(e.x, e.y, 20, 13, 0, 0, Math.PI * 2); stift.fill();
      stift.fillStyle = "#7a5a34"; stift.beginPath(); stift.arc(e.x + (e.v > 0 ? 16 : -16), e.y - 6, 8, 0, Math.PI * 2); stift.fill();
      stift.fillStyle = "#f4a51c"; stift.beginPath(); stift.moveTo(e.x + (e.v > 0 ? 24 : -24), e.y - 6); stift.lineTo(e.x + (e.v > 0 ? 34 : -34), e.y - 3); stift.lineTo(e.x + (e.v > 0 ? 24 : -24), e.y); stift.closePath(); stift.fill();
      stift.strokeStyle = "#3a2a1a"; stift.lineWidth = 3; stift.beginPath();
      stift.moveTo(e.x, e.y); stift.lineTo(e.x, e.y - 16 - Math.sin(e.slag) * 5); stift.stroke();
    });
    stift.strokeStyle = "#e23b3b"; stift.lineWidth = 2;
    stift.beginPath(); stift.arc(doel.x, doel.y, 16, 0, Math.PI * 2); stift.moveTo(doel.x - 24, doel.y); stift.lineTo(doel.x - 6, doel.y);
    stift.moveTo(doel.x + 6, doel.y); stift.lineTo(doel.x + 24, doel.y); stift.moveTo(doel.x, doel.y - 24); stift.lineTo(doel.x, doel.y - 6);
    stift.moveTo(doel.x, doel.y + 6); stift.lineTo(doel.x, doel.y + 24); stift.stroke();
    stift.fillStyle = "#fff"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText("Score " + score + "   Missers " + mis + "/3", 14, 30);
  }

  function punt(e) { var r = doek.getBoundingClientRect(); return { x: (e.clientX - r.left) * B / r.width, y: (e.clientY - r.top) * H / r.height }; }
  doek.addEventListener("pointermove", function (e) { doel = punt(e); });
  doek.addEventListener("pointerdown", function (e) { doel = punt(e); schiet(doel.x, doel.y); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
