// Rijmwoorden: koppel de twee woorden die op elkaar rijmen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PAREN = [
    ["BAKKER", "WAKKER"], ["KAPPER", "KLAPPER"], ["SCHILDER", "WILDER"],
    ["LERAAR", "GAAR"], ["SLAGER", "VRAGER"], ["PILOOT", "GROOT"],
    ["BOER", "STOER"], ["KOK", "STOK"], ["VISSER", "MISSER"]
  ];
  var RONDEN = 6;

  var kop = document.createElement("p");
  kop.className = "klad";
  vlak.appendChild(kop);
  var bord = document.createElement("div");
  bord.style.cssText = "display:flex;gap:8px;justify-content:center;flex-wrap:wrap;max-width:520px";
  vlak.appendChild(bord);

  var paren, items, gekozen, koppen, klaar, start;

  function schud(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function beeld() {
    kop.textContent = "Koppen over: " + koppen.length + " -- tik twee woorden die rijmen.";
    bord.innerHTML = "";
    items.forEach(function (it, i) {
      if (it.weg) return;
      var k = document.createElement("button");
      k.type = "button"; k.className = "knopje klein";
      k.style.cssText = "padding:.6rem .9rem;font-weight:700;font-size:1.05rem;" +
        (gekozen === i ? "background:#c7d9ff;" : "");
      k.textContent = it.woord;
      k.addEventListener("click", function () { kies(i); });
      bord.appendChild(k);
    });
  }

  function kies(i) {
    if (klaar || items[i].weg) return;
    if (gekozen === -1) { gekozen = i; return beeld(); }
    if (gekozen === i) { gekozen = -1; return beeld(); }
    var a = items[gekozen], b = items[i];
    if (a.paar === b.paar) {
      a.weg = true; b.weg = true; gekozen = -1;
      koppen = items.filter(function (x) { return !x.weg; });
      Speelhal.bezig(RONDEN - Math.floor(koppen.length / 2));
      beeld();
      if (koppen.length === 0) stop();
    } else {
      gekozen = -1;
      beeld();
    }
  }

  function stop() {
    klaar = true;
    var ms = Date.now() - start;
    Speelhal.klaar({ score: RONDEN, tijdMs: ms, zetten: RONDEN, gewonnen: true,
      detail: RONDEN + " rijmwoorden gekoppeld in " + Math.round(ms / 1000) + " s" });
  }

  function nieuw() {
    var p = schud(PAREN.slice()).slice(0, RONDEN);
    items = [];
    p.forEach(function (paar, pi) {
      items.push({ woord: paar[0], paar: pi, weg: false });
      items.push({ woord: paar[1], paar: pi, weg: false });
    });
    schud(items);
    gekozen = -1; koppen = items.slice(); klaar = false; start = Date.now();
    Speelhal.bezig(0);
    beeld();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
