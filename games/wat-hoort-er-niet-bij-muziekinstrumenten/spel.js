// Wat hoort er niet bij? muziekinstrumenten — een spel in de Speelhal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  function maak(tag, klas, tekst) { var e = document.createElement(tag); if (klas) e.className = klas; if (tekst != null) e.textContent = tekst; return e; }
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function kies(a) { return a[Math.floor(Math.random() * a.length)]; }
  var D = {"rondes": [{"woorden": ["klarinet", "drumstel", "xylofoon", "hamer"], "juist": 3}, {"woorden": ["beker", "harp", "gitaar", "saxofoon"], "juist": 0}, {"woorden": ["klarinet", "viool", "lamp", "xylofoon"], "juist": 2}, {"woorden": ["stoel", "gitaar", "harp", "banjo"], "juist": 0}, {"woorden": ["klarinet", "hamer", "triangel", "drumstel"], "juist": 1}, {"woorden": ["beker", "orgel", "dwarsfluit", "drumstel"], "juist": 0}, {"woorden": ["viool", "orgel", "lamp", "dwarsfluit"], "juist": 2}, {"woorden": ["harp", "trompet", "stoel", "gitaar"], "juist": 2}]};

  var i, score;
  var kop = maak("p", "klein", "");
  var bord = maak("div", "grid", "");
  bord.style.gridTemplateColumns = "repeat(2, 1fr)";
  bord.style.gap = "8px";
  vlak.appendChild(kop); vlak.appendChild(bord);
  function nieuw() { i = 0; score = 0; Speelhal.bezig(0); toon(); }
  function toon() {
    if (i >= D.rondes.length) return einde();
    var r = D.rondes[i];
    kop.textContent = "Ronde " + (i + 1) + " van " + D.rondes.length + " \u00b7 score " + score + " \u2014 wat hoort er niet bij?";
    bord.innerHTML = "";
    r.woorden.forEach(function (w, k) {
      var b = maak("button", "knopje", w); b.type = "button";
      b.addEventListener("click", function () {
        Array.prototype.forEach.call(bord.children, function (x) { x.disabled = true; });
        if (k === r.juist) { score += 10; Speelhal.bezig(score); b.style.background = "#bbf7d0"; }
        else { b.style.background = "#fecaca"; bord.children[r.juist].style.background = "#bbf7d0"; }
        i++; setTimeout(toon, 450);
      });
      bord.appendChild(b);
    });
  }
  function einde() { Speelhal.klaar({ score: score, zetten: D.rondes.length, gewonnen: score >= 60, detail: score + " van " + D.rondes.length * 10 + " punten" }); }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
