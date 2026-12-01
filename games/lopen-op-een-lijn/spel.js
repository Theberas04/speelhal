// Lopen op een lijn: blijf in evenwicht op het koord
// Lopen op een lijn -- Blijf op het koord.
// Soort: arcade. De score telt als: tijd.
// Besturing: pijltjes.
// Lopen op een lijn hoort bij de Speelhal en werkt alleen binnen #vlak.
// Opgebouwd volgens het spelcontract van de Speelhal.
// Alles staat in één IIFE met "use strict".
// Het speelveld is #vlak; daar komt de hele weergave in.
// De tussenstand loopt via Speelhal.bezig(score) naar de HUD.
// Het eindoordeel loopt via Speelhal.klaar({ ... }).
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 600; doek.height = 380;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  var zij, drift, voortgang, startTijd, levend, raf, LIMIET = 1;
  function nieuw() {
    zij = 0; drift = 0; voortgang = 0; startTijd = performance.now(); levend = true; Speelhal.bezig(0);
    klad.textContent = "Houd het evenwicht met links en rechts en loop naar de overkant.";
    if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(lus);
  }
  function stap() {
    drift = drift * 0.93 + (Math.random() - 0.5) * 0.02;
    zij += drift;
    if (Math.abs(zij) > LIMIET) return val();
    voortgang += 1.1;
    if (voortgang > 100) return einde(true);
  }
  function val() {
    levend = false;
    var ms = Math.round(performance.now() - startTijd);
    Speelhal.klaar({ score: Math.floor(ms / 1000), tijdMs: ms, gewonnen: false, detail: "gevallen na " + (ms / 1000).toFixed(1) + " s" });
  }
  function einde(gewonnen) {
    levend = false;
    var ms = Math.round(performance.now() - startTijd);
    Speelhal.klaar({ score: Math.floor(ms / 1000), tijdMs: ms, gewonnen: gewonnen, detail: "overkant in " + (ms / 1000).toFixed(1) + " s" });
  }
  function lus() { if (!levend) return; stap(); teken(); raf = requestAnimationFrame(lus); }
  function teken() {
    stift.fillStyle = "#eaf3ff"; stift.fillRect(0, 0, 600, 380);
    var mid = 190;
    stift.strokeStyle = "#8a9bb5"; stift.lineWidth = 4; stift.beginPath(); stift.moveTo(40, mid); stift.lineTo(560, mid); stift.stroke();
    stift.strokeStyle = "#0f9d58"; stift.lineWidth = 6; stift.beginPath(); stift.moveTo(40 + voortgang * 5, mid); stift.lineTo(40 + voortgang * 5 + 4, mid); stift.stroke();
    var px = 40 + voortgang * 5, py = mid - zij * 60;
    stift.fillStyle = "#e03b3b"; stift.beginPath(); stift.arc(px, py, 16, 0, 6.284); stift.fill();
    stift.strokeStyle = "#e03b3b"; stift.lineWidth = 3; stift.beginPath(); stift.moveTo(px, py); stift.lineTo(40 + voortgang * 5, mid); stift.stroke();
    stift.fillStyle = "#1b1f2a"; stift.font = "700 16px system-ui"; stift.fillText("Voortgang " + Math.floor(voortgang) + "%", 14, 26);
  }
  document.addEventListener("keydown", function (e) {
    if (!levend) return;
    if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") zij -= 0.14;
    if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") zij += 0.14;
  });
  window.spelOpnieuw = nieuw; nieuw();
})();
