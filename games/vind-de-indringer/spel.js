// Vind de indringer: één plaatje hoort er niet bij.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VORMEN = ["cirkel", "vierkant", "driehoek"];
  var kader = document.createElement("div");
  kader.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px;width:100%";
  vlak.appendChild(kader);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var roosterEl, juiste, zetten_, score, klaar, start, rondeNr;
  function vormCss(vorm, kleur) {
    if (vorm === "cirkel") return "border-radius:50%;background:" + kleur;
    if (vorm === "vierkant") return "border-radius:6px;background:" + kleur;
    return "background:" + kleur + ";clip-path:polygon(50% 5%,95% 95%,5% 95%)";
  }
  function nieuw() {
    rondeNr = 0; zetten_ = 0; score = 0; klaar = false; start = Date.now();
    kader.innerHTML = ""; klad.textContent = ""; Speelhal.bezig(0);
    roosterEl = document.createElement("div");
    roosterEl.style.cssText = "display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:min(100%,300px)";
    kader.appendChild(roosterEl);
    ronde();
  }
  function ronde() {
    if (rondeNr >= 5) return einde();
    rondeNr++;
    var vorm = VORMEN[Math.floor(Math.random() * VORMEN.length)];
    var kleur = "hsl(" + Math.floor(Math.random() * 360) + ",65%,55%)";
    var indringerVorm = VORMEN[(VORMEN.indexOf(vorm) + 1) % VORMEN.length];
    juiste = Math.floor(Math.random() * 9);
    roosterEl.innerHTML = "";
    for (var i = 0; i < 9; i++) {
      var b = document.createElement("button"); b.className = "knopje klein";
      b.style.cssText += ";aspect-ratio:1;padding:0;" + (i === juiste ? vormCss(indringerVorm, kleur) : vormCss(vorm, kleur));
      if (i === juiste) b.dataset.indringer = "1";
      (function (idx) { b.addEventListener("click", function () { klik(idx); }); })(i);
      roosterEl.appendChild(b);
    }
    klad.textContent = "Ronde " + rondeNr + ": welk plaatje hoort er niet bij?";
  }
  function klik(i) {
    if (klaar) return;
    zetten_++;
    if (i === juiste) { score += 10; Speelhal.bezig(score); klad.textContent = "Goed!"; setTimeout(ronde, 250); }
    else klad.textContent = "Nee, kijk nog eens goed.";
  }
  function einde() {
    klaar = true; roosterEl.innerHTML = ""; klad.textContent = "Alle indringers gevonden!";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - start, zetten: zetten_, gewonnen: true, detail: "5 indringers gevonden" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();