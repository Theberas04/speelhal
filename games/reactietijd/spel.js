// Reactietijd: hoe snel kun je klikken zodra het groen wordt?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var bord = document.createElement("div");
  bord.className = "grid";
  bord.style.gap = "10px";
  bord.style.justifyItems = "center";
  vlak.appendChild(bord);

  var knop = document.createElement("button");
  knop.type = "button";
  knop.className = "knopje klein";
  knop.style.cssText = "min-width:340px;min-height:170px;font-size:1.3rem;" +
    "font-weight:700;border-radius:16px;";
  bord.appendChild(knop);
  var tip = document.createElement("p");
  tip.className = "klad";
  tip.textContent = "Wordt het vak groen, klik dan zo snel mogelijk.";
  bord.appendChild(tip);

  var toestand, timer, start;

  function nieuw() {
    clearTimeout(timer);
    toestand = "start";
    knop.style.background = "#2563eb";
    knop.style.color = "#fff";
    knop.textContent = "Klik om te starten";
    Speelhal.bezig(0);
  }

  function klik() {
    if (toestand === "start") {
      toestand = "wacht";
      knop.style.background = "#b91c1c";
      knop.textContent = "Wacht op groen...";
      timer = setTimeout(function () {
        toestand = "groen";
        knop.style.background = "#22c55e";
        knop.textContent = "KLIK!";
        start = performance.now();
      }, 1200 + Math.random() * 2000);
    } else if (toestand === "wacht") {
      clearTimeout(timer);
      nieuw();
      knop.textContent = "Te vroeg! Klik om opnieuw te starten";
    } else if (toestand === "groen") {
      var ms = Math.round(performance.now() - start);
      toestand = "klaar";
      knop.style.background = "#111827";
      knop.textContent = ms + " ms";
      Speelhal.klaar({ score: ms, tijdMs: ms, zetten: 1, gewonnen: true, detail: ms + " milliseconden" });
    }
  }

  knop.addEventListener("click", klik);
  document.addEventListener("keydown", function (e) {
    if (e.key === " " || e.key === "Enter") klik();
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
