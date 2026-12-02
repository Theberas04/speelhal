// Zin in stukjes: klik de woorden in de juiste volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ZINNEN = [
    ["De", "hond", "loopt", "in", "de", "tuin."],
    ["Wij", "eten", "vanavond", "pasta", "met", "saus."],
    ["Het", "regent", "al", "de", "hele", "dag."],
    ["Zij", "leest", "een", "boek", "op", "de", "bank."]
  ];
  var zinNr, zin, pool, gelegd, score, gedaan, beginTijd, fout;
  var doos = document.createElement("div");
  doos.style.cssText = "max-width:560px;width:100%;text-align:center;";
  vlak.appendChild(doos);

  function schud(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function nieuw() {
    zinNr = 0; score = 0; gedaan = false; beginTijd = Date.now(); fout = 0;
    startZin();
    Speelhal.bezig(0);
  }

  function startZin() {
    if (zinNr >= ZINNEN.length) { eindig(); return; }
    zin = ZINNEN[zinNr];
    pool = schud(zin.slice());
    gelegd = [];
    teken();
  }

  function teken() {
    if (gedaan) return;
    doos.innerHTML = "";
    var t = document.createElement("p");
    t.className = "klad";
    t.textContent = "Zin " + (zinNr + 1) + " van " + ZINNEN.length + "  \u00b7  klik de woorden op de juiste plek";
    doos.appendChild(t);

    var lijn = document.createElement("div");
    lijn.style.cssText = "min-height:44px;border:1px dashed #c7cbd6;border-radius:10px;padding:.5rem;margin-bottom:.7rem;font-size:1.05rem;font-weight:600;";
    lijn.textContent = gelegd.join(" ");
    doos.appendChild(lijn);

    var rij = document.createElement("div");
    rij.className = "grid";
    rij.style.cssText = "grid-template-columns:repeat(auto-fit,minmax(90px,1fr));gap:.5rem;";
    pool.forEach(function (w, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje klein";
      b.textContent = w;
      b.addEventListener("click", function () { klik(i, b); });
      rij.appendChild(b);
    });
    doos.appendChild(rij);
  }

  function klik(i, knop) {
    if (gedaan || !pool[i]) return;
    var w = pool[i];
    if (w === zin[gelegd.length]) {
      gelegd.push(w);
      pool.splice(i, 1);
      score += 8;
      Speelhal.bezig(score);
      if (gelegd.length === zin.length) {
        zinNr++;
        setTimeout(startZin, 350);
        teken();
        return;
      }
      teken();
    } else {
      fout++;
      score = Math.max(0, score - 2);
      knop.style.background = "#fde2e2";
      Speelhal.bezig(score);
    }
  }

  function eindig() {
    gedaan = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, zetten: ZINNEN.length, gewonnen: true,
      detail: ZINNEN.length + " zinnen af, " + fout + " foute klikken" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
