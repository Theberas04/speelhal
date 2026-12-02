// Wat hoort er niet bij: klik het woord dat niet in het rijtje past.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RIJEN = [[["KOFFER", "RUGZAK", "TAS", "TREIN"], 3], [["HOTEL", "STRAND", "BERG", "TAXI"], 3], [["TREIN", "BUS", "BOOT", "STRAND"], 3], [["PASPOORT", "TICKET", "KAART", "STRAND"], 3], [["VLIEGTUIG", "VLIEGVELD", "LUCHTHAVEN", "HOTEL"], 3]];
  var idx, score, klaar, begintijd;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:14px;align-items:center;max-width:600px";
  vlak.appendChild(scherm);
  var kop = document.createElement("p"); kop.className = "klad";
  kop.textContent = "Welk woord hoort er niet bij?";
  var knoppen = document.createElement("div"); knoppen.className = "grid"; knoppen.style.gap = "8px";
  var klad = document.createElement("p"); klad.className = "klad";
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  uitleg.textContent = "Drie woorden horen bij elkaar, één woord past er niet bij.";
  scherm.appendChild(kop); scherm.appendChild(uitleg); scherm.appendChild(knoppen); scherm.appendChild(klad);

  function nieuw() {
    idx = 0; score = 0; klaar = false; begintijd = Date.now();
    Speelhal.bezig(0); teken();
  }

  function kies(i) {
    if (klaar) return;
    if (i === RIJEN[idx][1]) { score += 10; Speelhal.bezig(score); }
    idx++;
    if (idx >= RIJEN.length) return einde();
    teken();
  }

  function einde() {
    klaar = true;
    var ms = Date.now() - begintijd;
    Speelhal.klaar({ score: score, tijdMs: ms, zetten: RIJEN.length,
      gewonnen: score >= RIJEN.length * 5, detail: score + " punten van " + RIJEN.length * 10 });
  }

  function teken() {
    knoppen.innerHTML = "";
    knoppen.style.gridTemplateColumns = "repeat(4, auto)";
    RIJEN[idx][0].forEach(function (w, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.textContent = w;
      b.addEventListener("click", function () { kies(i); });
      knoppen.appendChild(b);
    });
    klad.textContent = "Rijtje " + (idx + 1) + " van " + RIJEN.length + " — score " + score;
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();