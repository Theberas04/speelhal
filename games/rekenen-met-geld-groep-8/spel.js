// Rekenen met geld (groep 8). Kies het juiste antwoord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 10;
  var score = 0, ronde = 0, klaar = false, wacht = false, begin = Date.now();

  var vraagEl = document.createElement("p");
  vraagEl.style.cssText = "font:700 1.4rem system-ui;text-align:center;margin:14px 0;min-height:2rem;";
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
  function eur(c) { var neg = c < 0; c = Math.abs(c); var h = Math.floor(c / 100), r = c % 100; return (neg ? "-" : "") + "\u20ac" + h + "," + ("0" + r).slice(-2); }

  function fabriek() {
    var som, vraag;
    var r = Math.random();
    if (r < 0.45) {
      var basis = rnd(1, 20) * 100;
      var p = [10, 20, 25, 50][Math.floor(Math.random() * 4)];
      var korting = basis * p / 100;
      som = basis - korting;
      vraag = eur(basis) + " met " + p + "% korting = ?";
    } else if (r < 0.7) {
      var a = rnd(1, 800) * 5, k = rnd(2, 6);
      som = a * k; vraag = k + " \u00d7 " + eur(a) + " = ?";
    } else {
      var x = rnd(1, 8000) * 5, y = rnd(1, 8000) * 5;
      var op = Math.random() < 0.5 ? "+" : "-";
      som = op === "+" ? x + y : x - y;
      if (som < 0) { op = "+"; som = x + y; }
      vraag = eur(x) + " " + op + " " + eur(y) + " = ?";
    }
    var juist = eur(som);
    var set = [];
    [5, -5, 10, -10, 50, 100].forEach(function (d) { var u = som + d; if (u > 0 && eur(u) !== juist && set.indexOf(u) < 0) set.push(u); });
    return { vraag: vraag, juist: juist, opties: schud([juist].concat(set.slice(0, 3).map(eur))) };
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
      k.style.cssText = "min-height:56px;font:700 1.1rem system-ui;";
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
