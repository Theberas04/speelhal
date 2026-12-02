// Zinnen maken: tik de woorden in de juiste volgorde tot een zin over balsporten.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ZINNEN = [["de", "bal", "vliegt", "over", "het", "veld"], ["de", "keeper", "stopt", "de", "bal"], ["het", "team", "scoort", "een", "doelpunt"], ["de", "tennisser", "slaat", "de", "bal", "terug"], ["de", "speler", "trapt", "de", "bal", "in", "het", "doel"], ["wij", "spelen", "basketbal", "in", "de", "zaal"]];
  var volgorde, juist, stukken, gebouwd, score, klaar;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:620px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    volgorde = 0; score = 0; klaar = false;
    Speelhal.bezig(0);
    laad();
  }
  function laad() {
    if (volgorde >= ZINNEN.length) { einde(); return; }
    juist = ZINNEN[volgorde];
    stukken = juist.slice();
    for (var i = stukken.length - 1; i > 0; i--) {
      var r = Math.floor(Math.random() * (i + 1));
      var t = stukken[i]; stukken[i] = stukken[r]; stukken[r] = t;
    }
    gebouwd = [];
    teken();
  }
  function tik(i) {
    if (klaar) return;
    if (stukken[i] !== juist[gebouwd.length]) { klad.textContent = "Dat is niet het volgende woord."; return; }
    gebouwd.push(i);
    teken();
    if (gebouwd.length === juist.length) {
      score += 10; Speelhal.bezig(score);
      klad.textContent = "Mooie zin: " + juist.join(" ") + ".";
      volgorde++;
      setTimeout(function () { if (!klaar) laad(); }, 600);
    }
  }
  function einde() {
    klaar = true;
    scherm.innerHTML = "";
    klad.textContent = "Klaar: " + score + " punten.";
    Speelhal.klaar({ score: score, gewonnen: true, detail: ZINNEN.length + " zinnen" });
  }
  function teken() {
    scherm.innerHTML = "";
    var rij = document.createElement("div");
    rij.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:center";
    stukken.forEach(function (s, i) {
      if (gebouwd.indexOf(i) >= 0) return;
      var k = document.createElement("button");
      k.type = "button";
      k.className = "knopje klein";
      k.style.fontSize = "1.05rem";
      k.textContent = s;
      k.addEventListener("click", function () { tik(i); });
      rij.appendChild(k);
    });
    scherm.appendChild(rij);
    var tot = document.createElement("div");
    tot.style.cssText = "font:600 1.2rem system-ui;color:#2563eb;min-height:1.6rem";
    tot.textContent = gebouwd.map(function (i) { return stukken[i]; }).join(" ");
    scherm.appendChild(tot);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();