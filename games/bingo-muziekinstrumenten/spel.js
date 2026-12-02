// Bingo: muziekinstrumenten — een spel in de Speelhal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  function maak(tag, klas, tekst) { var e = document.createElement(tag); if (klas) e.className = klas; if (tekst != null) e.textContent = tekst; return e; }
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function kies(a) { return a[Math.floor(Math.random() * a.length)]; }
  var D = {"woorden": ["piano", "gitaar", "viool", "trompet", "dwarsfluit", "drumstel", "harp", "cello", "saxofoon", "klarinet", "accordeon", "banjo", "orgel", "xylofoon", "triangel", "tuba"]};

  var cellen, geroepen, klaar, fouten;
  var kop = maak("p", "", "");
  var bord = maak("div", "grid", "");
  bord.style.gridTemplateColumns = "repeat(3, 96px)";
  bord.style.gap = "8px";
  vlak.appendChild(kop); vlak.appendChild(bord);
  function nieuw() {
    klaar = false; fouten = 0;
    cellen = schud(D.woorden).slice(0, 9).map(function (w) { return { w: w, g: false }; });
    kiesWoord(); teken(); Speelhal.bezig(0);
  }
  function kiesWoord() { var open = cellen.filter(function (c) { return !c.g; }); geroepen = open.length ? kies(open) : null; }
  function teken() {
    kop.textContent = geroepen ? "Tik het vakje met: " + geroepen.w.toUpperCase() + "   \u00b7   fouten: " + fouten : "Bingo!";
    bord.innerHTML = "";
    cellen.forEach(function (c) {
      var b = maak("button", "knopje", c.w); b.type = "button";
      if (c.g) { b.style.background = "#bbf7d0"; b.disabled = true; }
      b.addEventListener("click", function () { tik(c); });
      bord.appendChild(b);
    });
  }
  function tik(c) {
    if (klaar || c.g || !geroepen) return;
    if (c === geroepen) {
      c.g = true; Speelhal.bezig(cellen.filter(function (x) { return x.g; }).length);
      if (lijn()) return einde(true);
      kiesWoord(); teken();
    } else {
      fouten++; if (fouten >= 4) return einde(false);
      teken();
    }
  }
  function lijn() {
    var G = cellen.map(function (c) { return c.g; });
    return [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]
      .some(function (l) { return l.every(function (i) { return G[i]; }); });
  }
  function einde(gewonnen) { klaar = true; Speelhal.klaar({ score: cellen.filter(function (c) { return c.g; }).length, gewonnen: gewonnen, detail: gewonnen ? "een volle rij!" : "te veel fouten" }); }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
