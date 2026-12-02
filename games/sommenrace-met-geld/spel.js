// Sommenrace met geld. Los twaalf sommen op, zo snel als je kunt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 12;
  var score = 0, gedaan = 0, goed = 0, afgelopen = false, wacht = false, begin = Date.now();

  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);
  var vraagEl = document.createElement("p");
  vraagEl.style.cssText = "font:700 1.5rem system-ui;text-align:center;margin:12px 0;";
  vlak.appendChild(vraagEl);
  var knoppen = document.createElement("div");
  knoppen.className = "grid";
  knoppen.style.cssText = "grid-template-columns:repeat(2,minmax(110px,1fr));gap:10px;max-width:420px;";
  vlak.appendChild(knoppen);

  function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function eur(c) { var h = Math.floor(c / 100), r = c % 100; return "\u20ac" + h + "," + ("0" + r).slice(-2); }

  function fabriek() {
    var a = rnd(1, 500) * 5, b = rnd(1, 500) * 5;
    var op = Math.random() < 0.5 ? "+" : "-";
    var som = op === "+" ? a + b : a - b;
    if (som <= 0) { op = "+"; som = a + b; }
    var juist = eur(som);
    var set = [];
    [5, -5, 10, -10, 50].forEach(function (d) { var u = som + d; if (u > 0 && eur(u) !== juist && set.indexOf(u) < 0) set.push(u); });
    return { vraag: eur(a) + " " + op + " " + eur(b) + " = ?", juist: juist, opties: schud([juist].concat(set.slice(0, 3).map(eur))) };
  }

  function toon() {
    var v = fabriek();
    klad.textContent = "Som " + (gedaan + 1) + " van " + AANTAL + " \u2014 " + goed + " goed";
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
    if (afgelopen || wacht) return;
    wacht = true;
    if (gekozen === juist) { goed++; score += 10; }
    gedaan++;
    Speelhal.bezig(gedaan);
    if (gedaan >= AANTAL) return einde();
    setTimeout(function () { if (!afgelopen) toon(); }, 300);
  }

  function einde() {
    afgelopen = true;
    var ms = Date.now() - begin;
    Speelhal.klaar({ score: Math.round(ms / 1000), tijdMs: ms, zetten: AANTAL, gewonnen: true,
      detail: goed + " van " + AANTAL + " goed in " + Math.round(ms / 1000) + " s" });
  }

  function nieuw() {
    score = 0; gedaan = 0; goed = 0; afgelopen = false; begin = Date.now();
    Speelhal.bezig(0);
    toon();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
