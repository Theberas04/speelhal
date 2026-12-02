// Woorden aanvullen: buitenspelen — een spel in de Speelhal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  function maak(tag, klas, tekst) { var e = document.createElement(tag); if (klas) e.className = klas; if (tekst != null) e.textContent = tekst; return e; }
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function kies(a) { return a[Math.floor(Math.random() * a.length)]; }
  var D = {"rondes": [{"woord": "knikkeren", "posities": [3, 6, 7], "opties": ["x", "k", "e", "r", "s"]}, {"woord": "basketbal", "posities": [0, 6, 7], "opties": ["r", "b", "a", "b", "o"]}, {"woord": "volleybal", "posities": [3, 4, 8], "opties": ["i", "r", "l", "l", "e"]}, {"woord": "hoelahoep", "posities": [4, 7, 8], "opties": ["b", "m", "e", "p", "a"]}, {"woord": "katapult", "posities": [0, 3, 5], "opties": ["x", "u", "k", "f", "a"]}, {"woord": "touwtjespringen", "posities": [3, 7, 11], "opties": ["f", "n", "w", "s", "m"]}]};

  var i, score, begin, klaar, gekozen;
  var kop = maak("p", "klein", "");
  var bord = maak("div", "", "");
  var palet = maak("div", "grid", "");
  palet.style.gridTemplateColumns = "repeat(6, 46px)";
  palet.style.gap = "6px";
  vlak.appendChild(kop); vlak.appendChild(bord); vlak.appendChild(palet);
  function nieuw() { i = 0; score = 0; begin = Date.now(); klaar = false; Speelhal.bezig(0); toon(); }
  function toon() { if (i >= D.rondes.length) return einde(); gekozen = D.rondes[i].posities.map(function () { return ""; }); kop.textContent = "Woord " + (i + 1) + " van " + D.rondes.length; teken(); }
  function teken() {
    var r = D.rondes[i];
    bord.innerHTML = "";
    var rij = maak("div", "", "");
    rij.style.display = "flex"; rij.style.gap = "4px"; rij.style.fontSize = "1.6rem"; rij.style.fontWeight = "700";
    var k = 0;
    for (var p = 0; p < r.woord.length; p++) {
      var vak = maak("span", "", "");
      vak.style.width = "24px"; vak.style.textAlign = "center";
      if (r.posities.indexOf(p) >= 0) { vak.textContent = gekozen[k] || "_"; k++; }
      else vak.textContent = r.woord[p];
      rij.appendChild(vak);
    }
    bord.appendChild(rij);
    palet.innerHTML = "";
    r.opties.forEach(function (l) {
      var b = maak("button", "knopje", l); b.type = "button";
      b.addEventListener("click", function () { vul(l); });
      palet.appendChild(b);
    });
  }
  function vul(l) {
    if (klaar) return;
    var vrij = gekozen.indexOf(""); if (vrij < 0) return;
    gekozen[vrij] = l; teken();
    if (gekozen.indexOf("") < 0) nakijk();
  }
  function nakijk() {
    var r = D.rondes[i], goed = true;
    r.posities.forEach(function (p, k) { if (r.woord[p] !== gekozen[k]) goed = false; });
    if (goed) { score += 10; Speelhal.bezig(score); i++; setTimeout(toon, 300); }
    else { setTimeout(function () { gekozen = r.posities.map(function () { return ""; }); teken(); }, 400); }
  }
  function einde() { klaar = true; Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, gewonnen: score >= 60, detail: score + " van " + D.rondes.length * 10 + " punten" }); }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
