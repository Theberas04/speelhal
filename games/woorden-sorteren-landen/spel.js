// Sorteer de woorden in de twee groepen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [["Frankrijk", "Land"], ["Spanje", "Land"], ["Portugal", "Land"], ["Noorwegen", "Land"], ["Griekenland", "Land"], ["Parijs", "Stad"], ["Madrid", "Stad"], ["Lissabon", "Stad"], ["Oslo", "Stad"], ["Athene", "Stad"]];   // [tekst, groep]
  var beginTijd, gekozen, geplaatst, afgelopen;
  var klad = document.createElement("p"); klad.className = "klad";
  klad.textContent = "Tik een woord aan en daarna de juiste groep.";
  vlak.appendChild(klad);
  var stapel = document.createElement("div");
  stapel.className = "grid";
  stapel.style.gridTemplateColumns = "repeat(auto-fit, minmax(120px, 160px))";
  stapel.style.gap = "10px"; stapel.style.justifyContent = "center"; stapel.style.marginBottom = "16px";
  vlak.appendChild(stapel);
  var groepen = document.createElement("div");
  groepen.className = "grid";
  groepen.style.gridTemplateColumns = "repeat(2, minmax(130px, 220px))";
  groepen.style.gap = "12px"; groepen.style.justifyContent = "center";
  vlak.appendChild(groepen);
  var GROEPEN = ["Land", "Stad"];

  function tekenStapel() {
    stapel.innerHTML = "";
    WOORDEN.forEach(function (w, i) {
      if (geplaatst[i]) return;
      var kn = document.createElement("button");
      kn.type = "button"; kn.className = "knopje";
      kn.style.cssText = "min-height:50px;font-weight:700;" + (gekozen === i ? "border-color:#2563eb;color:#2563eb;" : "");
      kn.textContent = w[0];
      kn.addEventListener("click", function () { gekozen = (gekozen === i ? -1 : i); tekenStapel(); });
      stapel.appendChild(kn);
    });
  }
  function tekenGroepen() {
    groepen.innerHTML = "";
    GROEPEN.forEach(function (g) {
      var doos = document.createElement("button");
      doos.type = "button"; doos.className = "knopje";
      doos.style.cssText = "min-height:120px;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:4px;font-weight:700;padding:8px;";
      var kop = document.createElement("span"); kop.textContent = g; kop.style.fontSize = "1.1rem"; doos.appendChild(kop);
      WOORDEN.forEach(function (w, i) {
        if (geplaatst[i] && w[1] === g) { var s = document.createElement("span"); s.textContent = w[0]; s.style.cssText = "font-weight:500;font-size:0.9rem;"; doos.appendChild(s); }
      });
      doos.addEventListener("click", function () { kies(g); });
      groepen.appendChild(doos);
    });
  }
  function kies(g) {
    if (afgelopen || gekozen < 0) return;
    if (WOORDEN[gekozen][1] === g) {
      geplaatst[gekozen] = true; gekozen = -1;
      tekenStapel(); tekenGroepen();
      if (geplaatst.every(Boolean)) einde();
    } else {
      var oud = gekozen; gekozen = -1; tekenStapel();
      if (stapel.children[0]) { stapel.children[0].style.background = "#f6c9c9"; }
      void oud;
    }
  }
  function einde() {
    afgelopen = true;
    Speelhal.klaar({ score: Math.max(0, 300 - Math.round((Date.now() - beginTijd) / 1000)), tijdMs: Date.now() - beginTijd,
      zetten: WOORDEN.length, gewonnen: true, detail: "alles op de juiste plek" });
  }
  function nieuw() {
    gekozen = -1; afgelopen = false; beginTijd = Date.now();
    geplaatst = WOORDEN.map(function () { return false; });
    schud();
    Speelhal.bezig(0); tekenStapel(); tekenGroepen();
  }
  function schud() {
    for (var i = WOORDEN.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = WOORDEN[i]; WOORDEN[i] = WOORDEN[j]; WOORDEN[j] = t; }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
