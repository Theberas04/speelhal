// Meerkeuzevragen: kies telkens het goede antwoord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var VRAGEN = [{"vraag": "Wat is de hoofdstad van Frankrijk?", "opties": ["Parijs", "Brussel", "Rome", "Madrid"], "goed": 0}, {"vraag": "Wat is de hoofdstad van Spanje?", "opties": ["Madrid", "Lissabon", "Parijs", "Berlijn"], "goed": 0}, {"vraag": "Wat is de hoofdstad van Italië?", "opties": ["Rome", "Milaan", "Athene", "Napels"], "goed": 0}, {"vraag": "Wat is de hoofdstad van Duitsland?", "opties": ["Berlijn", "München", "Wenen", "Hamburg"], "goed": 0}, {"vraag": "Wat is de hoofdstad van België?", "opties": ["Brussel", "Antwerpen", "Gent", "Luik"], "goed": 0}, {"vraag": "In welk land staat de Eiffeltoren?", "opties": ["Frankrijk", "Italië", "Spanje", "België"], "goed": 0}, {"vraag": "Wat is het grootste land ter wereld?", "opties": ["Rusland", "China", "Canada", "Brazilië"], "goed": 0}, {"vraag": "Welk land ligt in Zuid-Amerika?", "opties": ["Brazilië", "Egypte", "Japan", "Polen"], "goed": 0}, {"vraag": "Uit welk land komt pizza?", "opties": ["Italië", "Griekenland", "Frankrijk", "Spanje"], "goed": 0}, {"vraag": "Welk land is bekend om zijn klompen?", "opties": ["Nederland", "Denemarken", "Zweden", "België"], "goed": 0}];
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
