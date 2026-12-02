// Trampoline met salto's: Draai rondjes in de lucht.
// Stop de bewegende balk in het groene gebied: spatie of tik.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 480, H = 220;
  var doek = document.createElement("canvas");
  doek.width = B; doek.height = H;
  doek.style.touchAction = "none";
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");

  var KLEUR = "#c084fc";
  var RONDES = 6;
  var BREEDTE = 40;       // tolerantie van het doelgebied
  var SNELHEID = 9.0;     // hoe snel de balk op en neer gaat
  var TIKTEKST = "Spring op het juiste moment voor een mooie salto";

  var positie, richting, ronde, score, zetten, klaar, raf = 0, laatste = 0, startTijd = 0, wacht = 0;
  var toetsen = {};

  function nieuw() {
    positie = 0; richting = 1; ronde = 0; score = 0; zetten = 0; klaar = false;
    laatste = 0; wacht = 0; startTijd = performance.now();
    Speelhal.bezig(0);
    teken();
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);
  }

  function loop(ts) {
    if (klaar) return;
    if (!laatste) laatste = ts;
    var dt = Math.min(40, ts - laatste) / 16.67;
    laatste = ts;
    if (wacht > 0) { wacht -= dt; }
    else {
      positie += richting * SNELHEID * dt;
      if (positie > B) { positie = B; richting = -1; }
      if (positie < 0) { positie = 0; richting = 1; }
    }
    teken();
    raf = requestAnimationFrame(loop);
  }

  function stop() {
    if (klaar || wacht > 0) return;
    zetten++;
    var midden = B / 2;
    var afstand = Math.abs(positie - midden);
    if (afstand <= BREEDTE / 2) score += Math.max(10, 100 - Math.round(afstand));
    else score += Math.max(0, 30 - Math.round(afstand / 5));
    ronde++;
    Speelhal.bezig(score);
    if (ronde >= RONDES) { einde(true); return; }
    wacht = 40;
  }

  function einde(gewonnen) {
    klaar = true;
    cancelAnimationFrame(raf);
    Speelhal.klaar({ score: score, tijdMs: Math.round(performance.now() - startTijd), zetten: zetten, gewonnen: gewonnen, detail: ronde + " van " + RONDES + " pogingen" });
  }

  function teken() {
    stift.fillStyle = "#0e1117"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = KLEUR;
    stift.fillRect(B / 2 - BREEDTE / 2, 44, BREEDTE, H - 84);
    stift.fillStyle = "#fff";
    stift.fillRect(positie - 3, 44, 6, H - 84);
    stift.fillStyle = "#94a3b8";
    stift.font = "14px system-ui, sans-serif";
    stift.fillText(TIKTEKST, 12, 24);
    stift.fillText("Poging " + Math.min(ronde + 1, RONDES) + " van " + RONDES + "   Score " + score, 12, H - 12);
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === " " || e.key === "Enter") stop();
  });
  doek.addEventListener("pointerdown", function (e) { e.preventDefault(); stop(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
