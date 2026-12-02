(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RANK = ["", "A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
  var kaarten = [], open = [], bezig = false, gevonden = 0, zetten = 0, klaar = false, begintijd = 0, run = 0;

  var kop = document.createElement("p");
  kop.className = "klad";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(4, minmax(58px, 84px))";
  rooster.style.gap = "10px";
  vlak.appendChild(kop);
  vlak.appendChild(rooster);

  function nieuw() {
    run++;
    var ranks = [1, 2, 3, 4, 5, 6];
    kaarten = ranks.concat(ranks).map(function (r) { return { rank: r, open: false, weg: false }; });
    kaarten.sort(function () { return Math.random() - 0.5; });
    open = []; bezig = false; gevonden = 0; zetten = 0; klaar = false; begintijd = Date.now();
    Speelhal.bezig(0);
    teken();
  }

  function draai(i) {
    if (klaar || bezig) return;
    var k = kaarten[i];
    if (k.weg || k.open) return;
    var mijn = run;
    k.open = true; open.push(i); teken();
    if (open.length === 2) {
      zetten++;
      Speelhal.bezig(zetten);
      var a = kaarten[open[0]], b = kaarten[open[1]];
      bezig = true;
      if (a.rank === b.rank) {
        setTimeout(function () {
          if (mijn !== run) return;
          a.weg = true; b.weg = true; gevonden++; bezig = false; open = []; teken();
          if (gevonden === 6) einde();
        }, 320);
      } else {
        setTimeout(function () {
          if (mijn !== run) return;
          a.open = false; b.open = false; bezig = false; open = []; teken();
        }, 720);
      }
    }
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({
      score: 0, tijdMs: Date.now() - begintijd, zetten: zetten, gewonnen: true,
      detail: "alle kaartparen in " + zetten + " zetten"
    });
  }

  function teken() {
    rooster.innerHTML = "";
    kaarten.forEach(function (k, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      b.style.cssText = "min-height:70px;aspect-ratio:1;font-size:1.3rem;font-weight:700;padding:0;";
      if (k.weg) { b.style.visibility = "hidden"; }
      else if (k.open) { b.textContent = RANK[k.rank]; b.style.background = "#eef1f9"; b.style.color = "#1b1f2a"; }
      else { b.style.background = "#2563eb"; }
      b.addEventListener("click", function () { draai(i); });
      rooster.appendChild(b);
    });
    kop.textContent = "Zoek tweetallen van hetzelfde cijfer. Zetten: " + zetten + ", paren: " + gevonden + "/6";
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
