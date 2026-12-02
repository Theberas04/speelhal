// Zinnen maken: eten en drinken. Tik de woorden in de goede volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ZINNEN = [["ik", "eet", "een", "appel"], ["de", "soep", "is", "warm"], ["wij", "drinken", "melk"], ["zij", "bakt", "een", "koek"], ["hij", "smeert", "jam", "op", "brood"], ["de", "kaas", "komt", "van", "melk"], ["wij", "eten", "rijst", "met", "groente"], ["het", "water", "is", "koud"]];
  var nr, score, klaar, gekozen;

  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:600px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function schud(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function nieuw() { nr = 0; score = 0; klaar = false; gekozen = []; Speelhal.bezig(0); toon(); }

  function toon() {
    scherm.innerHTML = "";
    if (nr >= ZINNEN.length) { einde(); return; }
    var doel = ZINNEN[nr];

    var kop = document.createElement("div");
    kop.style.cssText = "font:600 .95rem system-ui;color:#6b7280";
    kop.textContent = "Zin " + (nr + 1) + " van " + ZINNEN.length + " -- score " + score;
    scherm.appendChild(kop);

    var bouw = document.createElement("div");
    bouw.style.cssText = "min-height:2.2rem;font:600 1.15rem system-ui;padding:.4rem .8rem;" +
      "border:1px dashed #cbd2e0;border-radius:10px;width:100%;text-align:center";
    bouw.textContent = gekozen.join(" ") || "...";
    scherm.appendChild(bouw);

    var chips = document.createElement("div");
    chips.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;justify-content:center";
    schud(doel).forEach(function (w) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje klein";
      b.textContent = w;
      b.addEventListener("click", function () { kies(w); });
      chips.appendChild(b);
    });
    var wis = document.createElement("button");
    wis.type = "button";
    wis.className = "knopje klein";
    wis.textContent = "Leegmaken";
    wis.addEventListener("click", function () { if (!klaar) { gekozen = []; toon(); } });
    chips.appendChild(wis);
    scherm.appendChild(chips);
  }

  function kies(w) {
    if (klaar) return;
    var doel = ZINNEN[nr];
    gekozen.push(w);
    var tekst = gekozen.join(" ");
    if (tekst === doel.join(" ")) {
      score += 10; Speelhal.bezig(score);
      klad.textContent = "Goed: " + tekst + ".";
      nr++; gekozen = []; toon();
    } else if (doel.join(" ").indexOf(tekst) === 0) {
      klad.textContent = "Bijna goed...";
      toon();
    } else {
      score = Math.max(0, score - 3); Speelhal.bezig(score);
      klad.textContent = "Dat is niet de goede volgorde. Probeer opnieuw.";
      gekozen = []; toon();
    }
  }

  function einde() {
    klaar = true;
    klad.textContent = "Klaar: " + score + " punten.";
    Speelhal.klaar({ score: score, zetten: ZINNEN.length, gewonnen: score > 0, detail: score + " punten" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
