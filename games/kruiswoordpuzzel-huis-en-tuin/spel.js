// Kruiswoordpuzzel: vul de woorden uit het thema huis en tuin in het rooster.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var D = {"H": 11, "B": 8, "mask": [[0, 0, 0, 0, 0, 1, 0, 0], [0, 0, 0, 1, 0, 1, 0, 0], [0, 0, 0, 1, 0, 1, 0, 0], [0, 0, 1, 1, 1, 1, 1, 0], [0, 0, 0, 1, 0, 0, 1, 0], [0, 0, 0, 0, 0, 0, 1, 0], [0, 0, 0, 1, 1, 1, 1, 1], [0, 0, 1, 0, 1, 0, 1, 0], [0, 1, 1, 1, 1, 0, 0, 0], [0, 0, 1, 0, 1, 0, 0, 0], [1, 1, 1, 0, 0, 0, 0, 0]], "opl": [["", "", "", "", "", "D", "", ""], ["", "", "", "B", "", "E", "", ""], ["", "", "", "O", "", "U", "", ""], ["", "", "P", "O", "O", "R", "T", ""], ["", "", "", "M", "", "", "A", ""], ["", "", "", "", "", "", "F", ""], ["", "", "", "B", "L", "O", "E", "M"], ["", "", "B", "", "A", "", "L", ""], ["", "R", "A", "A", "M", "", "", ""], ["", "", "N", "", "P", "", "", ""], ["D", "A", "K", "", "", "", "", ""]], "woorden": [{"woord": "BLOEM", "r": 6, "c": 3, "dir": "H", "clue": "Kleurige plant, mooi in een vaas"}, {"woord": "TAFEL", "r": 3, "c": 6, "dir": "V", "clue": "Meubel om aan te eten"}, {"woord": "POORT", "r": 3, "c": 2, "dir": "H", "clue": "Toegang in de heg"}, {"woord": "DEUR", "r": 0, "c": 5, "dir": "V", "clue": "Daar ga je het huis door binnen"}, {"woord": "LAMP", "r": 6, "c": 4, "dir": "V", "clue": "Geeft licht in de kamer"}, {"woord": "RAAM", "r": 8, "c": 1, "dir": "H", "clue": "Glas in de muur om naar buiten te kijken"}, {"woord": "BANK", "r": 7, "c": 2, "dir": "V", "clue": "Zitmeubel voor twee of meer"}, {"woord": "BOOM", "r": 1, "c": 3, "dir": "V", "clue": "Groot met stam en bladeren"}, {"woord": "DAK", "r": 10, "c": 0, "dir": "H", "clue": "Zit bovenop het huis"}]};
  var invoer = [], klaar = false, start = Date.now();
  var kop = document.createElement("p"); kop.className = "vraag";
  kop.textContent = "Vul de woorden in met de aanwijzingen hieronder.";
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + D.B + ", 38px)"; rooster.style.gap = "3px"; rooster.style.justifyContent = "center";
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
        blok.style.cssText = "width:38px;height:38px;background:#2b3550;border-radius:5px;";
        rooster.appendChild(blok);
      } else {
        var i = document.createElement("input");
        i.type = "text"; i.maxLength = 1; i.autocomplete = "off";
        i.style.cssText = "width:38px;height:38px;font-size:1.1rem;font-weight:700;text-align:center;text-transform:uppercase;border:1px solid #cbd2e0;border-radius:5px;padding:0;";
        invoer.push({ r: r, c: c, el: i });
        rooster.appendChild(i);
      }
    }
    aanwijzingen.innerHTML = "";
    var h = D.woorden.filter(function (w) { return w.dir === "H"; });
    var v = D.woorden.filter(function (w) { return w.dir === "V"; });
    [["Horizontaal", h], ["Verticaal", v]].forEach(function (paren) {
      var blok = document.createElement("p");
      blok.style.margin = "6px 0";
      blok.innerHTML = "<b>" + paren[0] + ":</b> " + paren[1].map(function (w) {
        return w.woord.length + " letters \u2014 " + w.clue;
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
