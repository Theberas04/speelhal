// Kruiswoordpuzzel: vul de woorden in met de aanwijzingen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var D = {"H": 10, "B": 9, "mask": [[0, 0, 0, 0, 0, 0, 1, 0, 0], [0, 0, 0, 0, 0, 1, 1, 1, 1], [0, 0, 1, 1, 1, 0, 1, 0, 0], [0, 0, 0, 0, 1, 0, 1, 0, 0], [0, 1, 1, 1, 1, 1, 1, 1, 0], [0, 1, 0, 0, 1, 0, 0, 0, 0], [0, 1, 0, 0, 1, 0, 0, 0, 0], [0, 1, 0, 0, 0, 0, 0, 0, 0], [1, 1, 1, 1, 0, 0, 0, 0, 0], [0, 1, 0, 0, 0, 0, 0, 0, 0]], "opl": [["", "", "", "", "", "", "V", "", ""], ["", "", "", "", "", "K", "O", "U", "D"], ["", "", "I", "J", "S", "", "R", "", ""], ["", "", "", "", "J", "", "S", "", ""], ["", "S", "C", "H", "A", "A", "T", "S", ""], ["", "N", "", "", "A", "", "", "", ""], ["", "E", "", "", "L", "", "", "", ""], ["", "E", "", "", "", "", "", "", ""], ["M", "U", "T", "S", "", "", "", "", ""], ["", "W", "", "", "", "", "", "", ""]], "woorden": [{"woord": "SCHAATS", "r": 4, "c": 1, "dir": "H", "clue": "IJzer onder je voet op het ijs"}, {"woord": "SNEEUW", "r": 4, "c": 1, "dir": "V", "clue": "Wit dat uit de lucht valt"}, {"woord": "SJAAL", "r": 2, "c": 4, "dir": "V", "clue": "Om je hals warm te houden"}, {"woord": "VORST", "r": 0, "c": 6, "dir": "V", "clue": "Weer met temperaturen onder nul"}, {"woord": "MUTS", "r": 8, "c": 0, "dir": "H", "clue": "Warme hoofddeksel"}, {"woord": "KOUD", "r": 1, "c": 5, "dir": "H", "clue": "Lage temperatuur"}, {"woord": "IJS", "r": 2, "c": 2, "dir": "H", "clue": "Bevroren water"}]};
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