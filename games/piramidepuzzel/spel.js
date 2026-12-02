// Piramidepuzzel: haal kaarten weg die samen 13 zijn (heer = 13 alleen).
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RIJEN = 6, score, klaar, gekozen, begin;
  var kaarten, vakken;
  var bord = document.createElement("div");
  bord.style.cssText = "display:flex;flex-direction:column;align-items:center;gap:6px;";
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  vlak.appendChild(bord); vlak.appendChild(uitleg);

  function waardeTekst(v) {
    if (v === 11) return "B";
    if (v === 12) return "V";
    if (v === 13) return "H";
    if (v === 1) return "A";
    return String(v);
  }

  function nieuw() {
    klaar = false; score = 0; gekozen = null; begin = Date.now();
    kaarten = [];
    for (var v = 1; v <= 10; v++) { kaarten.push(v); kaarten.push(13 - v); }
    kaarten.push(13);
    for (var a = kaarten.length - 1; a > 0; a--) {
      var b = Math.floor(Math.random() * (a + 1)), t = kaarten[a]; kaarten[a] = kaarten[b]; kaarten[b] = t;
    }
    bord.innerHTML = "";
    vakken = [];
    var idx = 0;
    for (var r = 0; r < RIJEN; r++) {
      var rij = document.createElement("div");
      rij.style.cssText = "display:flex;gap:6px;justify-content:center;";
      for (var c = 0; c <= r; c++) {
        var v = kaarten[idx++];
        var k = document.createElement("button");
        k.type = "button"; k.className = "knopje";
        k.style.cssText = "width:46px;height:60px;font-size:1.2rem;font-weight:700;border-radius:8px;background:#fff;color:#1b1f2a;";
        k.textContent = waardeTekst(v);
        kaartenDummy(k, v, idx - 1);
        rij.appendChild(k);
      }
      bord.appendChild(rij);
    }
    uitleg.textContent = "Tik twee kaarten aan die samen 13 zijn, of één heer (H). Haal de hele piramide weg.";
    Speelhal.bezig(0);
  }

  function kaartenDummy(el, v, i) {
    var obj = { v: v, el: el, weg: false };
    vakken.push(obj);
    el.addEventListener("click", function () { klik(obj); });
  }

  function klik(k) {
    if (klaar || k.weg) return;
    if (k.v === 13) { neem(k); return; }
    if (!gekozen) { gekozen = k; k.el.style.outline = "3px solid #2563eb"; return; }
    if (gekozen === k) { k.el.style.outline = ""; gekozen = null; return; }
    if (gekozen.v + k.v === 13) { neem(gekozen); neem(k); gekozen = null; }
    else { gekozen.el.style.outline = ""; gekozen = k; k.el.style.outline = "3px solid #2563eb"; }
  }

  function neem(k) {
    k.weg = true; k.el.style.visibility = "hidden";
    score += 10;
    Speelhal.bezig(score);
    if (vakken.every(function (x) { return x.weg; })) einde();
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: score + 200, tijdMs: Date.now() - begin, gewonnen: true, detail: "piramide leeg" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
