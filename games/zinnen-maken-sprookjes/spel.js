// Zinnen maken: klik de woorden in de juiste volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ZINNEN = [["DE", "PRINSES", "WOONT", "IN", "HET", "KASTEEL"], ["DE", "DRAAK", "SPUWT", "VUUR"], ["DE", "HEKS", "TOVERT", "EEN", "SPREUK"], ["DE", "RIDDER", "VECHT", "MET", "EEN", "ZWAARD"], ["HET", "SPROOKJE", "EINDIGT", "GOED"]];
  var zin, tiles, gekozen, score, geprobeerd, klaar, begintijd;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:620px";
  vlak.appendChild(scherm);
  var vak = document.createElement("div");
  vak.style.cssText = "font:600 1.2rem system-ui;min-height:2rem;text-align:center";
  var tegels = document.createElement("div"); tegels.className = "grid"; tegels.style.gap = "6px";
  var klad = document.createElement("p"); klad.className = "klad";
  scherm.appendChild(vak); scherm.appendChild(tegels); scherm.appendChild(klad);

  function nieuw() {
    score = 0; geprobeerd = {}; klaar = false; begintijd = Date.now();
    Speelhal.bezig(0); volgend();
  }

  function volgend() {
    var rest = ZINNEN.filter(function (_, i) { return !geprobeerd[i]; });
    if (!rest.length) return einde();
    zin = ZINNEN[ZINNEN.indexOf(rest[Math.floor(Math.random() * rest.length)])];
    tiles = zin.slice();
    for (var i = 0; i < tiles.length; i++) {
      var j = Math.floor(Math.random() * tiles.length);
      var t = tiles[i]; tiles[i] = tiles[j]; tiles[j] = t;
    }
    if (tiles.join(" ") === zin.join(" ")) { var a = tiles[0]; tiles[0] = tiles[1]; tiles[1] = a; }
    gekozen = [];
    teken();
  }

  function kies(i) {
    if (klaar || gekozen.indexOf(i) >= 0) return;
    gekozen.push(i); teken();
    if (gekozen.length === tiles.length) {
      var gemaakt = gekozen.map(function (k) { return tiles[k]; }).join(" ");
      if (gemaakt === zin.join(" ")) { score += 15; Speelhal.bezig(score); geprobeerd[ZINNEN.indexOf(zin)] = true; volgend(); }
      else { gekozen = []; teken(); }
    }
  }

  function einde() {
    klaar = true;
    var ms = Date.now() - begintijd;
    Speelhal.klaar({ score: score, tijdMs: ms, zetten: ZINNEN.length,
      gewonnen: score > 0, detail: score + " punten van " + ZINNEN.length * 15 });
  }

  function teken() {
    vak.textContent = gekozen.map(function (k) { return tiles[k]; }).join(" ") || "…";
    tegels.innerHTML = "";
    tegels.style.gridTemplateColumns = "repeat(4, auto)";
    tiles.forEach(function (w, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.textContent = w;
      if (gekozen.indexOf(i) >= 0) b.style.opacity = "0.4";
      (function (k) { b.addEventListener("click", function () { kies(k); }); })(i);
      tegels.appendChild(b);
    });
    klad.textContent = "Maak de zin — " + Object.keys(geprobeerd).length + " van " + ZINNEN.length + " klaar";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();