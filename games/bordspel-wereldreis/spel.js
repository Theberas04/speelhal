// Bordspel: wereldreis -- race tegen de computer naar het laatste vak.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var NAMEN = ["Start", "Nederland", "België", "Frankrijk", "Spanje", "Portugal", "Marokko", "Zee", "Italië", "Griekenland", "Turkije", "Egypte", "Zee", "India", "China", "Japan", "Zee", "Australië", "Zee", "Chili", "Brazilië", "Argentinië", "Zee", "Mexico", "Verenigde Staten", "Canada", "Groenland", "Zee", "IJsland", "Ierland", "Eindstreep"];
  var DELTA = [0, 0, 0, 2, 0, 2, 0, -2, 0, 2, 0, 0, -2, 2, 0, 0, -2, 0, -2, 2, 0, 0, -2, 0, 0, 0, 0, -2, 0, 0, 0];
  var EIND = 30;
  var pos, comp, beurt, klaar, begin, zetten;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(6, 1fr)";
  rooster.style.gap = "4px";
  rooster.style.maxWidth = "560px";
  vlak.appendChild(rooster);
  var bediening = document.createElement("p"); bediening.className = "klad";
  vlak.appendChild(bediening);
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(klad);
  var KOL = Math.ceil(NAMEN.length / 6);

  function nieuw() {
    pos = 0; comp = 0; beurt = 1; klaar = false; begin = Date.now(); zetten = 0;
    klad.textContent = "Reis de wereld rond langs de landen. Zeevakken sturen je terug.";
    Speelhal.bezig(0);
    teken();
  }
  function verplaats(wie) {
    var worp = 1 + Math.floor(Math.random() * 6);
    var p = (wie === 1 ? pos : comp) + worp;
    if (p > EIND) p = EIND - (p - EIND);
    p = p + DELTA[p];
    if (p < 0) p = 0;
    if (p > EIND) p = EIND;
    if (wie === 1) pos = p; else comp = p;
    zetten++;
    Speelhal.bezig(wie === 1 ? pos : zetten);
    return p;
  }
  function gooi() {
    if (klaar || beurt !== 1) return;
    verplaats(1);
    teken();
    if (pos >= EIND) return einde(true);
    beurt = 2;
    setTimeout(function () {
      if (klaar) return;
      verplaats(2);
      teken();
      if (comp >= EIND) return einde(false);
      beurt = 1;
      teken();
    }, 450);
  }
  function einde(gewonnen) {
    klaar = true;
    klad.textContent = gewonnen ? "Je bereikte het laatste vak! Je wint." : "De computer was eerder. Volgende keer beter.";
    teken();
    Speelhal.klaar({ score: gewonnen ? EIND : pos, gewonnen: gewonnen, tijdMs: Date.now() - begin, zetten: zetten,
      detail: gewonnen ? "als eerste bij vak " + (EIND + 1) : "de computer won" });
  }
  function teken() {
    rooster.innerHTML = "";
    for (var p = 0; p < NAMEN.length; p++) {
      var vak = document.createElement("div");
      var bijz = DELTA[p] !== 0;
      vak.style.cssText = "min-height:40px;display:flex;flex-direction:column;align-items:center;justify-content:center;" +
        "border-radius:8px;font:600 .62rem system-ui;text-align:center;padding:2px;background:" +
        (p === EIND ? "#ffe7a3" : bijz ? "#f4d9d9" : "#eef1f8") + ";color:#1f2937;position:relative;";
      vak.textContent = NAMEN[p];
      if (pos === p) { var a = document.createElement("span"); a.textContent = "\u2665"; a.style.cssText = "color:#2563eb;font-size:1rem;"; vak.appendChild(a); }
      if (comp === p) { var b = document.createElement("span"); b.textContent = "\u2660"; b.style.cssText = "color:#c0272d;font-size:1rem;"; vak.appendChild(b); }
      rooster.appendChild(vak);
    }
    bediening.innerHTML = "";
    var knop = document.createElement("button");
    knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Gooi de dobbelsteen";
    knop.disabled = klaar || beurt !== 1;
    knop.addEventListener("click", gooi);
    bediening.appendChild(knop);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
