// Reactie met kleuren: klik alleen als de gevraagde kleur verschijnt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var bord = document.createElement("div");
  bord.className = "grid";
  bord.style.gap = "10px";
  bord.style.justifyItems = "center";
  vlak.appendChild(bord);

  var pad = document.createElement("button");
  pad.type = "button";
  pad.className = "knopje klein";
  pad.style.cssText = "width:360px;height:220px;font-size:1.3rem;font-weight:700;" +
    "border-radius:16px;background:#111827;color:#e5e7eb;";
  pad.textContent = "Klik om te starten";
  bord.appendChild(pad);
  var tip = document.createElement("p");
  tip.className = "klad";
  tip.textContent = "Klik zodra het vak GROEN is; bij een andere kleur klik je niet.";
  bord.appendChild(tip);

  var NIET = ["rood", "blauw", "geel"];
  var CSS = { groen: "#22c55e", rood: "#ef4444", blauw: "#3b82f6", geel: "#facc15" };
  var ronde, toestand, timer, start, tijden, doel;

  function nieuw() {
    clearTimeout(timer);
    ronde = 0; toestand = "start"; tijden = []; doel = null;
    pad.style.background = "#111827";
    pad.textContent = "Klik om te starten";
    Speelhal.bezig(0);
  }

  function volgende() {
    if (ronde >= 6) {
      var gem = Math.round(tijden.reduce(function (a, b) { return a + b; }, 0) / Math.max(1, tijden.length));
      return einde(true, gem + " ms gemiddeld");
    }
    ronde++;
    doel = Math.random() < 0.5;
    var kleur = doel ? "groen" : NIET[Math.floor(Math.random() * NIET.length)];
    pad.style.background = CSS[kleur];
    pad.textContent = doel ? "KLIK!" : kleur.toUpperCase();
    toestand = "toon";
    start = performance.now();
    timer = setTimeout(naToon, 700 + Math.random() * 700);
  }

  function naToon() {
    if (toestand === "klaar") return;
    toestand = "pauze";
    pad.style.background = "#111827";
    pad.textContent = "...";
    timer = setTimeout(volgende, 500);
  }

  function klik() {
    if (toestand === "toon") {
      if (!doel) return einde(false, "geklikt bij de verkeerde kleur");
      tijden.push(Math.round(performance.now() - start));
      Speelhal.bezig(tijden[tijden.length - 1]);
      clearTimeout(timer);
      naToon();
    }
  }

  function einde(gewonnen, detail) {
    clearTimeout(timer);
    toestand = "klaar";
    var gem = tijden.length ? Math.round(tijden.reduce(function (a, b) { return a + b; }, 0) / tijden.length) : 0;
    Speelhal.klaar({ score: gewonnen ? gem : 0, tijdMs: gewonnen ? gem : null, zetten: ronde, gewonnen: gewonnen, detail: detail });
  }

  pad.addEventListener("click", klik);
  document.addEventListener("keydown", function (e) {
    if (e.key === " " || e.key === "Enter") klik();
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
