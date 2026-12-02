// Meerkeuzevragen: kies telkens het goede antwoord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [{"vraag": "Kies de juiste spelling.", "opties": ["Nederland", "Nederlant", "Neederland", "Nederlandt"], "goed": 0}, {"vraag": "Kies de juiste spelling.", "opties": ["België", "Belgie", "Belche", "Belgi"], "goed": 0}, {"vraag": "Kies de juiste spelling.", "opties": ["Duitsland", "Duitslant", "Duitland", "Duitslandt"], "goed": 0}, {"vraag": "Kies de juiste spelling.", "opties": ["Griekenland", "Grieckenland", "Griekenlant", "Griekenlandt"], "goed": 0}, {"vraag": "Kies de juiste spelling.", "opties": ["Zwitserland", "Zwitsertland", "Zwitzzerland", "Zwitserlandt"], "goed": 0}, {"vraag": "Kies de juiste spelling.", "opties": ["Denemarken", "Denemarke", "Demarken", "Denemmarken"], "goed": 0}, {"vraag": "Kies de juiste spelling.", "opties": ["Egypte", "Egipte", "Egyppte", "Egypten"], "goed": 0}, {"vraag": "Kies de juiste spelling.", "opties": ["IJsland", "Ysland", "IJslandt", "Island"], "goed": 0}, {"vraag": "Kies de juiste spelling.", "opties": ["Oostenrijk", "Oostenryk", "Ostenrijk", "Oostenrijkt"], "goed": 0}, {"vraag": "Kies de juiste spelling.", "opties": ["Luxemburg", "Luxembourg", "Luxenburg", "Luxemburgt"], "goed": 0}];
  var beginTijd, i, score, afgelopen, vr, wacht;
  var vraagEl = document.createElement("p");
  vraagEl.style.cssText = "font-size:1.35rem;font-weight:700;text-align:center;min-height:3.2em;margin:16px 0;color:#1f2937;";
  vlak.appendChild(vraagEl);
  var knoppen = document.createElement("div");
  knoppen.className = "grid";
  knoppen.style.gridTemplateColumns = "repeat(auto-fit, minmax(140px, 220px))";
  knoppen.style.gap = "12px"; knoppen.style.justifyContent = "center";
  vlak.appendChild(knoppen);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  function schudOpties(v) {
    var idx = v.opties.map(function (_, k) { return k; });
    for (var i2 = idx.length - 1; i2 > 0; i2--) { var j = Math.floor(Math.random() * (i2 + 1)); var t = idx[i2]; idx[i2] = idx[j]; idx[j] = t; }
    return { vraag: v.vraag, opties: idx.map(function (k) { return v.opties[k]; }), goed: idx.indexOf(v.goed) };
  }
  function toon() {
    if (afgelopen) return;
    var v = vr[i];
    klad.textContent = "Vraag " + (i + 1) + " van " + vr.length;
    vraagEl.textContent = v.vraag;
    knoppen.innerHTML = "";
    v.opties.forEach(function (opt, k) {
      var kn = document.createElement("button");
      kn.type = "button"; kn.className = "knopje";
      kn.style.cssText = "min-height:56px;font-size:1.05rem;font-weight:600;";
      kn.textContent = opt;
      kn.addEventListener("click", function () { kies(k, kn, v); });
      knoppen.appendChild(kn);
    });
  }
  function kies(k, kn, v) {
    if (afgelopen || wacht) return;
    if (k === v.goed) { score += 10; kn.style.background = "#cdebd6"; Speelhal.bezig(score); }
    else { kn.style.background = "#f6c9c9"; if (knoppen.children[v.goed]) knoppen.children[v.goed].style.background = "#cdebd6"; }
    wacht = true;
    setTimeout(function () {
      wacht = false;
      if (afgelopen) return;
      i++;
      if (i >= vr.length) return einde();
      toon();
    }, 950);
  }
  function einde() {
    afgelopen = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, zetten: vr.length, gewonnen: true,
      detail: (score / 10) + " van " + vr.length + " goed" });
  }
  function nieuw() {
    i = 0; score = 0; afgelopen = false; wacht = false; beginTijd = Date.now();
    vr = VRAGEN.map(schudOpties);
    Speelhal.bezig(0);
    toon();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
