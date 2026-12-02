// Sommentoets kommagetallen: tien sommen, kies het juiste antwoord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 10;
  var score = 0, goed = 0, ronde = 0, klaar = false, wacht = false, begin = Date.now();

  var kop = document.createElement("p");
  kop.className = "klad";
  vlak.appendChild(kop);
  var vraagEl = document.createElement("p");
  vraagEl.style.cssText = "font:700 1.7rem system-ui;text-align:center;margin:12px 0;";
  vlak.appendChild(vraagEl);
  var knoppen = document.createElement("div");
  knoppen.className = "grid";
  knoppen.style.cssText = "grid-template-columns:repeat(2,minmax(110px,1fr));gap:10px;max-width:420px;";
  vlak.appendChild(knoppen);
  var meld = document.createElement("p");
  meld.className = "klad"; meld.style.minHeight = "1.2em";
  vlak.appendChild(meld);

  function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function fmt(u) { var neg = u < 0; var a = Math.abs(u); var heel = Math.floor(a / 10), rest = a % 10; return (neg ? "-" : "") + heel + "," + rest; }

  function fabriek() {
    var a = rnd(1, 200), b = rnd(1, 200);
    var op = Math.random() < 0.5 ? "+" : "-";
    var som = op === "+" ? a + b : a - b;
    if (som < 0) { op = "+"; som = a + b; }
    var juist = fmt(som);
    var set = [];
    [1, -1, 10, -10].forEach(function (d) { var u = som + d; if (u > 0 && fmt(u) !== juist && set.indexOf(u) < 0) set.push(u); });
    return { vraag: fmt(a) + " " + op + " " + fmt(b) + " = ?", juist: juist, opties: schud([juist].concat(set.slice(0, 3).map(fmt))) };
  }

  function toon() {
    var v = fabriek();
    kop.textContent = "Som " + (ronde + 1) + " van " + AANTAL + " \u2014 score " + score;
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
    if (gekozen === juist) { goed++; score += 10; meld.textContent = "Goed!"; meld.style.color = "#0f9d58"; }
    else { meld.textContent = "Helaas, het antwoord is " + juist + "."; meld.style.color = "#c0272d"; }
    Speelhal.bezig(score);
    ronde++;
    if (ronde >= AANTAL) return stop();
    setTimeout(function () { if (!klaar) toon(); }, 400);
  }

  function stop() {
    klaar = true;
    kop.textContent = "Klaar: " + goed + " van " + AANTAL + " goed.";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, zetten: AANTAL,
      gewonnen: goed >= AANTAL / 2, detail: goed + " van " + AANTAL + " goed" });
  }

  function nieuw() {
    score = 0; goed = 0; ronde = 0; klaar = false; begin = Date.now();
    meld.textContent = "";
    Speelhal.bezig(0);
    toon();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
