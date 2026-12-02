// Woordentrap: kleuren en vormen -- kies het woord met precies het gevraagde aantal letters.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["BOL", "WIT", "ROOD", "GEEL", "ROZE", "RUIT", "STER", "HART", "LIJN", "STIP", "VORM", "PAARS", "GROEN", "BRUIN", "ZWART", "GRIJS", "BLAUW", "OVAAL", "KUBUS", "KEGEL", "CIRKEL", "DRIEHOEK", "VIERKANT", "CILINDER"];
  var LENGTES = [3, 4, 5, 6, 8];
  var trede, score, klaar, beginTijd;

  var kop = document.createElement("p"); kop.className = "klad";
  var vraag = document.createElement("p");
  vraag.style.cssText = "font-size:1.4rem;font-weight:700;text-align:center;margin:.4rem";
  var rooster = document.createElement("div"); rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(2, minmax(120px, 1fr))"; rooster.style.gap = "12px";
  var ladder = document.createElement("p"); ladder.className = "klad";
  vlak.appendChild(kop); vlak.appendChild(vraag); vlak.appendChild(rooster); vlak.appendChild(ladder);

  function schud(a) { for (var j = a.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[r]; a[r] = t; } return a; }
  function metLengte(l) { return WOORDEN.filter(function (d) { return d.length === l; }); }

  function nieuw() {
    trede = 0; score = 0; klaar = false; beginTijd = Date.now();
    Speelhal.bezig(0); teken();
  }
  function teken() {
    if (trede >= LENGTES.length) return einde();
    var doel = LENGTES[trede];
    var goed = metLengte(doel);
    if (!goed.length) { trede++; return teken(); }
    var woorden = [goed[Math.floor(Math.random() * goed.length)]];
    var poging = 0;
    while (woorden.length < 4 && poging++ < 200) {
      var d = WOORDEN[Math.floor(Math.random() * WOORDEN.length)];
      if (d.length !== doel && woorden.indexOf(d) < 0) woorden.push(d);
    }
    vraag.textContent = "Trede " + (trede + 1) + ": kies het woord met " + doel + " letters.";
    ladder.textContent = "Ladder: " + LENGTES.slice(0, trede + 1).join(" → ") + " letters";
    rooster.innerHTML = "";
    schud(woorden).forEach(function (w) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "font-size:1.05rem;padding:.8rem;font-weight:600";
      b.textContent = w;
      b.addEventListener("click", function () {
        if (klaar) return;
        if (w.length === doel) { score += 10; Speelhal.bezig(score); trede++; teken(); }
        else vraag.textContent = "Dat woord heeft " + w.length + " letters. Kies er een met " + doel + ".";
      });
      rooster.appendChild(b);
    });
  }
  function einde() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, zetten: trede, gewonnen: true, detail: "de trap op tot " + LENGTES[LENGTES.length - 1] + " letters" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();