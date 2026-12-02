// Kalender-rekenen: hoeveel dagen zitten er tussen twee datums?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var MAANDEN = ["januari","februari","maart","april","mei","juni","juli","augustus","september","oktober","november","december"];
  var DAGEN = [31,28,31,30,31,30,31,31,30,31,30,31];
  var AANTAL = 6, n = 0, goed = 0, vraag;
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);
  var tekst = document.createElement("p");
  tekst.style.cssText = "font-size:1.1rem;line-height:1.6;";
  vlak.appendChild(tekst);
  var grid = document.createElement("div");
  grid.className = "grid";
  grid.style.gridTemplateColumns = "repeat(2, 120px)";
  grid.style.gap = "10px";
  grid.style.justifyContent = "center";
  vlak.appendChild(grid);

  function datum(m, d) { return Date.UTC(2026, m, d); }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuwVraag() {
    var m1 = Math.floor(Math.random() * 12), d1 = 1 + Math.floor(Math.random() * 20);
    var m2 = m1 + 1 + Math.floor(Math.random() * (11 - m1)), d2 = 5 + Math.floor(Math.random() * 20);
    if (m2 >= 12) m2 = 11;
    var dagen = Math.round((datum(m2, d2) - datum(m1, d1)) / 86400000);
    if (dagen <= 0) { dagen = 30; m2 = m1 + 1; }
    vraag = { m1: m1, d1: d1, m2: m2, d2: d2, antwoord: dagen };
  }

  function nieuw() { n = 0; goed = 0; nieuwVraag(); Speelhal.bezig(0); teken(); }

  function teken() {
    klad.textContent = "Vraag " + (n + 1) + " van " + AANTAL + ": hoeveel dagen zitten ertussen?";
    tekst.innerHTML = "Van " + vraag.d1 + " " + MAANDEN[vraag.m1] + "<br>tot " + vraag.d2 + " " + MAANDEN[vraag.m2] + ".";
    grid.innerHTML = "";
    var opties = [vraag.antwoord];
    while (opties.length < 4) { var v = vraag.antwoord + (Math.floor(Math.random() * 13) - 6); if (v > 0 && opties.indexOf(v) < 0) opties.push(v); }
    schud(opties).forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje"; b.textContent = o + " dagen";
      b.style.cssText = "height:50px;font-size:0.95rem;";
      b.addEventListener("click", function () { kies(o); });
      grid.appendChild(b);
    });
  }

  function kies(o) {
    if (o === vraag.antwoord) goed++;
    n++;
    Speelhal.bezig(goed * 100);
    if (n >= AANTAL) { Speelhal.klaar({ score: goed * 100, gewonnen: goed === AANTAL, detail: goed + " van " + AANTAL + " goed" }); return; }
    nieuwVraag(); teken();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
