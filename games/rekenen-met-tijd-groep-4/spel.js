// Rekenen met tijd (groep 4). Kwartieren erbij of eraf.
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
  function tijd(m) { var h = Math.floor(m / 60) % 24, mm = m % 60; return (h < 10 ? "0" : "") + h + ":" + (mm < 10 ? "0" : "") + mm; }

  function fabriek() {
    var base = rnd(0, 23) * 60 + rnd(0, 3) * 15;
    var erbij = Math.random() < 0.5;
    var stap = rnd(1, 6) * 15;
    var som = erbij ? base + stap : base - stap;
    if (som < 0) { erbij = true; som = base + stap; }
    var juist = tijd(som);
    var set = [];
    [15, -15, 60, -60].forEach(function (d) { var u = som + d; if (u > 0 && tijd(u) !== juist && set.indexOf(u) < 0) set.push(u); });
    return { vraag: "Het is " + tijd(base) + ". Hoe laat is het " + (erbij ? "over " : "") + stap + " minuten" + (erbij ? "" : " eerder") + "?", juist: juist,
             opties: schud([juist].concat(set.slice(0, 3).map(tijd))) };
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
      k.style.cssText = "min-height:56px;font:700 1.3rem system-ui;";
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
