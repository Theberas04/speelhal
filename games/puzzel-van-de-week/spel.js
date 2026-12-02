// Puzzel van de week: elke week dezelfde grote puzzel.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RAADSELS = [
    { v: "Een boer heeft 17 schapen. Alle op twee na gaan dood. Hoeveel blijven er over?", o: ["15", "17", "2", "0"], j: 2, u: "Op twee na betekent: er blijven twee over." },
    { v: "Wat is zwaarder: een kilo veren of een kilo lood?", o: ["Veren", "Lood", "Even zwaar", "Dat kun je niet wegen"], j: 2, u: "Een kilo is een kilo." },
    { v: "Een slak klimt 3 meter per dag en glijdt 's nachts 2 meter terug in een put van 10 meter. Hoeveel dagen?", o: ["8", "10", "5", "12"], j: 0, u: "Na acht dagen is de rand bereikt." },
    { v: "Hoeveel keer kunt u 1 van 25 aftrekken?", o: ["25", "1", "24", "Oneindig"], j: 1, u: "Daarna is het geen 25 meer." },
    { v: "Vader en zoon zijn samen 60 jaar. Vader is 4 keer zo oud. Hoe oud is de zoon?", o: ["12", "15", "20", "30"], j: 0, u: "Samen 5 delen van 12 jaar." },
    { v: "Wat heeft een hoofd zonder haar, een bed zonder matras?", o: ["Een speld", "Een lucifer", "Een brief", "Een ui"], j: 1, u: "Een lucifer heeft een kop en een bed." },
    { v: "Een poortwachter zegt: mijn eerste is het einde van alles. Wat is het?", o: ["De letter T", "De letter E", "De letter N", "De letter G"], j: 0, u: "Alles eindigt op de t." },
    { v: "Als drie katten drie muizen in drie minuten vangen, hoeveel katten vangen dan honderd muizen in honderd minuten?", o: ["3", "100", "9", "33"], j: 0, u: "Drie katten blijven drie katten." }
  ];
  var raadsel, klaar, beginTijd;
  var sch = document.createElement("div");
  sch.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:560px";
  vlak.appendChild(sch);
  var meld = document.createElement("p"); meld.className = "klad";
  vlak.appendChild(meld);

  function isoWeek(d) {
    var t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    var dn = t.getUTCDay() || 7;
    t.setUTCDate(t.getUTCDate() + 4 - dn);
    var y0 = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
    return Math.ceil(((t - y0) / 86400000 + 1) / 7);
  }
  function nieuw() {
    var d = new Date();
    var zaad = d.getFullYear() * 100 + isoWeek(d);
    raadsel = RAADSELS[zaad % RAADSELS.length];
    klaar = false; beginTijd = Date.now();
    sch.innerHTML = "";
    var kop = document.createElement("div"); kop.style.fontWeight = "700";
    kop.textContent = "Puzzel van week " + isoWeek(d) + " (" + d.getFullYear() + ")";
    sch.appendChild(kop);
    var vr = document.createElement("div"); vr.textContent = raadsel.v; vr.style.fontSize = "1.05rem";
    sch.appendChild(vr);
    raadsel.o.forEach(function (opt, i) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein"; b.textContent = opt;
      b.addEventListener("click", function () { kies(i); });
      sch.appendChild(b);
    });
    meld.textContent = "Dezelfde puzzel de hele week.";
    Speelhal.bezig(0);
  }
  function kies(i) {
    if (klaar) return;
    klaar = true;
    var goed = i === raadsel.j;
    meld.textContent = (goed ? "Goed! " : "Helaas. ") + raadsel.u;
    Speelhal.klaar({ score: goed ? 100 : 0, tijdMs: Date.now() - beginTijd, gewonnen: goed, detail: "weekpuzzel" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();