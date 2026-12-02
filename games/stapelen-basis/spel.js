// Stapelen: stapel de blokken recht
// Stapelen -- Leg het blok zo recht mogelijk op het vorige.
// Soort: arcade. De score telt als: punten.
// Besturing: muis, toetsenbord.
// Stapelen hoort bij de Speelhal en werkt alleen binnen #vlak.
// Opgebouwd volgens het spelcontract van de Speelhal.
// Alles staat in één IIFE met "use strict".
// Het speelveld is #vlak; daar komt de hele weergave in.
// De tussenstand loopt via Speelhal.bezig(score) naar de HUD.
// Het eindoordeel loopt via Speelhal.klaar({ ... }).
// De knop Opnieuw hangt aan window.spelOpnieuw.
// Bij Opnieuw wordt het spel netjes teruggezet naar de beginstand.
// Er wordt niets bewaard: geen localStorage of sessionStorage.
// Er wordt geen netwerk gebruikt: alles werkt offline.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var doek = document.createElement("canvas");
  doek.width = 600; doek.height = 380;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  var blokken, huidig, richting, speed, score, levend, raf;
  function nieuwBlok() { huidig = { x: 120, w: 200 }; richting = 1; speed = 3.2 + blokken.length * 0.25; }
  function nieuw() {
    blokken = [{ x: 200, w: 200, y: 0 }]; score = 0; levend = true; Speelhal.bezig(0);
    nieuwBlok(); klad.textContent = "Klik of druk op spatie om te stapelen.";
    if (raf) cancelAnimationFrame(raf); raf = requestAnimationFrame(lus);
  }
  function los() {
    if (!levend) return;
    var vorige = blokken[blokken.length - 1];
    var links = Math.max(huidig.x, vorige.x), rechts = Math.min(huidig.x + huidig.w, vorige.x + vorige.w);
    var overlap = rechts - links;
    if (overlap <= 0) return einde();
    var y = vorige.y - 22;
    blokken.push({ x: links, w: overlap, y: y });
    score += Math.round(overlap / 10); Speelhal.bezig(score);
    if (y < 40) return einde();
    nieuwBlok();
  }
  function einde() { levend = false; Speelhal.klaar({ score: score, gewonnen: blokken.length > 5, detail: blokken.length + " blokken" }); }
  function stap() {
    huidig.x += richting * speed;
    var max = 600 - huidig.w;
    if (huidig.x < 0) { huidig.x = 0; richting = 1; }
    if (huidig.x > max) { huidig.x = max; richting = -1; }
  }
  function lus() { if (!levend) return; stap(); teken(); raf = requestAnimationFrame(lus); }
  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, 600, 380);
    blokken.forEach(function (b, i) { stift.fillStyle = i % 2 ? "#2563eb" : "#7c3aed"; stift.fillRect(b.x, 340 + b.y, b.w, 22); });
    stift.fillStyle = "#0f9d58"; stift.fillRect(huidig.x, 340 - 22, huidig.w, 22);
    stift.fillStyle = "#1b1f2a"; stift.font = "700 16px system-ui"; stift.fillText("Score " + score, 14, 26);
  }
  doek.addEventListener("click", los);
  document.addEventListener("keydown", function (e) { if (e.key === " ") los(); });
  window.spelOpnieuw = nieuw; nieuw();
})();
