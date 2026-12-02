// Anagrammen: muziekinstrumenten — een spel in de Speelhal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  function maak(tag, klas, tekst) { var e = document.createElement(tag); if (klas) e.className = klas; if (tekst != null) e.textContent = tekst; return e; }
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function kies(a) { return a[Math.floor(Math.random() * a.length)]; }
  var D = {"woorden": ["piano", "gitaar", "viool", "trompet", "drumstel", "harp", "cello", "saxofoon", "klarinet", "accordeon", "banjo", "orgel", "xylofoon", "triangel", "tuba"]};

  var i, buffer, klaar, begin, woorden;
  var kop = maak("p", "klein", "");
  var buf = maak("p", "", "");
  buf.style.fontSize = "1.6rem"; buf.style.letterSpacing = "4px";
  var bord = maak("div", "grid", "");
  bord.style.gridTemplateColumns = "repeat(6, 46px)"; bord.style.gap = "6px";
  vlak.appendChild(kop); vlak.appendChild(buf); vlak.appendChild(bord);
  function nieuw() { i = 0; buffer = ""; klaar = false; begin = Date.now(); woorden = schud(D.woorden).slice(0, 6); Speelhal.bezig(0); toon(); }
  function toon() { if (i >= woorden.length) return einde(); buffer = ""; kop.textContent = "Woord " + (i + 1) + " van " + woorden.length + " \u2014 zet de letters weer goed"; teken(); }
  function teken() {
    buf.textContent = buffer.toUpperCase() || "\u2014";
    bord.innerHTML = "";
    schud(woorden[i].split("")).forEach(function (l) {
      var b = maak("button", "knopje", l); b.type = "button";
      b.addEventListener("click", function () {
        if (klaar) return;
        buffer += l;
        if (buffer.length === woorden[i].length) nakijk(); else teken();
      });
      bord.appendChild(b);
    });
    var w = maak("button", "knopje", "wissen"); w.type = "button";
    w.addEventListener("click", function () { buffer = ""; teken(); });
    bord.appendChild(w);
  }
  function nakijk() { if (buffer === woorden[i]) { i++; setTimeout(toon, 250); } else { buffer = ""; teken(); } }
  function einde() { klaar = true; Speelhal.klaar({ score: 0, tijdMs: Date.now() - begin, gewonnen: true, detail: "alle anagrammen opgelost in " + Math.round((Date.now() - begin) / 1000) + " s" }); }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
