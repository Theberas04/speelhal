// Rekenen met kommagetallen (groep 8). Kies het juiste antwoord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 10;
  var score = 0, ronde = 0, klaar = false, wacht = false, begin = Date.now();

  var vraagEl = document.createElement("p");
  vraagEl.style.cssText = "font:700 1.6rem system-ui;text-align:center;margin:14px 0;min-height:2rem;";
  vlak.appendChild(vraagEl);
  var knoppen = document.createElement("div");
  knoppen.className = "grid";
  knoppen.style.cssText = "grid-template-columns:repeat(2,minmax(110px,1fr));gap:10px;max-width:420px;";
  vlak.appendChild(knoppen);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function fmt(u) {
    var neg = u < 0; var a = Math.abs(u);
    var heel = Math.floor(a / 100), rest = a % 100;
    return (neg ? "-" : "") + heel + "," + ("0" + rest).slice(-2);
  }

  function fabriek() {
    var som, vraag, juist, r = Math.random();
    if (r < 0.3) {
      var t = rnd(1, 300), k = rnd(2, 5);
      som = t * 10; vraag = fmt(t) + " \u00d7 10 = ?"; juist = fmt(som);
    } else if (r < 0.5) {
      var t2 = rnd(2, 9) * 100, k2 = rnd(2, 5);
      som = t2 * k2; vraag = fmt(t2) + " \u00d7 " + k2 + " = ?"; juist = fmt(som);
    } else {
      var a = rnd(1, 900), b = rnd(1, 900);
      var op = Math.random() < 0.5 ? "+" : "-";
      som = op === "+" ? a + b : a - b;
      if (som < 0) { op = "+"; som = a + b; }
      vraag = fmt(a) + " " + op + " " + fmt(b) + " = ?"; juist = fmt(som);
    }
    var set = [];
    [1, -1, 10, -10, 100].forEach(function (d) { var u = som + d; if (u > 0 && fmt(u) !== juist && set.indexOf(u) < 0) set.push(u); });
    return { vraag: vraag, juist: juist, opties: schud([juist].concat(set.slice(0, 3).map(fmt))) };
  }

  function toon() {
    var v = fabriek();
    klad.textContent = "Som " + (ronde + 1) + " van " + AANTAL;
    vraagEl.textContent = v.vraag;
    knoppen.innerHTML = "";
    wacht = false;
    v.opties.forEach(function (o) {
      var k = document.createElement("button");
      k.type = "button"; k.className = "knopje klein";
      k.style.cssText = "min-height:56px;font:700 1.2rem system-ui;";
      k.textContent = o;
      k.addEventListener("click", function () { antwoord(o, v.juist); });
      knoppen.appendChild(k);
    });
  }

  function antwoord(gekozen, juist) {
    if (klaar || wacht) return;
    wacht = true;
    if (gekozen === juist) { score += 10; Speelhal.bezig(score); }
    ronde++;
    if (ronde >= AANTAL) return einde();
    setTimeout(function () { if (!klaar) toon(); }, 300);
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, zetten: AANTAL,
      gewonnen: score >= 50, detail: (score / 10) + " van " + AANTAL + " goed" });
  }

  function nieuw() {
    score = 0; ronde = 0; klaar = false; begin = Date.now();
    Speelhal.bezig(0);
    toon();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
