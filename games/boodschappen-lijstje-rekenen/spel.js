// Boodschappen: reken uit wat het mandje bij elkaar kost.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ARTIKELEN = [["appel",35],["brood",189],["melk",119],["kaas",425],["eieren",245],["tomaat",59],
                   ["banaan",29],["yoghurt",95],["pasta",129],["sap",199],["boter",215],["rijst",165]];
  var AANTAL = 6, n = 0, goed = 0, mandje, totaal;
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);
  var lijst = document.createElement("p");
  lijst.style.cssText = "font-size:1.05rem;line-height:1.6;";
  vlak.appendChild(lijst);
  var grid = document.createElement("div");
  grid.className = "grid";
  grid.style.gridTemplateColumns = "repeat(2, 150px)";
  grid.style.gap = "10px";
  grid.style.justifyContent = "center";
  vlak.appendChild(grid);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function euro(c) { return "euro " + (c / 100).toFixed(2).replace(".", ","); }

  function nieuweVraag() {
    var kies = schud(ARTIKELEN.slice()).slice(0, 3);
    mandje = kies.map(function (a) { return { naam: a[0], prijs: a[1], aantal: 1 + Math.floor(Math.random() * 3) }; });
    totaal = mandje.reduce(function (s, m) { return s + m.prijs * m.aantal; }, 0);
  }

  function nieuw() { n = 0; goed = 0; speelhalBegin(); }
  function speelhalBegin() { Speelhal.bezig(0); nieuweVraag(); teken(); }

  function teken() {
    klad.textContent = "Vraag " + (n + 1) + " van " + AANTAL + ": wat kost dit mandje bij elkaar?";
    lijst.innerHTML = mandje.map(function (m) {
      return m.aantal + "x " + m.naam + " (" + euro(m.prijs) + ")";
    }).join("<br>");
    grid.innerHTML = "";
    var opties = [totaal];
    while (opties.length < 4) { var v = totaal + (Math.floor(Math.random() * 9) - 4) * 25; if (v > 0 && opties.indexOf(v) < 0) opties.push(v); if (opties.length > 9) break; }
    while (opties.length < 4) opties.push(opties[opties.length - 1] + 25);
    schud(opties).forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje"; b.textContent = euro(o);
      b.style.cssText = "height:50px;font-size:0.95rem;";
      b.addEventListener("click", function () { kies(o); });
      grid.appendChild(b);
    });
  }

  function kies(o) {
    if (o === totaal) goed++;
    n++;
    Speelhal.bezig(goed * 100);
    if (n >= AANTAL) { Speelhal.klaar({ score: goed * 100, gewonnen: goed === AANTAL, detail: goed + " van " + AANTAL + " goed" }); return; }
    nieuweVraag(); teken();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
