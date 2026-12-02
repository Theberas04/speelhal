// Rijmwoorden: het lichaam. Koppel de twee woorden die op elkaar rijmen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PAREN = [
    ["TAND", "HAND"], ["NEUS", "KNEUS"], ["MOND", "ROND"],
    ["OOR", "DOOR"], ["HAAR", "JAAR"], ["BEEN", "STEEN"],
    ["OOG", "BOOG"], ["LIP", "STIP"], ["WANG", "ZANG"]
  ];
  var RONDEN = 6;

  var kop = document.createElement("p");
  kop.className = "klad";
  vlak.appendChild(kop);
  var bord = document.createElement("div");
  bord.style.cssText = "display:flex;gap:8px;justify-content:center;flex-wrap:wrap;max-width:560px";
  vlak.appendChild(bord);

  var items, gekozen, over, klaar, score, begin;

  function schud(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function beeld() {
    kop.textContent = "Paren over: " + over + " \u2014 tik twee woorden die rijmen.";
    bord.innerHTML = "";
    items.forEach(function (it, i) {
      if (it.weg) return;
      var k = document.createElement("button");
      k.type = "button";
      k.className = "knopje klein";
      k.style.cssText = "padding:.7rem 1rem;font-weight:700;font-size:1.1rem;min-height:48px;" +
        (gekozen === i ? "background:#c7d9ff;border-color:#2563eb;" : "");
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
      a.weg = true; b.weg = true; over--;
      score += 10; Speelhal.bezig(score);
      gekozen = -1;
      if (over === 0) return stop();
    } else {
      gekozen = -1;
    }
    beeld();
  }

  function stop() {
    klaar = true;
    var ms = Date.now() - begin;
    kop.textContent = "Klaar! Alle rijmwoorden zijn gekoppeld.";
    Speelhal.klaar({ score: score, tijdMs: ms, zetten: RONDEN, gewonnen: true,
      detail: RONDEN + " rijmwoorden gekoppeld" });
  }

  function nieuw() {
    var p = schud(PAREN.slice()).slice(0, RONDEN);
    items = [];
    p.forEach(function (paar, pi) {
      items.push({ woord: paar[0], paar: pi, weg: false });
      items.push({ woord: paar[1], paar: pi, weg: false });
    });
    schud(items);
    gekozen = -1; over = RONDEN; klaar = false; score = 0; begin = Date.now();
    Speelhal.bezig(0);
    beeld();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
