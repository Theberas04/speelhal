// Spelling: kies de juiste spelling.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ITEMS = [["vakantie", ["vakantie", "vackantie", "vacantie"]], ["paspoort", ["paspoort", "pasport", "paspoord"]], ["restaurant", ["restaurant", "restorant", "restaurent"]], ["hotel", ["hotel", "hootel", "hotell"]], ["bagage", ["bagage", "bagaage", "bagasje"]], ["station", ["station", "stasion", "statzion"]], ["woestijn", ["woestijn", "woestyne", "woestijnn"]]];
  var idx, score, geprobeerd, klaar, begintijd;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var kop = document.createElement("p"); kop.className = "klad";
  var opties = document.createElement("div"); opties.className = "grid"; opties.style.gap = "8px";
  scherm.appendChild(kop); scherm.appendChild(opties);

  function nieuw() {
    score = 0; geprobeerd = {}; idx = 0; klaar = false; begintijd = Date.now();
    Speelhal.bezig(0); volgend();
  }

  function volgend() {
    var rest = ITEMS.filter(function (_, i) { return !geprobeerd[i]; });
    if (!rest.length) return einde();
    idx = ITEMS.indexOf(rest[Math.floor(Math.random() * rest.length)]);
    teken();
  }

  function kies(optie) {
    if (klaar) return;
    geprobeerd[idx] = true;
    if (optie === ITEMS[idx][0]) { score += 10; Speelhal.bezig(score); }
    volgend();
  }

  function einde() {
    klaar = true;
    var ms = Date.now() - begintijd;
    Speelhal.klaar({ score: score, tijdMs: ms, zetten: ITEMS.length, gewonnen: score >= ITEMS.length * 5,
      detail: score + " punten van " + ITEMS.length * 10 });
  }

  function teken() {
    kop.textContent = "Kies de juiste spelling (" + (Object.keys(geprobeerd).length + 1) + " van " + ITEMS.length + ")";
    opties.innerHTML = "";
    var opties2 = ITEMS[idx][1].slice();
    for (var i = opties2.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = opties2[i]; opties2[i] = opties2[j]; opties2[j] = t;
    }
    opties2.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "font-size:1.05rem;padding:.6rem 1rem";
      b.textContent = o;
      b.addEventListener("click", function () { kies(o); });
      opties.appendChild(b);
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();