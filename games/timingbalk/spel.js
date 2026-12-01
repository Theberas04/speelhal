// Timingbalk: stop de balk precies in het midden.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var bord = document.createElement("div");
  bord.className = "grid";
  bord.style.gap = "12px";
  bord.style.justifyItems = "center";
  vlak.appendChild(bord);

  var baan = document.createElement("div");
  baan.style.cssText = "position:relative;width:420px;height:44px;background:#e2e8f0;border-radius:10px;overflow:hidden;";
  bord.appendChild(baan);
  var doel = document.createElement("div");
  doel.style.cssText = "position:absolute;left:44%;width:12%;height:100%;background:#22c55e;opacity:.55;";
  baan.appendChild(doel);
  var balk = document.createElement("div");
  balk.style.cssText = "position:absolute;left:0;width:8px;height:100%;background:#1d4ed8;border-radius:4px;";
  baan.appendChild(balk);

  var knop = document.createElement("button");
  knop.type = "button";
  knop.className = "knopje klein";
  knop.style.cssText = "min-width:200px;font-size:1.1rem;font-weight:700;";
  knop.textContent = "Stop";
  bord.appendChild(knop);
  var tip = document.createElement("p");
  tip.className = "klad";
  tip.textContent = "Druk op Stop als de balk in het groene midden staat. Vijf rondes.";
  bord.appendChild(tip);

  var pos, richting, ronde, score, loop, klaar;

  function nieuw() {
    clearInterval(loop);
    pos = 0; richting = 1; ronde = 0; score = 0; klaar = false;
    knop.textContent = "Stop";
    Speelhal.bezig(0);
    stap();
    loop = setInterval(stap, 16);
  }

  function stap() {
    if (klaar) return;
    pos += richting * (2 + ronde * 0.5);
    if (pos <= 0) { pos = 0; richting = 1; }
    if (pos >= 100) { pos = 100; richting = -1; }
    balk.style.left = pos + "%";
  }

  function stop() {
    if (klaar) return;
    if (loop === null) return;
    clearInterval(loop);
    loop = null;
    var afstand = Math.abs(pos - 50);
    var punten = Math.max(0, Math.round((50 - afstand) * 2));
    score += punten;
    Speelhal.bezig(score);
    ronde++;
    if (ronde >= 5) return einde();
    knop.textContent = "Volgende (" + ronde + "/5)";
    setTimeout(function () {
      if (!klaar) { knop.textContent = "Stop"; loop = setInterval(stap, 16); }
    }, 500);
  }

  function einde() {
    klaar = true;
    clearInterval(loop);
    loop = null;
    Speelhal.klaar({ score: score, zetten: ronde, gewonnen: score >= 100, detail: score + " punten" });
  }

  knop.addEventListener("click", stop);
  document.addEventListener("keydown", function (e) {
    if (e.key === " " || e.key === "Enter") stop();
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
