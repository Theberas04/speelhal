// Schaakpuzzel: kies de beste zet in de stelling. Het offer
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var POS = [["e1", "wK"], ["e8", "bK"], ["d1", "wQ"], ["c3", "wB"], ["f6", "wN"], ["f7", "bP"], ["g7", "bP"], ["h7", "bP"], ["g8", "bR"]];
  var VRAAG = "Wit offert materiaal voor een beslissende aanval. Welke zet?";
  var OPTIES = ["Pf6xh7", "Lc3xf7+", "Dd1-h5", "Pf6-e8"];
  var JUIST = 1;
  var UITLEG = "De loper slaat op f7 en breekt de koningsstelling open.";
  var AANZET = "wit";
  var klaar = false, beginTijd = Date.now();
  var sch = document.createElement("div");
  sch.style.cssText = "display:flex;gap:18px;flex-wrap:wrap;justify-content:center;align-items:flex-start";
  vlak.appendChild(sch);
  var borden = document.createElement("div");
  borden.className = "grid";
  borden.style.gridTemplateColumns = "repeat(8, 42px)";
  borden.style.gap = "1px";
  sch.appendChild(borden);
  var kant = document.createElement("div");
  kant.style.cssText = "max-width:290px;display:flex;flex-direction:column;gap:8px";
  sch.appendChild(kant);
  var meld = document.createElement("p");
  meld.className = "klad";
  vlak.appendChild(meld);
  var LETTER = { K: "K", Q: "D", R: "T", B: "L", N: "P", P: "P" };

  function teken() {
    borden.innerHTML = "";
    var kaart = {};
    POS.forEach(function (p) {
      var x = p[0].charCodeAt(0) - 97, y = 8 - parseInt(p[0].charAt(1), 10);
      kaart[y * 8 + x] = p[1];
    });
    for (var i = 0; i < 64; i++) {
      var x = i % 8, y = Math.floor(i / 8);
      var cel = document.createElement("div");
      cel.style.cssText = "width:42px;height:42px;display:grid;place-items:center;background:" + (((x + y) % 2) ? "#9aa3bd" : "#eef1f9");
      var code = kaart[i];
      if (code) {
        var wit = code.charAt(0) === "w";
        var chip = document.createElement("span");
        chip.textContent = LETTER[code.charAt(1)];
        chip.style.cssText = "width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:.95rem;" +
          "background:" + (wit ? "#ffffff" : "#1b1f2a") + ";color:" + (wit ? "#1b1f2a" : "#ffffff") + ";border:1px solid #64748b";
        cel.appendChild(chip);
      }
      borden.appendChild(cel);
    }
  }

  function kies(i) {
    if (klaar) return;
    klaar = true;
    var goed = i === JUIST;
    meld.textContent = (goed ? "Goed! " : "Niet de beste zet. ") + UITLEG;
    Speelhal.klaar({ score: goed ? 100 : 0, tijdMs: Date.now() - beginTijd, zetten: 1, gewonnen: goed, detail: OPTIES[JUIST] + " is de zet" });
    teken();
  }

  function opbouw() {
    teken();
    var kop = document.createElement("div");
    kop.style.cssText = "font-weight:600";
    kop.textContent = VRAAG + " (" + (AANZET === "wit" ? "wit" : "zwart") + " aan zet)";
    kant.appendChild(kop);
    OPTIES.forEach(function (opt, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje klein";
      b.style.textAlign = "left";
      b.textContent = (i + 1) + ". " + opt;
      b.addEventListener("click", function () { kies(i); });
      kant.appendChild(b);
    });
    meld.textContent = "Kies de zet die wint of de beste verdediging is.";
  }

  window.spelOpnieuw = function () { location.reload(); };
  opbouw();
})();