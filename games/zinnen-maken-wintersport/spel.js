// Zinnen maken: wintersport — een spel in de Speelhal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  function maak(tag, klas, tekst) { var e = document.createElement(tag); if (klas) e.className = klas; if (tekst != null) e.textContent = tekst; return e; }
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function kies(a) { return a[Math.floor(Math.random() * a.length)]; }
  var D = {"rondes": [["Wij", "gaan", "morgen", "schaatsen", "op", "het", "ijs"], ["Zij", "glijdt", "met", "de", "slee", "van", "de", "heuvel"], ["Hij", "leert", "skiën", "in", "de", "bergen"], ["De", "kinderen", "maken", "een", "grote", "sneeuwpop"], ["Wij", "spelen", "ijshockey", "op", "de", "bevroren", "plas"], ["Het", "is", "koud", "dus", "trek", "je", "wanten", "aan"]]};

  var i, buffer, klaar, score;
  var kop = maak("p", "klein", "");
  var buf = maak("p", "", "");
  var bord = maak("div", "grid", "");
  bord.style.gridTemplateColumns = "repeat(3, 1fr)"; bord.style.gap = "6px";
  vlak.appendChild(kop); vlak.appendChild(buf); vlak.appendChild(bord);
  function nieuw() { i = 0; score = 0; klaar = false; Speelhal.bezig(0); toon(); }
  function toon() { if (i >= D.rondes.length) return einde(); buffer = []; kop.textContent = "Zin " + (i + 1) + " van " + D.rondes.length + " \u2014 tik de woorden in de goede volgorde"; teken(); }
  function teken() {
    buf.textContent = buffer.join(" ") || "\u2014";
    bord.innerHTML = "";
    schud(D.rondes[i]).forEach(function (w) {
      var b = maak("button", "knopje klein", w); b.type = "button";
      b.addEventListener("click", function () {
        if (klaar) return;
        buffer.push(w); teken();
        if (buffer.length === D.rondes[i].length) nakijk();
      });
      bord.appendChild(b);
    });
  }
  function nakijk() { if (buffer.join(" ") === D.rondes[i].join(" ")) { score += 10; Speelhal.bezig(score); i++; setTimeout(toon, 300); } else { buffer = []; teken(); } }
  function einde() { klaar = true; Speelhal.klaar({ score: score, zetten: D.rondes.length, gewonnen: score >= 50, detail: score + " van " + D.rondes.length * 10 + " punten" }); }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
