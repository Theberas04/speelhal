(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["hagedis", "slang", "schildpad", "krokodil", "gekko", "python", "adder", "leguaan"];
  var KOLOMMEN = 4;
  var DONKER = false;
  var kaarten = [], openIdx = [], bezig = false, gevonden = 0, zetten = 0, klaar = false;
  var begintijd = 0, run = 0;

  var kop = document.createElement("p");
  kop.className = "klad";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + KOLOMMEN + ", minmax(58px, 92px))";
  rooster.style.gap = "10px";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(kop);
  vlak.appendChild(rooster);
  vlak.appendChild(klad);

  function nieuw() {
    run++;
    var paren = WOORDEN.slice();
    kaarten = paren.concat(paren);
    kaarten.sort(function () { return Math.random() - 0.5; });
    kaarten = kaarten.map(function (w) { return { woord: w, open: false, weg: false }; });
    openIdx = []; bezig = false; gevonden = 0; zetten = 0; klaar = false; begintijd = Date.now();
    Speelhal.bezig(0);
    klad.textContent = "Zetten: " + zetten + "   Paren: " + gevonden + "/" + WOORDEN.length;
    teken();
    if (DONKER) {
      var mijn = run;
      kaarten.forEach(function (k) { k.open = true; });
      teken();
      setTimeout(function () {
        if (mijn !== run || klaar) return;
        kaarten.forEach(function (k) { if (!k.weg) k.open = false; });
        klad.textContent = "Waar lagen de paren? Zetten: " + zetten;
        teken();
      }, 1700);
    }
  }

  function teken() {
    rooster.innerHTML = "";
    kaarten.forEach(function (k, i) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje";
      knop.style.cssText = "min-height:60px;aspect-ratio:1;font-weight:700;font-size:.85rem;padding:.2rem;";
      if (k.weg) {
        knop.style.visibility = "hidden";
      } else if (k.open) {
        knop.textContent = k.woord;
        knop.style.background = "#eef1f9";
      } else {
        knop.textContent = "";
        knop.style.background = "#2563eb";
      }
      knop.addEventListener("click", function () { draai(i); });
      rooster.appendChild(knop);
    });
  }

  function draai(i) {
    if (klaar || bezig) return;
    var k = kaarten[i];
    if (k.weg || k.open) return;
    var mijn = run;
    k.open = true;
    openIdx.push(i);
    teken();
    if (openIdx.length === 2) {
      zetten++;
      kop.textContent = "Zetten: " + zetten;
      Speelhal.bezig(zetten);
      var a = kaarten[openIdx[0]], b = kaarten[openIdx[1]];
      bezig = true;
      if (a.woord === b.woord) {
        setTimeout(function () {
          if (mijn !== run) return;
          a.weg = true; b.weg = true; gevonden++; bezig = false; openIdx = [];
          klad.textContent = "Zetten: " + zetten + "   Paren: " + gevonden + "/" + WOORDEN.length;
          teken();
          if (gevonden === WOORDEN.length) einde();
        }, 320);
      } else {
        setTimeout(function () {
          if (mijn !== run) return;
          a.open = false; b.open = false; bezig = false; openIdx = [];
          teken();
        }, 720);
      }
    }
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({
      score: 0, tijdMs: Date.now() - begintijd, zetten: zetten, gewonnen: true,
      detail: "alle " + WOORDEN.length + " paren in " + zetten + " zetten"
    });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
