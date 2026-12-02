// Grijpmachine: laat de grijper zakken en pak de knuffels.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 400, H = 480;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "De grijper schuift heen en weer. Tik of druk op de spatie om te laten zakken.";
  vlak.appendChild(klad);

  var grijper, knuffels, score, munten, fase, zak, klaar, raf = 0, laatste = 0, richting, meegenomen;

  function nieuw() {
    grijper = { x: 120, y: 40 };
    knuffels = [];
    for (var i = 0; i < 8; i++) knuffels.push({ x: 50 + Math.random() * (B - 100), y: H - 70 - Math.random() * 60, kleur: ["#e23b3b", "#2f6ed4", "#4caf50", "#f4a51c"][i % 4], gepakt: false });
    score = 0; munten = 5; fase = "beweeg"; zak = 0; klaar = false; laatste = 0; richting = 1; meegenomen = null;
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
    if (fase === "beweeg") {
      grijper.x += richting * 2.2 * dt;
      if (grijper.x < 40) { grijper.x = 40; richting = 1; }
      if (grijper.x > B - 40) { grijper.x = B - 40; richting = -1; }
    } else if (fase === "zak") {
      grijper.y += 3 * dt;
      if (grijper.y >= H - 110) {
        grijper.y = H - 110;
        var raak = knuffels.filter(function (k) { return !k.gepakt && Math.abs(k.x - grijper.x) < 30; })[0];
        if (raak) { meegenomen = raak; }
        fase = "omhoog";
      }
    } else if (fase === "omhoog") {
      grijper.y -= 3 * dt;
      if (meegenomen) { meegenomen.x = grijper.x; meegenomen.y = grijper.y + 46; }
      if (grijper.y <= 40) {
        grijper.y = 40;
        if (meegenomen) { meegenomen.gepakt = true; grijper.x = grijper.x; knuffels.splice(knuffels.indexOf(meegenomen), 1); score += 20; Speelhal.bezig(score); meegenomen = null; }
        fase = "beweeg"; munten--;
        if (munten <= 0) { klaar = true; cancelAnimationFrame(raf); return Speelhal.klaar({ score: score, gewonnen: score >= 40, detail: score / 20 + " knuffels gepakt" }); }
      }
    }
  }

  function laat() { if (fase === "beweeg" && !klaar) { fase = "zak"; } }

  function teken() {
    stift.fillStyle = "#dfe8f5"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#b8d0ea"; stift.fillRect(10, 10, B - 20, H - 20);
    knuffels.forEach(function (k) {
      stift.fillStyle = k.kleur; stift.beginPath(); stift.arc(k.x, k.y, 20, 0, Math.PI * 2); stift.fill();
      stift.fillStyle = "#fff"; stift.beginPath(); stift.arc(k.x - 7, k.y - 5, 5, 0, Math.PI * 2); stift.fill();
      stift.beginPath(); stift.arc(k.x + 7, k.y - 5, 5, 0, Math.PI * 2); stift.fill();
      stift.fillStyle = "#111"; stift.beginPath(); stift.arc(k.x - 7, k.y - 5, 2, 0, Math.PI * 2); stift.fill();
      stift.beginPath(); stift.arc(k.x + 7, k.y - 5, 2, 0, Math.PI * 2); stift.fill();
    });
    stift.strokeStyle = "#8894a8"; stift.lineWidth = 3; stift.beginPath(); stift.moveTo(grijper.x, 20); stift.lineTo(grijper.x, grijper.y); stift.stroke();
    stift.strokeStyle = "#5a6070"; stift.lineWidth = 6;
    stift.beginPath(); stift.moveTo(grijper.x - 12, grijper.y); stift.lineTo(grijper.x - 4, grijper.y + 26); stift.stroke();
    stift.beginPath(); stift.moveTo(grijper.x + 12, grijper.y); stift.lineTo(grijper.x + 4, grijper.y + 26); stift.stroke();
    stift.fillStyle = "#1b1f2a"; stift.font = "bold 16px system-ui, sans-serif";
    stift.fillText("Score " + score + "   Munten " + munten, 14, H - 14);
  }

  doek.addEventListener("pointerdown", laat);
  document.addEventListener("keydown", function (e) { if (e.key === " ") laat(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
