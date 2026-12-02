// Lettergrepen: tik de stukjes in de goede volgorde tot het hele woord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [["appel", ["ap", "pel"]], ["banaan", ["ba", "naan"]], ["tomaat", ["to", "maat"]], ["aardappel", ["aard", "ap", "pel"]], ["wortel", ["wor", "tel"]], ["druiven", ["drui", "ven"]], ["sinaasappel", ["si", "naas", "ap", "pel"]], ["komkommer", ["kom", "kom", "mer"]], ["chocolade", ["cho", "co", "la", "de"]], ["aardbei", ["aard", "bei"]]];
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
  vlak.appendChild(vraagVak);
  vlak.appendChild(bouwVak);
  vlak.appendChild(stukVak);
  vlak.appendChild(klad);

  function schud(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function nieuw() {
    gen++;
    volg = schud(WOORDEN.slice(0));
    huidig = 0; gekozen = []; klaar = false; begin = Date.now();
    klad.textContent = "Zet de lettergrepen in de goede volgorde.";
    Speelhal.bezig(0);
    laad();
  }

  function laad() {
    gekozen = [];
    vraagVak.textContent = "Woord " + (huidig + 1) + " van " + volg.length;
    teken();
  }

  function stukKlik(stuk, idx) {
    if (klaar) return;
    var delen = volg[huidig][1];
    if (stuk === delen[gekozen.length]) {
      gekozen.push({ stuk: stuk, idx: idx });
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
    Speelhal.klaar({ score: volg.length, tijdMs: Date.now() - begin, gewonnen: true,
      detail: volg.length + " woorden verdeeld" });
  }

  function teken() {
    var delen = volg[huidig][1];
    bouwVak.textContent = gekozen.map(function (g) { return g.stuk; }).join("") || "?";
    stukVak.innerHTML = "";
    var gebruikt = {};
    gekozen.forEach(function (g) { gebruikt[g.idx] = true; });
    for (var i = 0; i < delen.length; i++) {
      (function (idx) {
        if (gebruikt[idx]) return;
        var stuk = delen[idx];
        var b = document.createElement("button");
        b.type = "button"; b.className = "knopje klein";
        b.style.cssText = "aspect-ratio:auto;padding:.7rem 0;font-size:1.15rem;font-weight:600;";
        b.textContent = stuk;
        b.addEventListener("click", function () { stukKlik(stuk, idx); });
        stukVak.appendChild(b);
      })(i);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
