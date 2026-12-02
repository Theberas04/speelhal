// Lettergrepen: klik de lettergrepen in de juiste volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [["VAKANTIE", ["VA", "KAN", "TIE"]], ["VLIEGTUIG", ["VLIEG", "TUIG"]], ["PASPOORT", ["PAS", "POORT"]], ["STATION", ["STA", "TI", "ON"]], ["SOUVENIR", ["SOU", "VE", "NIR"]], ["RESTAURANT", ["RES", "TAU", "RANT"]], ["BESTEMMING", ["BE", "STEM", "MING"]]];
  var woord, delen, gekozen, geprobeerd, klaar, begintijd;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:600px";
  vlak.appendChild(scherm);
  var vak = document.createElement("div");
  vak.style.cssText = "font:700 1.6rem system-ui;letter-spacing:.1rem;min-height:2rem";
  var tegels = document.createElement("div");
  tegels.className = "grid";
  tegels.style.gap = "6px";
  var klad = document.createElement("p");
  klad.className = "klad";
  scherm.appendChild(vak); scherm.appendChild(tegels); scherm.appendChild(klad);

  function nieuw() {
    geprobeerd = {}; klaar = false; begintijd = Date.now();
    Speelhal.bezig(0);
    volgend();
  }

  function volgend() {
    var rest = WOORDEN.filter(function (p) { return !geprobeerd[p[0]]; });
    if (!rest.length) return einde();
    var p = rest[Math.floor(Math.random() * rest.length)];
    woord = p[0]; delen = p[1].slice();
    for (var i = delen.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = delen[i]; delen[i] = delen[j]; delen[j] = t;
    }
    gekozen = [];
    teken();
  }

  function kies(i) {
    if (klaar || i < 0 || gekozen.indexOf(i) >= 0) return;
    gekozen.push(i); teken();
    if (gekozen.length === delen.length) {
      if (gekozen.map(function (k) { return delen[k]; }).join("") === woord) {
        geprobeerd[woord] = true; volgend();
      } else { gekozen = []; teken(); }
    }
  }

  function einde() {
    klaar = true;
    var ms = Date.now() - begintijd;
    Speelhal.klaar({ score: Math.max(0, 500 - Math.round(ms / 1000)), tijdMs: ms,
      gewonnen: true, detail: "alle woorden goed verdeeld" });
  }

  function teken() {
    vak.textContent = gekozen.map(function (k) { return delen[k]; }).join("");
    tegels.innerHTML = "";
    tegels.style.gridTemplateColumns = "repeat(" + Math.max(2, Math.ceil(Math.sqrt(delen.length))) + ", auto)";
    delen.forEach(function (d, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "font-weight:700;font-size:1rem";
      b.textContent = d;
      if (gekozen.indexOf(i) >= 0) b.style.opacity = "0.4";
      (function (k) { b.addEventListener("click", function () { kies(k); }); })(i);
      tegels.appendChild(b);
    });
    klad.textContent = "Maak het woord uit de lettergrepen — " + Object.keys(geprobeerd).length +
      " van " + WOORDEN.length + " klaar";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();