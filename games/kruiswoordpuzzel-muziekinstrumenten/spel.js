// Kruiswoordpuzzel: muziekinstrumenten — een spel in de Speelhal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  function maak(tag, klas, tekst) { var e = document.createElement(tag); if (klas) e.className = klas; if (tekst != null) e.textContent = tekst; return e; }
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function kies(a) { return a[Math.floor(Math.random() * a.length)]; }
  var D = {"breedte": 12, "hoogte": 12, "cellen": [{"r": 5, "c": 2, "l": "d", "num": 7}, {"r": 5, "c": 3, "l": "w", "num": null}, {"r": 5, "c": 4, "l": "a", "num": null}, {"r": 5, "c": 5, "l": "r", "num": null}, {"r": 5, "c": 6, "l": "s", "num": null}, {"r": 5, "c": 7, "l": "f", "num": null}, {"r": 5, "c": 8, "l": "l", "num": null}, {"r": 5, "c": 9, "l": "u", "num": null}, {"r": 5, "c": 10, "l": "i", "num": null}, {"r": 5, "c": 11, "l": "t", "num": null}, {"r": 0, "c": 2, "l": "a", "num": 2}, {"r": 1, "c": 2, "l": "c", "num": null}, {"r": 2, "c": 2, "l": "c", "num": null}, {"r": 3, "c": 2, "l": "o", "num": null}, {"r": 4, "c": 2, "l": "r", "num": null}, {"r": 6, "c": 2, "l": "e", "num": null}, {"r": 7, "c": 2, "l": "o", "num": null}, {"r": 8, "c": 2, "l": "n", "num": null}, {"r": 4, "c": 5, "l": "d", "num": 6}, {"r": 6, "c": 5, "l": "u", "num": null}, {"r": 7, "c": 5, "l": "m", "num": null}, {"r": 8, "c": 5, "l": "s", "num": null}, {"r": 9, "c": 5, "l": "t", "num": null}, {"r": 10, "c": 5, "l": "e", "num": null}, {"r": 11, "c": 5, "l": "l", "num": null}, {"r": 1, "c": 7, "l": "s", "num": 3}, {"r": 2, "c": 7, "l": "a", "num": null}, {"r": 3, "c": 7, "l": "x", "num": null}, {"r": 4, "c": 7, "l": "o", "num": null}, {"r": 6, "c": 7, "l": "o", "num": null}, {"r": 7, "c": 7, "l": "o", "num": null}, {"r": 8, "c": 7, "l": "n", "num": null}, {"r": 1, "c": 10, "l": "k", "num": 4}, {"r": 2, "c": 10, "l": "l", "num": null}, {"r": 3, "c": 10, "l": "a", "num": null}, {"r": 4, "c": 10, "l": "r", "num": null}, {"r": 6, "c": 10, "l": "n", "num": null}, {"r": 7, "c": 10, "l": "e", "num": null}, {"r": 8, "c": 10, "l": "t", "num": null}, {"r": 11, "c": 3, "l": "x", "num": 8}, {"r": 11, "c": 4, "l": "y", "num": null}, {"r": 11, "c": 6, "l": "o", "num": null}, {"r": 11, "c": 7, "l": "f", "num": null}, {"r": 11, "c": 8, "l": "o", "num": null}, {"r": 11, "c": 9, "l": "o", "num": null}, {"r": 11, "c": 10, "l": "n", "num": null}, {"r": 0, "c": 0, "l": "p", "num": 1}, {"r": 0, "c": 1, "l": "i", "num": null}, {"r": 0, "c": 3, "l": "n", "num": null}, {"r": 0, "c": 4, "l": "o", "num": null}, {"r": 3, "c": 0, "l": "v", "num": 5}, {"r": 3, "c": 1, "l": "i", "num": null}, {"r": 3, "c": 3, "l": "o", "num": null}, {"r": 3, "c": 4, "l": "l", "num": null}], "woorden": [{"woord": "dwarsfluit", "r": 5, "c": 2, "richting": "h", "cel": 7, "omschrijving": "Lange zilveren buis waar je over blaast."}, {"woord": "accordeon", "r": 0, "c": 2, "richting": "v", "cel": 2, "omschrijving": "Met een balg die je duwt en trekt."}, {"woord": "drumstel", "r": 4, "c": 5, "richting": "v", "cel": 6, "omschrijving": "Trommels en bekkens waar je op slaat."}, {"woord": "saxofoon", "r": 1, "c": 7, "richting": "v", "cel": 3, "omschrijving": "Koperen blaasinstrument met één rietje."}, {"woord": "klarinet", "r": 1, "c": 10, "richting": "v", "cel": 4, "omschrijving": "Zwarte houten buis met een rietje."}, {"woord": "xylofoon", "r": 11, "c": 3, "richting": "h", "cel": 8, "omschrijving": "Houten staafjes waar je met stokjes op slaat."}, {"woord": "piano", "r": 0, "c": 0, "richting": "h", "cel": 1, "omschrijving": "Toetsen in zwart en wit; hamertjes raken de snaren."}, {"woord": "viool", "r": 3, "c": 0, "richting": "h", "cel": 5, "omschrijving": "Klein strijkinstrument dat je onder je kin houdt."}]};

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
