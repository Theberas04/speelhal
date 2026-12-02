// Wat hoort er niet bij: kies het woord dat niet in het rijtje van feest en taart past.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [[["taart", "slinger", "ballon", "soep"], 3], [["kaars", "limonade", "slagroom", "tandpasta"], 3], [["cadeau", "uitnodiging", "traktatie", "autoband"], 3], [["confetti", "slingers", "ballonnen", "rekeningen"], 3], [["feesthoed", "taart", "kaarsjes", "schoonmaakmiddel"], 3], [["jarig", "feest", "verjaardag", "huiswerk"], 3], [["tafel", "stoel", "bord", "onderzeeer"], 3], [["snoep", "taart", "limonade", "zeep"], 3]];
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
