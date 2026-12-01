// Zeilen: vaar naar boven
// Zeilen -- Vaar het parcours uit.
// Soort: arcade. De score telt als: tijd.
// Besturing: pijltjes.
// Zeilen hoort bij de Speelhal en werkt alleen binnen #vlak.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 600; doek.height = 380;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  var boot, muren, startTijd, afstand, km, levend, raf;
  function nieuw() {
    boot = { x: 300 }; muren = []; startTijd = performance.now(); afstand = 0; km = 0; levend = true; Speelhal.bezig(0);
    klad.textContent = "Stuur met links en rechts door de openingen naar boven.";
    for (var i = 0; i < 6; i++) nieuweMuur(i * 160);
    if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(lus);
  }
  function nieuweMuur(y) { muren.push({ y: y, gat: 80 + Math.random() * 260, breed: 120 }); }
  function stap() {
    afstand += 1.6;
    muren.forEach(function (m) { m.y += 1.6; });
    var vorige = muren[muren.length - 1];
    if (vorige.y > 420) nieuweMuur(vorige.y - 160);
    muren = muren.filter(function (m) { return m.y < 460; });
    var raak = muren.some(function (m) {
      return boot.x - 16 < 0 ? false : (m.y > 300 && m.y - 14 < 320 && (boot.x - 16 < m.gat || boot.x + 16 > m.gat + m.breed));
    });
    if (raak) boot.x += (boot.x < muren[0].gat ? -3 : 3);
    if (afstand > 3600) return einde();
  }
  function einde() {
    levend = false;
    var ms = Math.round(performance.now() - startTijd);
    Speelhal.klaar({ score: Math.floor(ms / 1000), tijdMs: ms, gewonnen: true, detail: "aanleg in " + (ms / 1000).toFixed(1) + " s" });
  }
  function lus() { if (!levend) return; stap(); teken(); raf = requestAnimationFrame(lus); }
  function teken() {
    stift.fillStyle = "#dff0ff"; stift.fillRect(0, 0, 600, 380);
    stift.fillStyle = "#4f9fd6"; stift.fillRect(0, 320, 600, 60);
    muren.forEach(function (m) {
      if (m.y < 0 || m.y > 400) return;
      stift.fillStyle = "#a9825a";
      stift.fillRect(0, m.y - 14, m.gat, 14);
      stift.fillRect(m.gat + m.breed, m.y - 14, 600 - (m.gat + m.breed), 14);
    });
    stift.fillStyle = "#1b1f2a";
    stift.beginPath(); stift.moveTo(boot.x, 300); stift.lineTo(boot.x - 16, 330); stift.lineTo(boot.x + 16, 330); stift.closePath(); stift.fill();
    stift.fillStyle = "#1b1f2a"; stift.font = "700 16px system-ui"; stift.fillText("Afstand " + Math.floor(afstand / 36) + " m", 14, 26);
  }
  document.addEventListener("keydown", function (e) {
    if (!levend) return;
    if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") boot.x = Math.max(18, boot.x - 16);
    if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") boot.x = Math.min(582, boot.x + 16);
  });
  window.spelOpnieuw = nieuw; nieuw();
})();
