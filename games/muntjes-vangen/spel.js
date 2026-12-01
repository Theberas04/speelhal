// Muntjes vangen: vang de muntjes
// Muntjes vangen -- Vang het goud.
// Soort: arcade. De score telt als: punten.
// Besturing: muis, pijltjes.
// Muntjes vangen hoort bij de Speelhal en werkt alleen binnen #vlak.
// Opgebouwd volgens het spelcontract van de Speelhal.
// Alles staat in één IIFE met "use strict".
// Het speelveld is #vlak; daar komt de hele weergave in.
// De tussenstand loopt via Speelhal.bezig(score) naar de HUD.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 600; doek.height = 380;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  var schaal, dingen, levens, score, spawn, levend, raf;
  function nieuw() {
    schaal = 300; dingen = []; levens = 3; score = 0; spawn = 0; levend = true; Speelhal.bezig(0);
    klad.textContent = "Vang de muntjes, laat de bommen vallen. Schuif met muis of pijltjes.";
    if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(lus);
  }
  function stap() {
    spawn++;
    if (spawn % 42 === 0) dingen.push({ x: 30 + Math.random() * 540, y: -20, munt: Math.random() > 0.3 });
    dingen.forEach(function (d) { d.y += 3.6; });
    dingen = dingen.filter(function (d) {
      if (d.y > 335 && d.y < 365 && Math.abs(d.x - schaal) < 46) {
        if (d.munt) { score += 10; Speelhal.bezig(score); } else { levens--; if (levens <= 0) einde(); }
        return false;
      }
      if (d.y > 380) {
        if (d.munt) { levens--; if (levens <= 0) einde(); }
        return false;
      }
      return true;
    });
  }
  function einde() { levend = false; Speelhal.klaar({ score: score, gewonnen: score >= 50, detail: score + " punten" }); }
  function lus() { if (!levend) return; stap(); teken(); raf = requestAnimationFrame(lus); }
  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, 600, 380);
    stift.fillStyle = "#0f9d58"; stift.fillRect(schaal - 46, 350, 92, 16);
    dingen.forEach(function (d) {
      stift.beginPath();
      stift.roundRect ? stift.roundRect(d.x - 14, d.y - 14, 28, 28, 6) : stift.rect(d.x - 14, d.y - 14, 28, 28);
      stift.fillStyle = d.munt ? "#e0a800" : "#e03b3b"; stift.fill();
    });
    stift.fillStyle = "#1b1f2a"; stift.font = "700 16px system-ui"; stift.fillText("Score " + score + "   levens " + levens, 14, 26);
  }
  doek.addEventListener("mousemove", function (e) { var r = doek.getBoundingClientRect(); schaal = Math.max(46, Math.min(554, (e.clientX - r.left) * 600 / r.width)); });
  document.addEventListener("keydown", function (e) {
    if (!levend) return;
    if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") schaal = Math.max(46, schaal - 30);
    if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") schaal = Math.min(554, schaal + 30);
  });
  window.spelOpnieuw = nieuw; nieuw();
})();
