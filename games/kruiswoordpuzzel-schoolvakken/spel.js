// Kruiswoordpuzzel: vul de woorden in met de aanwijzingen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var D = {"H": 10, "B": 12, "mask": [[0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 1, 1], [0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0], [0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0], [1, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 0], [1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0], [1, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 0], [1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0]], "opl": [["", "", "", "", "", "M", "", "D", "U", "I", "T", "S"], ["", "", "", "", "", "U", "", "I", "", "", "", ""], ["", "", "", "", "", "Z", "", "C", "", "", "", ""], ["T", "", "", "T", "", "I", "", "T", "", "", "", ""], ["A", "", "R", "E", "K", "E", "N", "E", "N", "", "", ""], ["A", "", "", "K", "", "K", "", "E", "", "", "", ""], ["L", "E", "Z", "E", "N", "", "", "", "", "", "", ""], ["", "", "", "N", "", "", "", "", "", "", "", ""], ["", "", "", "E", "", "", "", "", "", "", "", ""], ["F", "R", "A", "N", "S", "", "", "", "", "", "", ""]], "woorden": [{"woord": "REKENEN", "r": 4, "c": 2, "dir": "H", "clue": "Vak met sommen en getallen"}, {"woord": "TEKENEN", "r": 3, "c": 3, "dir": "V", "clue": "Vak waarin je tekeningen maakt"}, {"woord": "MUZIEK", "r": 0, "c": 5, "dir": "V", "clue": "Vak met zingen en instrumenten"}, {"woord": "DICTEE", "r": 0, "c": 7, "dir": "V", "clue": "Vak waarin je woorden opschrijft die worden voorgelezen"}, {"woord": "LEZEN", "r": 6, "c": 0, "dir": "H", "clue": "Vak waarin je teksten leest"}, {"woord": "FRANS", "r": 9, "c": 0, "dir": "H", "clue": "Vak met de taal van Frankrijk"}, {"woord": "DUITS", "r": 0, "c": 7, "dir": "H", "clue": "Vak met de taal van Duitsland"}, {"woord": "TAAL", "r": 3, "c": 0, "dir": "V", "clue": "Vak met woorden en grammatica"}]};
  var CEL = Math.max(18, Math.min(34, Math.floor((Math.min(window.innerWidth || 360, 760) - 60) / D.B)));
  var invoer = [], klaar = false, start = Date.now();
  var kop = document.createElement("p"); kop.className = "vraag";
  kop.textContent = "Vul de woorden in met de aanwijzingen hieronder.";
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + D.B + ", " + CEL + "px)"; rooster.style.gap = "3px"; rooster.style.justifyContent = "center";
  var aanwijzingen = document.createElement("div");
  aanwijzingen.style.cssText = "max-width:520px;margin:12px auto 0;text-align:left;font-size:0.92rem;";
  var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje";
  knop.textContent = "Nakijken"; knop.style.marginTop = "12px";
  vlak.appendChild(kop); vlak.appendChild(rooster); vlak.appendChild(knop); vlak.appendChild(aanwijzingen);

  function nieuw() {
    klaar = false; start = Date.now(); invoer = []; Speelhal.bezig(0);
    rooster.innerHTML = "";
    for (var r = 0; r < D.H; r++) for (var c = 0; c < D.B; c++) {
      if (!D.mask[r][c]) {
        var blok = document.createElement("div");
        blok.style.cssText = "width:" + CEL + "px;height:" + CEL + "px;background:#2b3550;border-radius:5px;";
        rooster.appendChild(blok);
      } else {
        var i = document.createElement("input");
        i.type = "text"; i.maxLength = 1; i.autocomplete = "off";
        i.style.cssText = "width:" + CEL + "px;height:" + CEL + "px;font-size:1.05rem;font-weight:700;text-align:center;text-transform:uppercase;border:1px solid #cbd2e0;border-radius:5px;padding:0;";
        invoer.push({ r: r, c: c, el: i });
        rooster.appendChild(i);
      }
    }
    aanwijzingen.innerHTML = "";
    var h = D.woorden.filter(function (w) { return w.dir === "H"; });
    var v = D.woorden.filter(function (w) { return w.dir === "V"; });
    [["Horizontaal", h], ["Verticaal", v]].forEach(function (paren) {
      if (!paren[1].length) return;
      var blok = document.createElement("p");
      blok.style.margin = "6px 0";
      blok.textContent = paren[0] + ": " + paren[1].map(function (w) {
        return w.woord.length + " letters - " + w.clue;
      }).join("; ");
      aanwijzingen.appendChild(blok);
    });
  }
  knop.addEventListener("click", function () {
    if (klaar) return;
    var goed = 0, totaal = 0;
    invoer.forEach(function (v) {
      totaal++;
      var juist = String(v.el.value).toUpperCase() === D.opl[v.r][v.c];
      if (juist) goed++;
      v.el.style.background = juist ? "#d7f5e0" : "#fde0e0";
    });
    Speelhal.bezig(goed);
    if (goed === totaal) {
      klaar = true;
      Speelhal.klaar({ tijdMs: Date.now() - start, zetten: totaal - goed, gewonnen: true, detail: "kruiswoord helemaal goed" });
    } else kop.textContent = goed + " van " + totaal + " letters goed. Vul de rode vakjes opnieuw.";
  });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
