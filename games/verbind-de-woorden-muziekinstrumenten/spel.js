// Verbind de woorden: muziekinstrumenten — een spel in de Speelhal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  function maak(tag, klas, tekst) { var e = document.createElement(tag); if (klas) e.className = klas; if (tekst != null) e.textContent = tekst; return e; }
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function kies(a) { return a[Math.floor(Math.random() * a.length)]; }
  var D = {"paren": [["tuba", "Grootste koperen blaasinstrument met laag geluid."], ["accordeon", "Met een balg die je duwt en trekt."], ["gitaar", "Zes snaren op een houten klankkast."], ["saxofoon", "Koperen blaasinstrument met één rietje."], ["klarinet", "Zwarte houten buis met een rietje."], ["viool", "Klein strijkinstrument dat je onder je kin houdt."]]};

  var klaar, begin, links, rechts, gekozenLinks, score;
  var kop = maak("p", "klein", "");
  var bord = document.createElement("div");
  bord.style.display = "grid"; bord.style.gridTemplateColumns = "1fr 1fr"; bord.style.gap = "10px"; bord.style.width = "100%";
  var kolL = document.createElement("div"), kolR = document.createElement("div");
  kolL.style.display = "grid"; kolL.style.gap = "6px"; kolR.style.display = "grid"; kolR.style.gap = "6px";
  bord.appendChild(kolL); bord.appendChild(kolR);
  vlak.appendChild(kop); vlak.appendChild(bord);
  function nieuw() {
    klaar = false; begin = Date.now(); gekozenLinks = null; score = 0;
    links = schud(D.paren.map(function (p, i) { return { w: p[0], i: i }; }));
    rechts = schud(D.paren.map(function (p, i) { return { d: p[1], i: i }; }));
    teken(); Speelhal.bezig(0);
  }
  function teken() {
    kop.textContent = "Verbind het woord met de juiste uitleg (" + score + " van " + D.paren.length + ")";
    kolL.innerHTML = ""; kolR.innerHTML = "";
    links.forEach(function (l) {
      var b = maak("button", "knopje klein", l.w); b.type = "button";
      if (l.klaar) { b.disabled = true; b.style.background = "#bbf7d0"; }
      else if (gekozenLinks === l) b.style.background = "#c7d2fe";
      b.addEventListener("click", function () { if (!l.klaar) { gekozenLinks = l; teken(); } });
      kolL.appendChild(b);
    });
    rechts.forEach(function (r) {
      var b = maak("button", "knopje klein", r.d); b.type = "button"; b.style.textAlign = "left";
      if (r.klaar) { b.disabled = true; b.style.background = "#bbf7d0"; }
      b.addEventListener("click", function () { koppel(r); });
      kolR.appendChild(b);
    });
  }
  function koppel(r) {
    if (klaar || r.klaar || !gekozenLinks) return;
    if (r.i === gekozenLinks.i) {
      r.klaar = true; gekozenLinks.klaar = true; score++; Speelhal.bezig(score); gekozenLinks = null; teken();
      if (score === D.paren.length) einde();
    } else { gekozenLinks = null; teken(); }
  }
  function einde() { klaar = true; Speelhal.klaar({ score: score * 10, tijdMs: Date.now() - begin, gewonnen: true, detail: "alles verbonden in " + Math.round((Date.now() - begin) / 1000) + " s" }); }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
