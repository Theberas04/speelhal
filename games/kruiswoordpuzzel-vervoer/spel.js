(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RASTER = ["#T######", "#R##BOOT", "#E##U###", "FIETS###", "#N#R####", "###AUTO#", "###M####"];
  var PLEKKEN = [{"rij": 3, "kol": 0, "richting": "recht", "woord": "FIETS", "omschrijving": "twee wielen met trappers"}, {"rij": 1, "kol": 4, "richting": "onder", "woord": "BUS", "omschrijving": "grote auto voor veel mensen"}, {"rij": 3, "kol": 3, "richting": "onder", "woord": "TRAM", "omschrijving": "rijdt op rails in de stad"}, {"rij": 0, "kol": 1, "richting": "onder", "woord": "TREIN", "omschrijving": "rijdt op rails"}, {"rij": 1, "kol": 4, "richting": "recht", "woord": "BOOT", "omschrijving": "vaart op het water"}, {"rij": 5, "kol": 3, "richting": "recht", "woord": "AUTO", "omschrijving": "vier wielen en een motor"}];
  var R = RASTER.length, C = RASTER[0].length;
  var klaar = false, begintijd = 0;

  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + C + ", minmax(26px, 34px))";
  rooster.style.gap = "2px";
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein";
  knop.textContent = "Controleer";
  knop.style.cssText = "margin:10px 0;min-height:46px;font-size:1.05rem;padding:.5rem 1.1rem;";
  var klad = document.createElement("p");
  klad.className = "klad";
  var lijst = document.createElement("ul");
  lijst.style.cssText = "font-size:.9rem;color:#6b7280;max-width:520px;";
  vlak.appendChild(kopTekst());
  vlak.appendChild(rooster);
  vlak.appendChild(knop);
  vlak.appendChild(klad);
  vlak.appendChild(lijst);

  function kopTekst() {
    var h = document.createElement("h2");
    h.style.cssText = "font-size:1.1rem;margin:.2rem 0;";
    h.textContent = "Vul de woorden over vervoer in.";
    return h;
  }

  var invoeren = [];

  function nieuw() {
    klaar = false; begintijd = Date.now();
    rooster.innerHTML = "";
    invoeren = [];
    for (var r = 0; r < R; r++) for (var c = 0; c < C; c++) {
      var ch = RASTER[r][c];
      if (ch === "#") {
        var blok = document.createElement("div");
        blok.style.cssText = "min-height:30px;background:#1b1f2a;border-radius:4px;";
        rooster.appendChild(blok);
      } else {
        var vak = document.createElement("input");
        vak.type = "text";
        vak.maxLength = 1;
        vak.setAttribute("autocapitalize", "characters");
        vak.style.cssText = "min-height:30px;width:100%;text-align:center;text-transform:uppercase;font-weight:700;border:1px solid #e6e8f0;border-radius:4px;padding:0;";
        rooster.appendChild(vak);
        invoeren.push({ r: r, c: c, vak: vak });
      }
    }
    lijst.innerHTML = "";
    PLEKKEN.forEach(function (p) {
      var li = document.createElement("li");
      li.textContent = p.woord.length + " letters (" + p.richting + "): " + p.omschrijving;
      lijst.appendChild(li);
    });
    klad.textContent = "";
    Speelhal.bezig(0);
  }

  function controleer() {
    if (klaar) return;
    var goed = 0, totaal = 0;
    invoeren.forEach(function (v) {
      totaal++;
      var w = (v.vak.value || "").toUpperCase();
      var juist = RASTER[v.r][v.c];
      if (w === juist) { goed++; v.vak.style.background = "#d7f5e3"; v.vak.style.borderColor = "#0f9d58"; }
      else { v.vak.style.background = "#fde0e0"; v.vak.style.borderColor = "#c0272d"; }
    });
    Speelhal.bezig(Math.round(goed / totaal * 100));
    if (goed === totaal) einde();
    else klad.textContent = goed + " van " + totaal + " vakjes goed.";
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({
      score: 100, tijdMs: Date.now() - begintijd, zetten: PLEKKEN.length,
      gewonnen: true, detail: "de hele kruiswoordpuzzel goed"
    });
  }

  knop.addEventListener("click", controleer);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
