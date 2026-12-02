// Wat hoort er niet bij? Wat hoort er niet bij? de boerderij -- wijs het woord aan dat er niet bij past.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var THEMA = ["boer", "koe", "kip", "paard", "varken", "schaap", "geit", "eend", "tractor", "molen", "stal", "hooi", "weide", "akker", "kalf", "big", "lam", "haan", "gans", "ezel", "stro", "emmer", "laars", "hek"];
  var ANDERS = ["flat", "metro", "kantoor", "computer", "telefoon", "horloge", "snelweg", "vliegveld", "pretpark", "bioscoop", "zwembad", "flatgebouw"];
  var RONDEN = 10;
  var ronde, score, klaar, beginTijd;
  var kop = document.createElement("p"); kop.className = "klad";
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(2, minmax(120px, 1fr));gap:12px;";
  vlak.appendChild(kop); vlak.appendChild(rooster);

  function schud(a) { for (var j = a.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[r]; a[r] = t; } return a; }
  function pak(a) { return a[Math.floor(Math.random() * a.length)]; }
  function nieuw() { ronde = 0; score = 0; klaar = false; beginTijd = Date.now(); Speelhal.bezig(0); teken(); }
  function teken() {
    if (ronde >= RONDEN) return einde();
    var woorden = [], thema = schud(THEMA.slice()).slice(0, 3);
    var anders = pak(ANDERS);
    thema.forEach(function (w) { woorden.push({ w: w, thema: true }); });
    woorden.push({ w: anders, thema: false });
    schud(woorden);
    kop.textContent = "Ronde " + (ronde + 1) + " van " + RONDEN + ": welk woord hoort er niet bij?";
    rooster.innerHTML = "";
    woorden.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "font-size:1.05rem;padding:.8rem;font-weight:600";
      b.textContent = o.w;
      b.addEventListener("click", function () { kies(o); });
      rooster.appendChild(b);
    });
  }
  function kies(o) {
    if (klaar) return;
    if (!o.thema) { score += 10; Speelhal.bezig(score); }
    ronde++;
    teken();
  }
  function einde() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, zetten: ronde, gewonnen: score >= 60, detail: (score / 10) + " van " + RONDEN + " goed" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();