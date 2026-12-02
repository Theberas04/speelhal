// Stoplicht: beweeg alleen als het licht groen is.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 360, H = 520;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Houd ingedrukt om vooruit te lopen, maar stop zodra het rood wordt.";
  vlak.appendChild(klad);

  var y, groen, timer, klaar, raf = 0, laatste = 0, ingedrukt, waarschuwing;

  function nieuw() {
    y = H - 70; groen = true; timer = 70; klaar = false; laatste = 0; ingedrukt = false; waarschuwing = 0;
    Speelhal.bezig(0); teken();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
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
    timer -= dt;
    if (timer <= 0) { groen = !groen; timer = groen ? 70 + Math.random() * 60 : 45 + Math.random() * 50; waarschuwing = groen ? 0 : 12; }
    if (ingedrukt) {
      if (groen) y -= 2.4 * dt;
      else { klaar = true; cancelAnimationFrame(raf); return Speelhal.klaar({ score: 0, gewonnen: false, detail: "betrapt bij rood licht" }); }
    }
    if (waarschuwing > 0) waarschuwing -= dt;
    if (y <= 60) { klaar = true; cancelAnimationFrame(raf); return Speelhal.klaar({ score: 100, gewonnen: true, detail: "de eindstreep gehaald" }); }
    Speelhal.bezig(Math.max(0, Math.round((H - 70 - y) / (H - 130) * 100)));
  }

  function teken() {
    stift.fillStyle = "#1c2433"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#2c3a52"; stift.fillRect(0, 0, B, 50);
    stift.fillStyle = "#fff"; stift.fillRect(0, 54, B, 6);
    stift.fillStyle = groen ? "#22c55e" : "#c0392b";
    stift.beginPath(); stift.arc(B / 2, 26, 14, 0, Math.PI * 2); stift.fill();
    if (!groen && waarschuwing > 0) { stift.strokeStyle = "#fff"; stift.lineWidth = 3; stift.beginPath(); stift.arc(B / 2, 26, 20, 0, Math.PI * 2); stift.stroke(); }
    stift.fillStyle = "#f1c27d"; stift.beginPath(); stift.arc(B / 2, y, 15, 0, Math.PI * 2); stift.fill();
    stift.fillStyle = "#2f6ed4"; stift.fillRect(B / 2 - 11, y + 12, 22, 34);
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 18px system-ui, sans-serif";
    stift.fillText(groen ? "GROEN - loop!" : "ROOD - sta stil!", B / 2 - 68, 80);
  }

  function aan() { if (!klaar) ingedrukt = true; }
  function uit() { ingedrukt = false; }
  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); aan(); });
  doek.addEventListener("pointerup", function () { uit(); });
  doek.addEventListener("pointercancel", function () { uit(); });
  document.addEventListener("keydown", function (e) { if (e.key === " ") aan(); });
  document.addEventListener("keyup", function (e) { if (e.key === " ") uit(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
