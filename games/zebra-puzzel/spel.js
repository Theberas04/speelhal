// Zebra-puzzel: wie woont waar? Vul de tabel zó in dat alle aanwijzingen kloppen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var HUIZEN = 5;
  var KAT = [{"kop": "Land", "opties": ["Noor", "Deen", "Nederlander", "Duitser", "Zweed"], "oplossing": ["Noor", "Deen", "Nederlander", "Duitser", "Zweed"]}, {"kop": "Kleur", "opties": ["geel", "blauw", "rood", "wit", "groen"], "oplossing": ["geel", "blauw", "rood", "wit", "groen"]}, {"kop": "Drank", "opties": ["water", "thee", "melk", "koffie", "bier"], "oplossing": ["water", "thee", "melk", "koffie", "bier"]}];
  var AANWIJZINGEN = ["De Noor woont in het eerste huis.", "Het blauwe huis is het tweede huis.", "Het groene huis staat direct rechts van het witte huis.", "De Nederlander woont in het rode huis.", "De Duitser drinkt koffie.", "De Duitser woont naast het groene huis.", "De Zweed drinkt bier.", "De Zweed woont in het laatste huis.", "De Deen drinkt thee.", "In het middelste huis wordt melk gedronken."];
  var keuze = [], zetten, klaar;

  var sch = document.createElement("div");
  sch.style.cssText = "display:flex;flex-direction:column;gap:10px;max-width:720px;align-items:center";
  vlak.appendChild(sch);
  var bord = document.createElement("div");
  bord.className = "grid";
  bord.style.gridTemplateColumns = "auto repeat(" + KAT.length + ", 118px)";
  bord.style.gap = "6px";
  var lijst = document.createElement("ul");
  lijst.style.cssText = "text-align:left;max-width:600px;font-size:.9rem;color:#3a4152;margin:0;padding-left:1.2rem";
  var meld = document.createElement("p");
  meld.className = "klad";
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Controleer";
  sch.appendChild(bord); sch.appendChild(lijst); sch.appendChild(knop); sch.appendChild(meld);

  function nieuw() {
    keuze = [];
    for (var i = 0; i < HUIZEN * KAT.length; i++) keuze.push("");
    zetten = 0; klaar = false;
    meld.textContent = "Vul elke cel in en druk op Controleer.";
    lijst.innerHTML = "";
    AANWIJZINGEN.forEach(function (a) {
      var li = document.createElement("li"); li.textContent = a; lijst.appendChild(li);
    });
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    bord.innerHTML = "";
    var leeg = document.createElement("b"); leeg.textContent = ""; bord.appendChild(leeg);
    KAT.forEach(function (k) { var c = document.createElement("b"); c.textContent = k.kop; bord.appendChild(c); });
    for (var h = 0; h < HUIZEN; h++) {
      var vak = document.createElement("b"); vak.style.alignSelf = "center"; vak.textContent = "Huis " + (h + 1);
      bord.appendChild(vak);
      for (var c = 0; c < KAT.length; c++) {
        var sel = document.createElement("select");
        sel.className = "knopje klein";
        sel.style.cssText = "padding:.25rem;aspect-ratio:auto;width:118px";
        var niets = document.createElement("option"); niets.value = ""; niets.textContent = "\u2026";
        sel.appendChild(niets);
        (function (kolom) {
          KAT[kolom].opties.forEach(function (o) {
            var op = document.createElement("option"); op.value = o; op.textContent = o; sel.appendChild(op);
          });
        })(c);
        var idx = h * KAT.length + c;
        sel.value = keuze[idx];
        (function (i) {
          sel.addEventListener("change", function () {
            keuze[i] = sel.value; zetten++; Speelhal.bezig(zetten);
          });
        })(idx);
        bord.appendChild(sel);
      }
    }
  }

  function kijk() {
    if (klaar) return;
    for (var i = 0; i < keuze.length; i++) {
      if (keuze[i] === "") { meld.textContent = "Nog niet alles is ingevuld."; return; }
    }
    var goed = true;
    for (var c = 0; c < KAT.length; c++) {
      for (var h = 0; h < HUIZEN; h++) {
        if (keuze[h * KAT.length + c] !== KAT[c].oplossing[h]) goed = false;
      }
    }
    if (goed) {
      klaar = true;
      meld.textContent = "Alles klopt!";
      Speelhal.klaar({ score: zetten, zetten: zetten, gewonnen: true, detail: zetten + " zetten" });
    } else {
      meld.textContent = "Nog niet alles klopt; kijk de aanwijzingen na.";
    }
  }
  knop.addEventListener("click", kijk);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
