// Kruiswoordpuzzel: weer en seizoenen: Vul de woorden uit het thema weer en seizoenen in het rooster.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var D = {"H": 14, "B": 12, "mask": [[0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1], [0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0], [0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0], [0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0], [0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0], [0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0], [0, 0, 0, 1, 0, 0, 0, 1, 1, 1, 1, 0], [0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0], [0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0], [0, 1, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0], [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0], [0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0]], "opl": [["", "", "", "", "", "", "", "", "", "Z", "", ""], ["", "", "", "", "", "", "", "", "D", "O", "O", "I"], ["", "", "", "", "", "", "", "S", "", "M", "", ""], ["", "", "", "", "", "D", "O", "N", "D", "E", "R", ""], ["", "", "", "H", "", "", "", "E", "", "R", "", ""], ["", "", "", "E", "", "", "", "E", "", "", "", ""], ["", "P", "A", "R", "A", "P", "L", "U", "", "", "", ""], ["", "", "", "F", "", "", "", "W", "O", "L", "K", ""], ["", "M", "", "S", "", "", "", "", "", "", "", ""], ["W", "I", "N", "T", "E", "R", "", "", "", "", "", ""], ["", "S", "", "", "", "E", "", "", "", "", "", ""], ["", "T", "", "H", "A", "G", "E", "L", "", "", "", ""], ["", "", "", "", "", "E", "", "", "", "", "", ""], ["", "", "", "L", "E", "N", "T", "E", "", "", "", ""]], "woorden": [{"woord": "DOOI", "r": 1, "c": 8, "dir": "H", "clue": "als ijs weer water wordt"}, {"woord": "DONDER", "r": 3, "c": 5, "dir": "H", "clue": "knalt na de bliksem"}, {"woord": "PARAPLU", "r": 6, "c": 1, "dir": "H", "clue": "houd je droog in de regen"}, {"woord": "WOLK", "r": 7, "c": 7, "dir": "H", "clue": "drijft boven je aan de lucht"}, {"woord": "WINTER", "r": 9, "c": 0, "dir": "H", "clue": "koudste seizoen van het jaar"}, {"woord": "HAGEL", "r": 11, "c": 3, "dir": "H", "clue": "bevroren brokjes uit de lucht"}, {"woord": "LENTE", "r": 13, "c": 3, "dir": "H", "clue": "seizoen van bloesem en jonge dieren"}, {"woord": "ZOMER", "r": 0, "c": 9, "dir": "V", "clue": "warmste seizoen van het jaar"}, {"woord": "SNEEUW", "r": 2, "c": 7, "dir": "V", "clue": "valt in de winter, het is wit"}, {"woord": "HERFST", "r": 4, "c": 3, "dir": "V", "clue": "seizoen met vallende bladeren"}, {"woord": "MIST", "r": 8, "c": 1, "dir": "V", "clue": "wolken vlak bij de grond"}, {"woord": "REGEN", "r": 9, "c": 5, "dir": "V", "clue": "water dat uit de lucht valt"}]};
  var invoer = [], klaar = false, start = Date.now();
  var kop = document.createElement("p"); kop.className = "vraag";
  kop.textContent = "Vul de woorden in met de aanwijzingen hieronder.";
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + D.B + ", 34px)"; rooster.style.gap = "3px"; rooster.style.justifyContent = "center";
  var aanwijzingen = document.createElement("div");
  aanwijzingen.style.cssText = "max-width:520px;margin:12px auto 0;text-align:left;font-size:0.9rem;";
  var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje";
  knop.textContent = "Nakijken"; knop.style.marginTop = "12px";
  vlak.appendChild(kop); vlak.appendChild(rooster); vlak.appendChild(knop); vlak.appendChild(aanwijzingen);

  function nieuw() {
    klaar = false; start = Date.now(); invoer = []; Speelhal.bezig(0); rooster.innerHTML = "";
    for (var r = 0; r < D.H; r++) for (var c = 0; c < D.B; c++) {
      if (!D.mask[r][c]) {
        var blok = document.createElement("div");
        blok.style.cssText = "width:34px;height:34px;background:#2b3550;border-radius:5px;";
        rooster.appendChild(blok);
      } else {
        var i = document.createElement("input");
        i.type = "text"; i.maxLength = 1; i.autocomplete = "off";
        i.style.cssText = "width:34px;height:34px;font-size:1rem;font-weight:700;text-align:center;text-transform:uppercase;border:1px solid #cbd2e0;border-radius:5px;padding:0;";
        invoer.push({ r: r, c: c, el: i }); rooster.appendChild(i);
      }
    }
    aanwijzingen.innerHTML = "";
    var h = D.woorden.filter(function (w) { return w.dir === "H"; });
    var v = D.woorden.filter(function (w) { return w.dir === "V"; });
    [["Horizontaal", h], ["Verticaal", v]].forEach(function (paren) {
      var blok = document.createElement("p"); blok.style.margin = "6px 0";
      blok.innerHTML = "<b>" + paren[0] + ":</b> " + paren[1].map(function (w) { return w.woord.length + " letters \u2014 " + w.clue; }).join("; ");
      aanwijzingen.appendChild(blok);
    });
  }
  knop.addEventListener("click", function () {
    if (klaar) return;
    var goed = 0;
    invoer.forEach(function (v) {
      var juist = String(v.el.value).toUpperCase() === D.opl[v.r][v.c];
      if (juist) goed++;
      v.el.style.background = juist ? "#d7f5e0" : "#fde0e0";
    });
    Speelhal.bezig(goed);
    if (goed === invoer.length) {
      klaar = true;
      Speelhal.klaar({ tijdMs: Date.now() - start, zetten: invoer.length - goed, gewonnen: true, detail: "kruiswoord helemaal goed" });
    } else kop.textContent = goed + " van " + invoer.length + " letters goed. Vul de rode vakjes opnieuw.";
  });
  window.spelOpnieuw = nieuw; nieuw();
})();
