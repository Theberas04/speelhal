// Spelling: wintersport — een spel in de Speelhal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  function maak(tag, klas, tekst) { var e = document.createElement(tag); if (klas) e.className = klas; if (tekst != null) e.textContent = tekst; return e; }
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function kies(a) { return a[Math.floor(Math.random() * a.length)]; }
  var D = {"rondes": [{"juist": "snowboarden", "opties": ["snwboarden", "snowbooarden", "snowboadren", "snowboarden"]}, {"juist": "skiën", "opties": ["siën", "skiiën", "sskiën", "skiën"]}, {"juist": "sneeuwpop", "opties": ["sneewpop", "nseeuwpop", "sneeuwpop", "snneeuwpop"]}, {"juist": "langlaufen", "opties": ["langllaufen", "langlaufen", "laglaufen", "langlaufenn"]}, {"juist": "sneeuwballengevecht", "opties": ["sneeuwballengeveht", "sneeuwballenngevecht", "sneeuwballengevect", "sneeuwballengevecht"]}, {"juist": "curling", "opties": ["curing", "curlng", "curling", "curlig"]}, {"juist": "bobsleeën", "opties": ["bobsleeën", "bobsleeë", "obsleeën", "bosbleeën"]}, {"juist": "snowkiten", "opties": ["snowkitenn", "snowkiten", "snowkien", "snnowkiten"]}]};

  var i, score;
  var kop = maak("p", "klein", "");
  var bord = maak("div", "grid", "");
  bord.style.gridTemplateColumns = "repeat(2, 1fr)"; bord.style.gap = "8px";
  vlak.appendChild(kop); vlak.appendChild(bord);
  function nieuw() { i = 0; score = 0; Speelhal.bezig(0); toon(); }
  function toon() {
    if (i >= D.rondes.length) return einde();
    kop.textContent = "Kies de juiste spelling (" + (i + 1) + " van " + D.rondes.length + ")  \u00b7  score " + score;
    bord.innerHTML = "";
    D.rondes[i].opties.forEach(function (w) {
      var b = maak("button", "knopje klein", w); b.type = "button";
      b.addEventListener("click", function () {
        Array.prototype.forEach.call(bord.children, function (x) { x.disabled = true; });
        if (w === D.rondes[i].juist) { score += 10; Speelhal.bezig(score); b.style.background = "#bbf7d0"; }
        else { b.style.background = "#fecaca"; }
        i++; setTimeout(toon, 450);
      });
      bord.appendChild(b);
    });
  }
  function einde() { Speelhal.klaar({ score: score, zetten: D.rondes.length, gewonnen: score >= 60, detail: score + " van " + D.rondes.length * 10 + " punten" }); }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
