// Wat hoort er niet bij: kies het woord dat niet in het rijtje past.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [[["voetbal", "handbal", "basketbal", "schaken"], 3], [["tennis", "badminton", "tafeltennis", "zwemmen"], 3], [["hardlopen", "marathon", "wandelen", "darten"], 3], [["zwemmen", "duiken", "waterpolo", "boksen"], 3], [["schaatsen", "skien", "snowboarden", "golfen"], 3], [["boksen", "judo", "karate", "biljarten"], 3], [["fietsen", "wielrennen", "mountainbiken", "roeien"], 3], [["hockey", "korfbal", "voetbal", "schaatsen"], 3]];
  var n = 0, goed = 0;
  var kop = document.createElement("p");
  kop.className = "klad";
  vlak.appendChild(kop);
  var grid = document.createElement("div");
  grid.className = "grid";
  grid.style.gridTemplateColumns = "repeat(2, 150px)";
  grid.style.gap = "10px";
  vlak.appendChild(grid);

  function nieuw() { n = 0; goed = 0; Speelhal.bezig(0); teken(); }

  function teken() {
    if (n >= VRAGEN.length) { eindig(); return; }
    var v = VRAGEN[n];
    kop.textContent = "Vraag " + (n + 1) + " van " + VRAGEN.length + ": welk woord hoort er niet bij?";
    grid.innerHTML = "";
    v[0].forEach(function (w, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.style.cssText = "height:56px;font-size:1rem;";
      b.textContent = w;
      b.addEventListener("click", function () { kies(i); });
      grid.appendChild(b);
    });
  }

  function kies(i) {
    var v = VRAGEN[n];
    if (i === v[1]) { goed++; }
    n++;
    Speelhal.bezig(goed * 100);
    teken();
  }

  function eindig() {
    Speelhal.klaar({ score: goed * 100, zetten: VRAGEN.length, gewonnen: goed === VRAGEN.length,
      detail: goed + " van " + VRAGEN.length + " goed" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
