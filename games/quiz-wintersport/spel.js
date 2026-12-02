// Quiz: wintersport — een spel in de Speelhal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  function maak(tag, klas, tekst) { var e = document.createElement(tag); if (klas) e.className = klas; if (tekst != null) e.textContent = tekst; return e; }
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function kies(a) { return a[Math.floor(Math.random() * a.length)]; }
  var D = {"woorden": ["skiën", "snowboarden", "schaatsen", "rodelen", "ijshockey", "langlaufen", "sleeën", "curling", "bobsleeën", "sneeuwballengevecht", "sneeuwpop", "snowkiten"], "beschrijving": {"skiën": "Met twee latten van een besneeuwde helling glijden.", "snowboarden": "Op één plank van de berg af.", "schaatsen": "Op ijzers over het ijs glijden.", "rodelen": "Op je rug van een baan met een kleine slee.", "ijshockey": "Met een stick een puck in het doel slaan.", "langlaufen": "Skiën op een vlakke route met smalle latten.", "sleeën": "Van een heuvel glijden op een slee.", "curling": "Stenen over het ijs schuiven naar een doel.", "bobsleeën": "Met een team in een snelle slee door een ijshal.", "sneeuwballengevecht": "Elkaar bekogelen met rollen sneeuw.", "sneeuwpop": "Rollende sneeuwballen met een wortel als neus.", "snowkiten": "Je laten trekken door een vlieger op sneeuw."}};

  var score = 0, i = 0, vergrendeld = false, vragen = [];
  var kop = maak("p", "klein", "");
  var vraag = maak("p", "", "");
  var opties = maak("div", "grid", "");
  opties.style.gridTemplateColumns = "repeat(2, 1fr)";
  opties.style.gap = "8px";
  vlak.appendChild(kop); vlak.appendChild(vraag); vlak.appendChild(opties);
  function bouwVragen() {
    return schud(D.woorden).slice(0, 10).map(function (w) {
      var rest = schud(D.woorden.filter(function (x) { return x !== w; })).slice(0, 3);
      var alle = schud([w].concat(rest));
      return { tekst: D.beschrijving[w], opties: alle, juist: alle.indexOf(w) };
    });
  }
  function nieuw() { score = 0; i = 0; vergrendeld = false; vragen = bouwVragen(); Speelhal.bezig(0); toon(); }
  function toon() {
    if (i >= vragen.length) return einde();
    var v = vragen[i];
    kop.textContent = "Vraag " + (i + 1) + " van " + vragen.length + "  \u00b7  score " + score;
    vraag.textContent = v.tekst;
    opties.innerHTML = "";
    v.opties.forEach(function (o, k) {
      var b = maak("button", "knopje", o); b.type = "button";
      b.addEventListener("click", function () {
        if (vergrendeld) return;
        vergrendeld = true;
        Array.prototype.forEach.call(opties.children, function (x) { x.disabled = true; });
        if (k === v.juist) { score += 10; Speelhal.bezig(score); b.style.background = "#bbf7d0"; }
        else { b.style.background = "#fecaca"; opties.children[v.juist].style.background = "#bbf7d0"; }
        setTimeout(function () { vergrendeld = false; i++; toon(); }, 500);
      });
      opties.appendChild(b);
    });
  }
  function einde() { Speelhal.klaar({ score: score, zetten: vragen.length, gewonnen: score >= 70, detail: score + " van " + vragen.length * 10 + " punten" }); }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
