// Karaoke met timing: tik op de maat van het liedje.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 480, H = 200, DOEL = 0.8;
  var doek = document.createElement("canvas"); doek.width = B; doek.height = H;
  var stift = doek.getContext("2d");
  var tikKnop = document.createElement("button"); tikKnop.type = "button"; tikKnop.className = "knopje klein"; tikKnop.textContent = "Zing";
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(doek); vlak.appendChild(tikKnop); vlak.appendChild(klad);
  var x, score, tikken, MAXTIKKEN = 15, klaar, loopId, laatste;

  function nieuw() {
    stop();
    x = 0; score = 0; tikken = 0; klaar = false; laatste = performance.now();
    klad.textContent = "Tik op Zing als de noot in het groene vak komt.";
    Speelhal.bezig(0);
    loopId = requestAnimationFrame(stap);
    teken();
  }
  function stop() { if (loopId) { cancelAnimationFrame(loopId); loopId = 0; } }
  function stap(t) {
    if (klaar) return;
    var dt = Math.min(60, t - laatste); laatste = t;
    x += 0.00030 * dt;
    if (x > 1.08) x = 0;
    teken();
    loopId = requestAnimationFrame(stap);
  }
  function tik() {
    if (klaar) return;
    var afstand = Math.abs(x - DOEL);
    var punten = afstand < 0.05 ? 30 : afstand < 0.11 ? 20 : afstand < 0.18 ? 10 : 0;
    score += punten; tikken += 1;
    Speelhal.bezig(score);
    klad.textContent = punten ? "Goed gezongen! +" + punten : "Net mis.";
    if (tikken >= MAXTIKKEN) einde();
  }
  function einde() {
    klaar = true; stop();
    klad.textContent = "Klaar: " + score + " punten.";
    Speelhal.klaar({ score: score, zetten: tikken, gewonnen: score >= 150, detail: score + " punten" });
  }
  function teken() {
    stift.fillStyle = "#fdf3f6"; stift.fillRect(0, 0, B, H);
    stift.fillStyle = "#f6dbe3"; stift.fillRect(40, H / 2 + 24, B - 80, 12);
    stift.fillStyle = "#d8f3e2"; stift.fillRect(40 + DOEL * (B - 80) - 22, 30, 44, H - 60);
    stift.fillStyle = "#c0272d";
    stift.beginPath(); stift.arc(40 + x * (B - 80), H / 2, 15, 0, Math.PI * 2); stift.fill();
    stift.fillRect(40 + x * (B - 80) - 3, H / 2 - 34, 6, 20);
  }
  tikKnop.addEventListener("click", tik);
  document.addEventListener("keydown", function (e) { if (e.key === " ") tik(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
