// Kruiswoordpuzzel: vul de woorden in met de aanwijzingen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var D = {"H": 7, "B": 11, "mask": [[0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0], [0, 1, 0, 0, 1, 0, 1, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], [0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0], [0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0], [0, 0, 0, 0, 1, 1, 1, 1, 0, 1, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0]], "opl": [["", "B", "", "", "", "", "M", "", "", "", ""], ["", "L", "", "", "R", "", "I", "", "", "", ""], ["P", "A", "D", "D", "E", "N", "S", "T", "O", "E", "L"], ["", "D", "", "", "G", "", "T", "", "", "I", ""], ["", "", "", "", "E", "", "", "", "", "K", ""], ["", "", "", "", "N", "O", "O", "T", "", "E", ""], ["", "", "", "", "", "", "", "", "", "L", ""]], "woorden": [{"woord": "PADDENSTOEL", "r": 2, "c": 0, "dir": "H", "clue": "Zwam met een hoed, groeit in het bos"}, {"woord": "REGEN", "r": 1, "c": 4, "dir": "V", "clue": "Water dat uit de wolken valt"}, {"woord": "EIKEL", "r": 2, "c": 9, "dir": "V", "clue": "Vrucht van de eik"}, {"woord": "BLAD", "r": 0, "c": 1, "dir": "V", "clue": "Deel van een boom dat in de herfst valt"}, {"woord": "MIST", "r": 0, "c": 6, "dir": "V", "clue": "Wazig weer in de herfst"}, {"woord": "NOOT", "r": 5, "c": 4, "dir": "H", "clue": "Vrucht van een boom, zoals een eikel"}]};
  var CEL = Math.max(18, Math.min(34, Math.floor((Math.min(window.innerWidth || 360, 720) - 60) / D.B)));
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
    klaar = false; start = Date.now(); invoer = []; Speelhal.bezig(0); rooster.innerHTML = "";
    for (var r = 0; r < D.H; r++) for (var c = 0; c < D.B; c++) {
      if (!D.mask[r][c]) {
        var blok = document.createElement("div");
        blok.style.cssText = "width:" + CEL + "px;height:" + CEL + "px;background:#2b3550;border-radius:5px;";
        rooster.appendChild(blok);
      } else {
        var i = document.createElement("input"); i.type = "text"; i.maxLength = 1; i.autocomplete = "off";
        i.style.cssText = "width:" + CEL + "px;height:" + CEL + "px;font-size:1.05rem;font-weight:700;text-align:center;text-transform:uppercase;border:1px solid #cbd2e0;border-radius:5px;padding:0;";
        invoer.push({ r: r, c: c, el: i }); rooster.appendChild(i);
      }
    }
    aanwijzingen.innerHTML = "";
    [["Horizontaal", "H"], ["Verticaal", "V"]].forEach(function (paren) {
      var groep = D.woorden.filter(function (w) { return w.dir === paren[1]; });
      if (!groep.length) return;
      var blok = document.createElement("p"); blok.style.margin = "6px 0";
      blok.textContent = paren[0] + ": " + groep.map(function (w) { return w.woord.length + " letters - " + w.clue; }).join("; ");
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
    if (goed === totaal) { klaar = true; Speelhal.klaar({ tijdMs: Date.now() - start, zetten: totaal - goed, gewonnen: true, detail: "kruiswoord helemaal goed" }); }
    else kop.textContent = goed + " van " + totaal + " letters goed. Vul de rode vakjes opnieuw.";
  });
  window.spelOpnieuw = nieuw;
  nieuw();
})();