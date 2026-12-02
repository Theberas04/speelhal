// Vormenzoeker: overal staan dezelfde vormen, behalve één. Vind de afwijkende.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RONDEN = 8;
  var ronde, score, klaar, begin, kleur, vorm, maat;
  var kop = document.createElement("h2");
  kop.style.cssText = "margin:0 0 .3rem;font-size:1.05rem;";
  var raster = document.createElement("div");
  raster.style.cssText = "display:grid;gap:8px;margin:6px auto;";
  var meld = document.createElement("p");
  meld.className = "klaar-melding";
  vlak.appendChild(kop); vlak.appendChild(raster); vlak.appendChild(meld);

  var VORMEN = ["cirkel", "vierkant", "ruit", "driehoek"];
  function cssVorm(naam, kleur) {
    if (naam === "cirkel") return "border-radius:50%;background:" + kleur + ";";
    if (naam === "ruit") return "background:" + kleur + ";transform:rotate(45deg);";
    if (naam === "driehoek") return "background:" + kleur + ";clip-path:polygon(50% 0,100% 100%,0 100%);";
    return "background:" + kleur + ";";
  }

  function nieuw() {
    klaar = false; score = 0; ronde = 0; begin = Date.now();
    startRonde();
  }

  function startRonde() {
    if (ronde >= RONDEN) return einde();
    var kant = ronde < 3 ? 3 : (ronde < 6 ? 4 : 5);
    var n = kant * kant;
    kleur = "#2563eb";
    vorm = VORMEN[Math.floor(Math.random() * VORMEN.length)];
    maat = 60;
    var afwijk = Math.floor(Math.random() * n);
    // afwijking: net andere tint
    var afwijkKleur = ronde < 4 ? "#3b6fd4" : "#2f66d0";
    raster.style.gridTemplateColumns = "repeat(" + kant + "," + maat + "px)";
    raster.innerHTML = "";
    for (var i = 0; i < n; i++) {
      var d = document.createElement("div");
      d.style.cssText = "width:" + maat + "px;height:" + maat + "px;cursor:pointer;" + cssVorm(vorm, i === afwijk ? afwijkKleur : kleur) + "border-radius:8px;";
      if (vorm === "cirkel") d.style.borderRadius = "50%";
      (function (idx) { d.addEventListener("click", function () { klik(idx === afwijk); }); })(i);
      raster.appendChild(d);
    }
    kop.textContent = "Ronde " + (ronde + 1) + " van " + RONDEN + "  (score " + score + ")";
    meld.textContent = "Welke steekt er af?";
    Speelhal.bezig(score);
  }

  function klik(goed) {
    if (klaar) return;
    if (goed) { score += 50; ronde++; meld.textContent = "Gevonden!"; setTimeout(startRonde, 400); }
    else { score = Math.max(0, score - 10); meld.textContent = "Mis, kijk nog eens goed."; }
    Speelhal.bezig(score);
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: true, detail: RONDEN + " rondes gespeeld" });
    kop.textContent = "Klaar! Score " + score;
    raster.innerHTML = "";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
