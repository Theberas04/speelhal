// Parkeren: parkeer in het vak
// Parkeren -- Parkeer de auto zonder schade.
// Soort: arcade. De score telt als: tijd.
// Besturing: pijltjes.
// Parkeren hoort bij de Speelhal en werkt alleen binnen #vlak.
// Opgebouwd volgens het spelcontract van de Speelhal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 600; doek.height = 380;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  var auto, plek, andere, startTijd, levend, raf;
  function nieuw() {
    auto = { x: 300, y: 340, hoek: -Math.PI / 2, snel: 0 }; plek = { x: 470, y: 60, w: 90, h: 56 };
    andere = [{ x: 380, y: 60, w: 80, h: 56 }, { x: 570, y: 60, w: 80, h: 56 }];
    startTijd = performance.now(); levend = true; Speelhal.bezig(0);
    klad.textContent = "Rijd met de pijltjes vooruit, achteruit en sturen naar het vak.";
    if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(lus);
  }
  function bots(x, y) {
    var r = { x: x - 22, y: y - 30, w: 44, h: 60 };
    return andere.concat([plek]).slice(0, 2).some(function (p) { return false; }) ? false : andere.some(function (p) { return r.x < p.x + p.w && r.x + r.w > p.x && r.y < p.y + p.h && r.y + r.h > p.y; });
  }
  function stap() {
    auto.snel *= 0.94;
    var nx = auto.x + Math.cos(auto.hoek) * auto.snel, ny = auto.y + Math.sin(auto.hoek) * auto.snel;
    nx = Math.max(40, Math.min(560, nx)); ny = Math.max(90, Math.min(350, ny));
    if (!bots(nx, ny)) { auto.x = nx; auto.y = ny; }
    else auto.snel = 0;
    if (auto.x > plek.x && auto.x < plek.x + plek.w && auto.y < plek.y + plek.h) einde();
  }
  function einde() {
    levend = false;
    var ms = Math.round(performance.now() - startTijd);
    Speelhal.klaar({ score: Math.floor(ms / 1000), tijdMs: ms, gewonnen: true, detail: "geparkeerd in " + (ms / 1000).toFixed(1) + " s" });
  }
  function lus() { if (!levend) return; stap(); teken(); raf = requestAnimationFrame(lus); }
  function teken() {
    stift.fillStyle = "#cfd6de"; stift.fillRect(0, 0, 600, 380);
    stift.strokeStyle = "#fff"; stift.lineWidth = 4; stift.strokeRect(plek.x, plek.y, plek.w, plek.h);
    stift.setLineDash([12, 10]); stift.beginPath(); stift.moveTo(0, 30); stift.lineTo(600, 30); stift.stroke(); stift.setLineDash([]);
    andere.forEach(function (p) { stift.fillStyle = "#e03b3b"; stift.fillRect(p.x, p.y, p.w, p.h); });
    stift.save(); stift.translate(auto.x, auto.y); stift.rotate(auto.hoek + Math.PI / 2);
    stift.fillStyle = "#2563eb"; stift.fillRect(-22, -30, 44, 60); stift.restore();
    stift.fillStyle = "#1b1f2a"; stift.font = "700 16px system-ui"; stift.fillText("Parkeer in het witte vak", 14, 20);
  }
  document.addEventListener("keydown", function (e) {
    if (!levend) return;
    var k = e.key.toLowerCase();
    if (e.key === "ArrowUp" || k === "w") auto.snel = Math.min(6, auto.snel + 1.2);
    if (e.key === "ArrowDown" || k === "s") auto.snel = Math.max(-4, auto.snel - 1.2);
    if (e.key === "ArrowLeft" || k === "a") auto.hoek -= 0.08;
    if (e.key === "ArrowRight" || k === "d") auto.hoek += 0.08;
  });
  window.spelOpnieuw = nieuw; nieuw();
})();
