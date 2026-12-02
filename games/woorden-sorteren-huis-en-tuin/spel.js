// Woorden sorteren: sleep elk woord naar de juiste groep (tik eerst het woord, dan de groep).
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [{"w": "lamp", "g": "Binnen"}, {"w": "stoel", "g": "Binnen"}, {"w": "kast", "g": "Binnen"}, {"w": "tafel", "g": "Binnen"}, {"w": "bank", "g": "Binnen"}, {"w": "gordijn", "g": "Binnen"}, {"w": "vloer", "g": "Binnen"}, {"w": "boom", "g": "Buiten"}, {"w": "heg", "g": "Buiten"}, {"w": "gras", "g": "Buiten"}, {"w": "tuinhek", "g": "Buiten"}, {"w": "poort", "g": "Buiten"}, {"w": "hark", "g": "Buiten"}, {"w": "schommel", "g": "Buiten"}];
  var GROEPEN = ["Binnen", "Buiten"];
  var pool = [], resterend = 0, gekozen = null, fout = 0, klaar = false, start = Date.now(), geplaatst = {};
  var kop = document.createElement("p"); kop.className = "vraag";
  kop.textContent = "Tik een woord aan en dan de groep waar het bij hoort.";
  var poolEl = document.createElement("div"); poolEl.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:14px;";
  var rij = document.createElement("div"); rij.style.cssText = "display:flex;gap:14px;justify-content:center;flex-wrap:wrap;";
  vlak.appendChild(kop); vlak.appendChild(poolEl); vlak.appendChild(rij);

  function nieuw() {
    pool = WOORDEN.slice().sort(function () { return Math.random() - 0.5; });
    resterend = pool.length; gekozen = null; fout = 0; klaar = false; start = Date.now(); geplaatst = {};
    GROEPEN.forEach(function (g) { geplaatst[g] = []; });
    Speelhal.bezig(0); teken();
  }
  function teken() {
    poolEl.innerHTML = "";
    pool.forEach(function (o) {
      if (gedaan(o.w)) return;
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.padding = "10px 14px"; b.textContent = o.w;
      if (gekozen && gekozen.w === o.w) b.style.background = "#ffe9a8";
      b.addEventListener("click", function () { gekozen = o; teken(); });
      poolEl.appendChild(b);
    });
    rij.innerHTML = "";
    GROEPEN.forEach(function (g) {
      var kol = document.createElement("div");
      kol.style.cssText = "flex:1;min-width:130px;max-width:220px;border:2px dashed #cbd2e0;border-radius:12px;padding:10px;min-height:120px;text-align:left;";
      var t = document.createElement("p"); t.style.cssText = "font-weight:700;margin:0 0 6px;"; t.textContent = g;
      kol.appendChild(t);
      geplaatst[g].forEach(function (w) {
        var d = document.createElement("p"); d.style.margin = "2px 0"; d.textContent = w; kol.appendChild(d);
      });
      var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje";
      knop.textContent = "Hier neerleggen"; knop.style.cssText = "margin-top:8px;width:100%;";
      knop.addEventListener("click", function () { leg(g); });
      kol.appendChild(knop);
      rij.appendChild(kol);
    });
  }
  function gedaan(w) { return WOORDEN.some(function (o) { return o.w === w && geplaatst[o.g] && geplaatst[o.g].indexOf(w) >= 0; }); }
  function leg(g) {
    if (klaar || !gekozen) return;
    var o = gekozen; gekozen = null;
    if (o.g === g) { geplaatst[g].push(o.w); resterend--; Speelhal.bezig(WOORDEN.length - resterend); }
    else { fout++; }
    teken();
    if (resterend === 0) { klaar = true; Speelhal.klaar({ tijdMs: Date.now() - start, zetten: fout, gewonnen: true, detail: fout + " fout geplaatst" }); }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
