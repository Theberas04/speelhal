// Zinnen maken: het lichaam. Tik de woorden in de goede volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ZINNEN = [
    "Mijn hoofd doet pijn",
    "Ik was mijn handen",
    "De tand is wit",
    "Mijn haar is lang",
    "Hij buigt zijn knie",
    "Wij horen met onze oren",
    "Zij heeft een kleine teen",
    "De arm is gebroken"
  ];
  var AANTAL = 5;
  var score = 0, ronde = 0, klaar = false, begin = Date.now();
  var zinWoorden = [], pool = [], geplaatst = [], fout = 0;

  var kop = document.createElement("p");
  kop.className = "klad";
  vlak.appendChild(kop);
  var bouwvak = document.createElement("div");
  bouwvak.style.cssText = "display:flex;gap:6px;justify-content:center;flex-wrap:wrap;min-height:56px;align-items:center;max-width:640px";
  vlak.appendChild(bouwvak);
  var poolvak = document.createElement("div");
  poolvak.style.cssText = "display:flex;gap:6px;justify-content:center;flex-wrap:wrap;max-width:640px";
  vlak.appendChild(poolvak);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuwe() {
    var zin = ZINNEN[ronde % ZINNEN.length];
    zinWoorden = zin.split(" ");
    pool = schud(zinWoorden.map(function (w, i) { return { woord: w, sleutel: i, gebruikt: false }; }));
    geplaatst = [];
    teken();
  }

  function teken() {
    kop.textContent = "Zin " + (ronde + 1) + " van " + AANTAL + " \u2014 tik de woorden in de goede volgorde.";
    bouwvak.innerHTML = "";
    for (var i = 0; i < zinWoorden.length; i++) {
      var vak = document.createElement("div");
      vak.style.cssText = "min-width:56px;min-height:44px;border:2px " + (i < geplaatst.length ? "solid #0f9d58" : "dashed #c9cdd6") +
        ";border-radius:9px;display:grid;place-items:center;font:700 1rem system-ui;padding:.2rem .5rem;background:#fff";
      vak.textContent = i < geplaatst.length ? geplaatst[i] : "";
      bouwvak.appendChild(vak);
    }
    poolvak.innerHTML = "";
    pool.forEach(function (p) {
      var k = document.createElement("button");
      k.type = "button"; k.className = "knopje klein";
      k.style.cssText = "padding:.55rem .8rem;font-weight:700;font-size:1rem;min-height:44px;" + (p.gebruikt ? "opacity:.3" : "");
      k.textContent = p.woord;
      k.addEventListener("click", function () { kies(p); });
      poolvak.appendChild(k);
    });
  }

  function kies(p) {
    if (klaar || p.gebruikt || geplaatst.length >= zinWoorden.length) return;
    var verwacht = zinWoorden[geplaatst.length];
    if (p.woord === verwacht) {
      p.gebruikt = true;
      geplaatst.push(p.woord);
      teken();
      if (geplaatst.length === zinWoorden.length) {
        score += 10; Speelhal.bezig(score);
        ronde++;
        if (ronde >= AANTAL) return einde();
        setTimeout(function () { if (!klaar) nieuwe(); }, 500);
      }
    } else {
      fout++;
    }
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, zetten: fout, gewonnen: score >= 20,
      detail: (score / 10) + " van " + AANTAL + " zinnen goed" });
  }

  function nieuw() {
    schud(ZINNEN);
    score = 0; ronde = 0; klaar = false; begin = Date.now(); fout = 0;
    Speelhal.bezig(0);
    nieuwe();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
