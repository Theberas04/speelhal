// Wat hoort er niet bij: kies het woord dat niet in het rijtje van balsporten past.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [[["voetbal", "handbal", "basketbal", "schaken"], 3], [["tennis", "badminton", "tafeltennis", "zwemmen"], 3], [["honkbal", "korfbal", "golf", "zwemmen"], 3], [["basketbal", "volleybal", "waterpolo", "schaatsen"], 3], [["squash", "bowling", "cricket", "turnen"], 3], [["keeper", "doelpunt", "scheidsrechter", "zwembad"], 3], [["racket", "bal", "net", "fiets"], 3], [["golf", "bowling", "darten", "zwemmen"], 3]];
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
