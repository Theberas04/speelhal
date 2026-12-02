// Woorden sorteren: muziekinstrumenten — een spel in de Speelhal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  function maak(tag, klas, tekst) { var e = document.createElement(tag); if (klas) e.className = klas; if (tekst != null) e.textContent = tekst; return e; }
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function kies(a) { return a[Math.floor(Math.random() * a.length)]; }
  var D = {"groepen": {"snaarinstrument": ["gitaar", "viool", "harp", "cello", "banjo"], "blaasinstrument": ["trompet", "dwarsfluit", "klarinet", "saxofoon", "tuba"]}, "woorden": ["gitaar", "viool", "harp", "cello", "banjo", "trompet", "dwarsfluit", "klarinet", "saxofoon", "tuba"]};

  var klaar, begin, actief, geplaatst;
  var kop = maak("p", "klein", "");
  var hand = maak("div", "grid", "");
  hand.style.gridTemplateColumns = "repeat(3, 1fr)"; hand.style.gap = "6px";
  var bakken = document.createElement("div");
  bakken.style.display = "grid"; bakken.style.gridTemplateColumns = "repeat(" + Object.keys(D.groepen).length + ", 1fr)";
  bakken.style.gap = "8px"; bakken.style.marginTop = "10px";
  vlak.appendChild(kop); vlak.appendChild(hand); vlak.appendChild(bakken);
  function nieuw() { klaar = false; begin = Date.now(); actief = null; geplaatst = {}; Speelhal.bezig(0); teken(); }
  function behoort(w) { var g = null; Object.keys(D.groepen).forEach(function (n) { if (D.groepen[n].indexOf(w) >= 0) g = n; }); return g; }
  function teken() {
    kop.textContent = "Tik een woord en dan de groep waar het bij hoort";
    hand.innerHTML = "";
    schud(D.woorden).forEach(function (w) {
      var b = maak("button", "knopje klein", w); b.type = "button";
      if (geplaatst[w]) b.disabled = true;
      else if (actief === w) b.style.background = "#c7d2fe";
      b.addEventListener("click", function () { actief = w; teken(); });
      hand.appendChild(b);
    });
    bakken.innerHTML = "";
    Object.keys(D.groepen).forEach(function (n) {
      var kol = document.createElement("div");
      kol.style.cssText = "border:2px dashed #cbd5e1;border-radius:10px;padding:8px;min-height:70px";
      var titel = maak("p", "", n); titel.style.fontWeight = "700";
      kol.appendChild(titel);
      D.groepen[n].forEach(function (w) { if (geplaatst[w]) kol.appendChild(maak("span", "klein", w + "  ")); });
      kol.addEventListener("click", function () { leg(n); });
      bakken.appendChild(kol);
    });
  }
  function leg(n) {
    if (klaar || !actief) return;
    if (behoort(actief) === n) {
      geplaatst[actief] = true; actief = null; Speelhal.bezig(Object.keys(geplaatst).length); teken();
      if (Object.keys(geplaatst).length === D.woorden.length) einde();
    } else { actief = null; teken(); }
  }
  function einde() { klaar = true; Speelhal.klaar({ score: 0, tijdMs: Date.now() - begin, gewonnen: true, detail: "alles gesorteerd in " + Math.round((Date.now() - begin) / 1000) + " s" }); }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
