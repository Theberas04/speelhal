// Kruiswoordpuzzel: wintersport — een spel in de Speelhal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  function maak(tag, klas, tekst) { var e = document.createElement(tag); if (klas) e.className = klas; if (tekst != null) e.textContent = tekst; return e; }
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function kies(a) { return a[Math.floor(Math.random() * a.length)]; }
  var D = {"breedte": 15, "hoogte": 15, "cellen": [{"r": 7, "c": 2, "l": "s", "num": 6}, {"r": 7, "c": 3, "l": "n", "num": null}, {"r": 7, "c": 4, "l": "o", "num": null}, {"r": 7, "c": 5, "l": "w", "num": null}, {"r": 7, "c": 6, "l": "b", "num": null}, {"r": 7, "c": 7, "l": "o", "num": null}, {"r": 7, "c": 8, "l": "a", "num": null}, {"r": 7, "c": 9, "l": "r", "num": null}, {"r": 7, "c": 10, "l": "d", "num": null}, {"r": 7, "c": 11, "l": "e", "num": null}, {"r": 7, "c": 12, "l": "n", "num": null}, {"r": 5, "c": 3, "l": "l", "num": 4}, {"r": 6, "c": 3, "l": "a", "num": null}, {"r": 8, "c": 3, "l": "g", "num": null}, {"r": 9, "c": 3, "l": "l", "num": null}, {"r": 10, "c": 3, "l": "a", "num": null}, {"r": 11, "c": 3, "l": "u", "num": null}, {"r": 12, "c": 3, "l": "f", "num": null}, {"r": 13, "c": 3, "l": "e", "num": null}, {"r": 14, "c": 3, "l": "n", "num": null}, {"r": 4, "c": 8, "l": "s", "num": 3}, {"r": 5, "c": 8, "l": "c", "num": null}, {"r": 6, "c": 8, "l": "h", "num": null}, {"r": 8, "c": 8, "l": "a", "num": null}, {"r": 9, "c": 8, "l": "t", "num": null}, {"r": 10, "c": 8, "l": "s", "num": 7}, {"r": 11, "c": 8, "l": "e", "num": null}, {"r": 12, "c": 8, "l": "n", "num": null}, {"r": 0, "c": 11, "l": "i", "num": 2}, {"r": 1, "c": 11, "l": "j", "num": null}, {"r": 2, "c": 11, "l": "s", "num": null}, {"r": 3, "c": 11, "l": "h", "num": null}, {"r": 4, "c": 11, "l": "o", "num": null}, {"r": 5, "c": 11, "l": "c", "num": null}, {"r": 6, "c": 11, "l": "k", "num": null}, {"r": 8, "c": 11, "l": "y", "num": null}, {"r": 5, "c": 6, "l": "b", "num": 5}, {"r": 6, "c": 6, "l": "o", "num": null}, {"r": 8, "c": 6, "l": "s", "num": null}, {"r": 9, "c": 6, "l": "l", "num": null}, {"r": 10, "c": 6, "l": "e", "num": null}, {"r": 11, "c": 6, "l": "e", "num": null}, {"r": 12, "c": 6, "l": "ë", "num": null}, {"r": 13, "c": 6, "l": "n", "num": null}, {"r": 0, "c": 6, "l": "s", "num": 1}, {"r": 0, "c": 7, "l": "n", "num": null}, {"r": 0, "c": 8, "l": "o", "num": null}, {"r": 0, "c": 9, "l": "w", "num": null}, {"r": 0, "c": 10, "l": "k", "num": null}, {"r": 0, "c": 12, "l": "t", "num": null}, {"r": 0, "c": 13, "l": "e", "num": null}, {"r": 0, "c": 14, "l": "n", "num": null}, {"r": 13, "c": 0, "l": "r", "num": 8}, {"r": 13, "c": 1, "l": "o", "num": null}, {"r": 13, "c": 2, "l": "d", "num": null}, {"r": 13, "c": 4, "l": "l", "num": null}, {"r": 13, "c": 5, "l": "e", "num": null}, {"r": 10, "c": 9, "l": "l", "num": null}, {"r": 10, "c": 10, "l": "e", "num": null}, {"r": 10, "c": 11, "l": "e", "num": null}, {"r": 10, "c": 12, "l": "ë", "num": null}, {"r": 10, "c": 13, "l": "n", "num": null}], "woorden": [{"woord": "snowboarden", "r": 7, "c": 2, "richting": "h", "cel": 6, "omschrijving": "Op één plank van de berg af."}, {"woord": "langlaufen", "r": 5, "c": 3, "richting": "v", "cel": 4, "omschrijving": "Skiën op een vlakke route met smalle latten."}, {"woord": "schaatsen", "r": 4, "c": 8, "richting": "v", "cel": 3, "omschrijving": "Op ijzers over het ijs glijden."}, {"woord": "ijshockey", "r": 0, "c": 11, "richting": "v", "cel": 2, "omschrijving": "Met een stick een puck in het doel slaan."}, {"woord": "bobsleeën", "r": 5, "c": 6, "richting": "v", "cel": 5, "omschrijving": "Met een team in een snelle slee door een ijshal."}, {"woord": "snowkiten", "r": 0, "c": 6, "richting": "h", "cel": 1, "omschrijving": "Je laten trekken door een vlieger op sneeuw."}, {"woord": "rodelen", "r": 13, "c": 0, "richting": "h", "cel": 8, "omschrijving": "Op je rug van een baan met een kleine slee."}, {"woord": "sleeën", "r": 10, "c": 8, "richting": "h", "cel": 7, "omschrijving": "Van een heuvel glijden op een slee."}]};

  var klaar, begin, invoer, vakken;
  var kop = maak("p", "klein", "");
  var bord = document.createElement("div");
  bord.style.display = "grid";
  bord.style.gridTemplateColumns = "repeat(" + D.breedte + ", 32px)";
  bord.style.gap = "2px";
  var lijst = maak("div", "klein", "");
  var knop = maak("button", "knopje", "Nakijken"); knop.type = "button";
  knop.addEventListener("click", nakijken);
  vlak.appendChild(kop); vlak.appendChild(bord); vlak.appendChild(knop); vlak.appendChild(lijst);
  function nieuw() { klaar = false; begin = Date.now(); invoer = {}; vakken = {}; Speelhal.bezig(0); teken(); }
  function teken() {
    kop.textContent = "Kruiswoordpuzzel \u2014 vul alle woorden in";
    bord.innerHTML = "";
    var kaart = {};
    D.cellen.forEach(function (cel) { kaart[cel.r + "," + cel.c] = cel; });
    for (var r = 0; r < D.hoogte; r++) for (var c = 0; c < D.breedte; c++) {
      var cel = kaart[r + "," + c];
      if (!cel) { var blok = document.createElement("div"); blok.style.width = "32px"; blok.style.height = "32px"; bord.appendChild(blok); continue; }
      var w = document.createElement("div");
      w.style.position = "relative";
      var inp = document.createElement("input");
      inp.maxLength = 1;
      inp.style.cssText = "width:30px;height:30px;text-align:center;font-size:1rem;text-transform:uppercase;border:1px solid #cbd5e1;border-radius:5px;background:#fff";
      (function (key) { inp.addEventListener("input", function () { invoer[key] = inp.value.toUpperCase(); }); })(r + "," + c);
      vakken[r + "," + c] = inp;
      w.appendChild(inp);
      if (cel.num) {
        var n = maak("span", "", String(cel.num));
        n.style.cssText = "position:absolute;top:-2px;left:2px;font-size:0.58rem;color:#64748b";
        w.appendChild(n);
      }
      bord.appendChild(w);
    }
    lijst.innerHTML = "";
    D.woorden.forEach(function (w) {
      var p = maak("p", "", (w.richting === "h" ? "Horizontaal " : "Verticaal ") + w.cel + ": " + w.omschrijving);
      p.style.margin = "1px 0";
      lijst.appendChild(p);
    });
  }
  function nakijken() {
    if (klaar) return;
    var fout = 0;
    D.cellen.forEach(function (cel) {
      var key = cel.r + "," + cel.c, v = (invoer[key] || "").toUpperCase();
      if (v === cel.l) vakken[key].style.background = "#bbf7d0";
      else { vakken[key].style.background = "#fecaca"; fout++; }
    });
    kop.textContent = fout ? "Nog " + fout + " vakjes goed te maken" : "Alles goed!";
    if (!fout) einde();
  }
  function einde() { klaar = true; Speelhal.klaar({ score: 0, tijdMs: Date.now() - begin, gewonnen: true, detail: "kruiswoord opgelost in " + Math.round((Date.now() - begin) / 1000) + " s" }); }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
