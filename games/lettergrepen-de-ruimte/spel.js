// Lettergrepen: tik de woordjes in de juiste stukjes.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var DATA = [["RAKET", ["RA", "KET"]], ["KOMEET", ["KO", "MEET"]], ["METEOR", ["ME", "TE", "OR"]], ["PLANEET", ["PLA", "NEET"]], ["ASTRONAUT", ["AS", "TRO", "NAUT"]], ["SATELLIET", ["SA", "TEL", "LIET"]], ["TELESCOOP", ["TE", "LE", "SCOOP"]], ["MELKWEG", ["MELK", "WEG"]], ["HEELAL", ["HEEL", "AL"]], ["AARDE", ["AAR", "DE"]], ["VENUS", ["VE", "NUS"]], ["JUPITER", ["JU", "PI", "TER"]], ["SATURNUS", ["SA", "TUR", "NUS"]], ["KRATER", ["KRA", "TER"]], ["NEVEL", ["NE", "VEL"]]];
  var rijen = document.createElement("div");
  rijen.className = "grid"; rijen.style.gap = ".8rem"; rijen.style.justifyItems = "center";
  var info = document.createElement("p"); info.className = "klad";
  var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Klaar";
  var rij = document.createElement("div");
  vlak.appendChild(rijen); vlak.appendChild(info); vlak.appendChild(knop);
  var woorden, index, score, fout, begin, klaar, gekozen, gehad;
  function nieuw() {
    woorden = DATA.slice();
    index = 0; score = 0; fout = 0; begin = Date.now(); klaar = false; gehad = 0;
    Speelhal.bezig(0); toon();
  }
  function juiste(syll) { var uit = [], n = 0; for (var i = 0; i < syll.length - 1; i++) { n += syll[i].length; uit.push(n); } return uit.join(","); }
  function toon() { if (index >= woorden.length) return eindig(); gekozen = {}; teken(); }
  function teken() {
    rijen.innerHTML = "";
    var w = woorden[index][0];
    rij.className = "grid";
    rij.style.gridTemplateColumns = "repeat(" + (w.length * 2 - 1) + ", 30px)";
    rij.style.justifyContent = "center"; rij.style.alignItems = "center";
    rij.innerHTML = "";
    for (var i = 0; i < w.length; i++) {
      var l = document.createElement("div");
      l.style.cssText = "display:grid;place-items:center;font-weight:700;font-size:1.25rem;";
      l.textContent = w.charAt(i); rij.appendChild(l);
      if (i < w.length - 1) {
        var g = document.createElement("button"); g.type = "button"; g.className = "knopje";
        g.style.cssText = "aspect-ratio:auto;width:30px;height:30px;padding:0;font-weight:700;color:#2563eb;";
        g.textContent = gekozen[i + 1] ? "/" : "";
        (function (pos) { g.addEventListener("click", function () { if (klaar) return; if (gekozen[pos]) delete gekozen[pos]; else gekozen[pos] = true; teken(); }); })(i + 1);
        rij.appendChild(g);
      }
    }
    rijen.appendChild(rij);
    info.textContent = "Woord " + (index + 1) + " van " + woorden.length + "  -  tik tussen de letters waar een nieuw stukje begint.";
  }
  function eindig() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, zetten: gehad, gewonnen: fout === 0,
      detail: score + " van " + woorden.length + " goed" });
  }
  knop.addEventListener("click", function () {
    if (klaar || index >= woorden.length) return;
    gehad++;
    var mijn = Object.keys(gekozen).map(Number).sort(function (a, b) { return a - b; }).join(",");
    if (juiste(woorden[index][1]) === mijn) score++; else fout++;
    Speelhal.bezig(score); index++;
    if (index >= woorden.length) eindig(); else toon();
  });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
