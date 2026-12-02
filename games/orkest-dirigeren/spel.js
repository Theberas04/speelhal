// Orkest dirigeren: tik op het juiste moment.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 480, H = 180;
  var doek = document.createElement("canvas"); doek.width = B; doek.height = H;
  var stift = doek.getContext("2d");
  var startKnop = document.createElement("button"); startKnop.type = "button"; startKnop.className = "knopje klein"; startKnop.textContent = "Start";
  var tikKnop = document.createElement("button"); tikKnop.type = "button"; tikKnop.className = "knopje klein"; tikKnop.textContent = "Dirigeer";
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(doek); vlak.appendChild(startKnop); vlak.appendChild(tikKnop); vlak.appendChild(klad);
  var pos, richt, score, klaar, loopId, gestart, laatste, tikken, MAXTIKKEN = 15;

  function nieuw() {
    stop();
    pos = 0; richt = 1; score = 0; klaar = false; gestart = false; laatste = 0; tikken = 0;
    klad.textContent = "Tik op Dirigeer als de wijzer in het midden staat.";
    teken();
  }
  function stop() { if (loopId) { cancelAnimationFrame(loopId); loopId = 0; } }
  function start() {
    if (gestart || klaar) return;
    gestart = true; laatste = performance.now(); loopId = requestAnimationFrame(stap);
  }
  function stap(t) {
    if (!gestart || klaar) return;
    var dt = Math.min(60, t - laatste); laatste = t;
    pos += (richt * 0.0011) * dt;
    if (pos > 1) { pos = 1; richt = -1; }
    if (pos < 0) { pos = 0; richt = 1; }
    teken();
    loopId = requestAnimationFrame(stap);
  }
  function tik() {
    if (!gestart || klaar) return;
    var afstand = Math.abs(pos - 0.5), punten = afstand < 0.06 ? 30 : afstand < 0.13 ? 20 : afstand < 0.22 ? 10 : 0;
    score += punten; tikken += 1;
    Speelhal.bezig(score);
    klad.textContent = punten ? "Goed! +" + punten : "Mis.";
    if (tikken >= MAXTIKKEN) einde();
  }
  function einde() {
    klaar = true; stop();
    klad.textContent = "Klaar: " + score + " punten.";
    Speelhal.klaar({ score: score, zetten: tikken, gewonnen: score >= 150, detail: score + " punten" });
  }
  function teken() {
    stift.fillStyle = "#f7f8fc"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#d8f3e2"; stift.fillRect(B * 0.44, 40, B * 0.12, H - 80);
    stift.fillStyle = "#dbe7ff"; stift.fillRect(B * 0.37, 40, B * 0.26, H - 80);
    stift.fillStyle = "#2563eb"; stift.fillRect(B * 0.37 + pos * (B * 0.26), 30, 6, H - 60);
  }
  startKnop.addEventListener("click", start);
  tikKnop.addEventListener("click", tik);
  document.addEventListener("keydown", function (e) { if (e.key === " ") tik(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
