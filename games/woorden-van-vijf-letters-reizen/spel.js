// Woorden van vijf letters: klik alleen de woorden met precies vijf letters.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var GOED = ["KOFFER", "STRAND", "HOTEL", "TREIN", "ROUTE"], FOUT = ["PASPOORT", "VLIEGTUIG", "VAKANTIE", "TAXI", "BERG"];
  var alle, score, teDoen, klaar, begintijd;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:600px";
  vlak.appendChild(scherm);
  var kop = document.createElement("p"); kop.className = "klad";
  kop.textContent = "Klik elk woord met precies vijf letters aan.";
  var tegels = document.createElement("div"); tegels.className = "grid"; tegels.style.gap = "6px";
  var klad = document.createElement("p"); klad.className = "klad";
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  uitleg.textContent = "Er staat een mengeling van korte en lange woorden. Klik alleen de woorden met vijf letters aan.";
  scherm.appendChild(kop); scherm.appendChild(uitleg); scherm.appendChild(tegels); scherm.appendChild(klad);

  function nieuw() {
    alle = GOED.map(function (w) { return { w: w, g: true }; })
      .concat(FOUT.map(function (w) { return { w: w, g: false }; }));
    for (var i = alle.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = alle[i]; alle[i] = alle[j]; alle[j] = t; }
    score = 0; teDoen = GOED.length; klaar = false; begintijd = Date.now();
    Speelhal.bezig(0); teken();
  }

  function kies(i) {
    if (klaar || alle[i].gedaan) return;
    alle[i].gedaan = true;
    if (alle[i].g) { score += 10; teDoen--; Speelhal.bezig(score); }
    else { score = Math.max(0, score - 5); Speelhal.bezig(score); }
    teken();
    if (teDoen <= 0) einde();
  }

  function einde() {
    klaar = true;
    var ms = Date.now() - begintijd;
    Speelhal.klaar({ score: score, tijdMs: ms, zetten: alle.length,
      gewonnen: score > 0, detail: score + " punten" });
  }

  function teken() {
    tegels.innerHTML = "";
    tegels.style.gridTemplateColumns = "repeat(4, auto)";
    alle.forEach(function (t, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.textContent = t.w;
      if (t.gedaan) { b.disabled = true; b.style.background = t.g ? "#d1fae5" : "#fde2e2"; }
      (function (k) { b.addEventListener("click", function () { kies(k); }); })(i);
      tegels.appendChild(b);
    });
    klad.textContent = "Nog " + teDoen + " vijfletterwoorden — score " + score;
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();