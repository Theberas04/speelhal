// Lettergrepen Lettergrepen: kunst: zet de stukjes in de goede volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [["schilder", ["schil", "der"]], ["penseel", ["pen", "seel"]], ["museum", ["mu", "se", "um"]], ["galerij", ["ga", "le", "rij"]], ["atelier", ["a", "te", "lier"]], ["portret", ["por", "tret"]], ["mozaiek", ["mo", "za", "iek"]], ["kunstenaar", ["kun", "ste", "naar"]], ["palet", ["pa", "let"]], ["doek", ["doek"]]];
  var volg, huidig, gekozen, klaar, begin, gen = 0;
  var vraagVak = document.createElement("p");
  vraagVak.style.cssText = "text-align:center;font-size:1.05rem;margin:4px 0;color:#6b7280;";
  var bouwVak = document.createElement("p");
  bouwVak.style.cssText = "text-align:center;font-size:1.7rem;font-weight:700;min-height:2.2rem;margin:6px 0;";
  var stukVak = document.createElement("div");
  stukVak.className = "grid";
  stukVak.style.gridTemplateColumns = "repeat(3, minmax(0, 1fr))";
  stukVak.style.gap = "8px";
  stukVak.style.maxWidth = "340px";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(vraagVak); vlak.appendChild(bouwVak); vlak.appendChild(stukVak); vlak.appendChild(klad);

  function schud(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function nieuw() {
    gen++;
    volg = schud(WOORDEN.slice(0));
    huidig = 0; gekozen = []; klaar = false; begin = Date.now();
    klad.textContent = "Tik de lettergrepen in de goede volgorde.";
    Speelhal.bezig(0);
    laad();
  }
  function laad() {
    gekozen = [];
    vraagVak.textContent = "Woord " + (huidig + 1) + " van " + volg.length;
    teken();
  }
  function stukKlik(stuk) {
    if (klaar) return;
    var delen = volg[huidig][1];
    if (stuk === delen[gekozen.length]) {
      gekozen.push(stuk);
      teken();
      if (gekozen.length === delen.length) {
        huidig++;
        if (huidig >= volg.length) { eindig(); return; }
        laad();
      }
    } else {
      var mijnGen = gen;
      klad.textContent = "Dat stukje hoort hier niet.";
      setTimeout(function () { if (mijnGen === gen && !klaar) { gekozen = []; teken(); } }, 500);
    }
  }
  function eindig() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: volg.length, tijdMs: Date.now() - begin, zetten: volg.length, gewonnen: true, detail: volg.length + " woorden verdeeld" });
  }
  function teken() {
    var delen = volg[huidig][1];
    bouwVak.textContent = gekozen.join("") || "?";
    stukVak.innerHTML = "";
    for (var i = 0; i < delen.length; i++) {
      (function (idx) {
        if (idx < gekozen.length) return;
        var b = document.createElement("button");
        b.type = "button"; b.className = "knopje klein";
        b.style.cssText = "padding:.7rem 0;font-size:1.15rem;font-weight:600;";
        b.textContent = delen[idx];
        b.addEventListener("click", function () { stukKlik(delen[idx]); });
        stukVak.appendChild(b);
      })(i);
    }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();