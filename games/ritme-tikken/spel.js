// Ritme tikken: tik op de maat van de pulserende cirkel.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var bord = document.createElement("div");
  bord.className = "grid";
  bord.style.gap = "12px";
  bord.style.justifyItems = "center";
  vlak.appendChild(bord);

  var cirkel = document.createElement("div");
  cirkel.style.cssText = "width:180px;height:180px;border-radius:50%;background:#1e3a8a;" +
    "transition:transform .08s,background .08s;";
  bord.appendChild(cirkel);
  var knop = document.createElement("button");
  knop.type = "button";
  knop.className = "knopje klein";
  knop.style.cssText = "min-width:220px;font-size:1.1rem;font-weight:700;";
  knop.textContent = "Tik op de maat";
  bord.appendChild(knop);
  var tip = document.createElement("p");
  tip.className = "klad";
  tip.textContent = "Elke puls is een maat; tik zestien keer op tijd.";
  bord.appendChild(tip);

  var MAAT = 640, laatsteBeat, teller, score, beatTimer, loop, klaar;

  function nieuw() {
    clearInterval(beatTimer); clearInterval(loop);
    laatsteBeat = 0; teller = 0; score = 0; klaar = false;
    vibreer(false);
    Speelhal.bezig(0);
    puls();
    beatTimer = setInterval(puls, MAAT);
    loop = setInterval(herstel, 120);
  }

  function vibreer(actief) {
    cirkel.style.transform = actief ? "scale(1.18)" : "scale(1)";
    cirkel.style.background = actief ? "#22c55e" : "#1e3a8a";
  }

  function puls() {
    if (klaar) return;
    laatsteBeat = performance.now();
    vibreer(true);
  }

  function herstel() {
    if (klaar) return;
    if (laatsteBeat && performance.now() - laatsteBeat > 180) vibreer(false);
  }

  function tik() {
    if (klaar) return;
    var afstand = laatsteBeat ? Math.abs(performance.now() - laatsteBeat) : 9999;
    if (afstand < 260) { score += 10; } else { score = Math.max(0, score - 5); }
    Speelhal.bezig(score);
    teller++;
    if (teller >= 16) einde();
  }

  function einde() {
    klaar = true;
    clearInterval(beatTimer); clearInterval(loop);
    Speelhal.klaar({ score: score, zetten: teller, gewonnen: score >= 100, detail: score + " punten" });
  }

  knop.addEventListener("click", tik);
  document.addEventListener("keydown", function (e) {
    if (e.key === " " || e.key === "Enter") tik();
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
