// Woorden sorteren: klik bij elk woord de juiste groep.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CATS = [["Bagage", ["KOFFER", "RUGZAK", "TAS"]], ["Vervoer", ["TREIN", "BUS", "VLIEGTUIG"]], ["Buiten", ["STRAND", "BERG", "WOESTIJN"]]];
  var alle, woorden, idx, score, klaar, begintijd;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:14px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var vak = document.createElement("div");
  vak.style.cssText = "font:700 1.7rem system-ui";
  var knoppen = document.createElement("div"); knoppen.className = "grid"; knoppen.style.gap = "8px";
  var klad = document.createElement("p"); klad.className = "klad";
  scherm.appendChild(kop()); scherm.appendChild(vak); scherm.appendChild(knoppen); scherm.appendChild(klad);
  function kop() { var p = document.createElement("p"); p.className = "klad"; p.textContent = "Naar welke groep hoort het woord?"; return p; }

  function nieuw() {
    alle = [];
    CATS.forEach(function (c) { c[1].forEach(function (w) { alle.push({ w: w, c: c[0] }); }); });
    for (var i = alle.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = alle[i]; alle[i] = alle[j]; alle[j] = t;
    }
    idx = 0; score = 0; klaar = false; begintijd = Date.now();
    Speelhal.bezig(0); tekenKnoppen(); teken();
  }

  function kies(naam) {
    if (klaar) return;
    if (alle[idx].c === naam) score += 10;
    Speelhal.bezig(score);
    idx++;
    if (idx >= alle.length) return einde();
    teken();
  }

  function einde() {
    klaar = true;
    var ms = Date.now() - begintijd;
    Speelhal.klaar({ score: score, tijdMs: ms, zetten: alle.length,
      gewonnen: score >= alle.length * 5, detail: score + " punten van " + alle.length * 10 });
  }

  function tekenKnoppen() {
    knoppen.innerHTML = "";
    CATS.forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein"; b.textContent = c[0];
      b.addEventListener("click", function () { kies(c[0]); });
      knoppen.appendChild(b);
    });
  }

  function teken() {
    vak.textContent = alle[idx] ? alle[idx].w : "";
    klad.textContent = "Woord " + (idx + 1) + " van " + alle.length + " — score " + score;
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();