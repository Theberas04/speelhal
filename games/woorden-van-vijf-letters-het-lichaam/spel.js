// Woorden van vijf letters: het lichaam. Welk woord kun je met de letters maken?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var POOL = ["SPIER", "BLOED", "ZENUW", "ORGAN", "PEZEN", "ADERS", "ENKEL", "LEVER", "NAVEL"];
  var AANTAL = 8;
  var score = 0, ronde = 0, klaar = false, wacht = false, begin = Date.now();

  var kop = document.createElement("p"); kop.className = "klad"; vlak.appendChild(kop);
  var letters = document.createElement("p");
  letters.style.cssText = "font:700 2rem system-ui;letter-spacing:.5em;text-align:center;margin:.4rem 0";
  vlak.appendChild(letters);
  var knoppen = document.createElement("div");
  knoppen.style.cssText = "display:flex;gap:10px;justify-content:center;flex-wrap:wrap";
  vlak.appendChild(knoppen);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function sorteer(w) { return w.split("").sort().join(""); }

  function toon() {
    if (ronde >= AANTAL) return einde();
    var doel = POOL[Math.floor(Math.random() * POOL.length)];
    var sleutel = sorteer(doel);
    var opties = [doel];
    var poging = 0;
    while (opties.length < 4 && poging++ < 60) {
      var d = POOL[Math.floor(Math.random() * POOL.length)];
      if (opties.indexOf(d) < 0 && sorteer(d) !== sleutel) opties.push(d);
    }
    kop.textContent = "Ronde " + (ronde + 1) + " van " + AANTAL + " \u2014 welk woord kun je maken?";
    letters.textContent = schud(doel.split("")).join(" ");
    knoppen.innerHTML = "";
    wacht = false;
    schud(opties).forEach(function (o) {
      var k = document.createElement("button");
      k.type = "button"; k.className = "knopje klein";
      k.style.cssText = "padding:.8rem 1rem;font:700 1.2rem system-ui;min-width:110px;min-height:56px";
      k.textContent = o;
      k.addEventListener("click", function () { kies(o, doel); });
      knoppen.appendChild(k);
    });
  }

  function kies(gekozen, doel) {
    if (klaar || wacht) return;
    wacht = true;
    if (gekozen === doel) { score += 10; Speelhal.bezig(score); }
    ronde++;
    setTimeout(function () { if (!klaar) toon(); }, 350);
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, zetten: AANTAL,
      gewonnen: score >= 40, detail: (score / 10) + " van " + AANTAL + " goed" });
  }

  function nieuw() {
    score = 0; ronde = 0; klaar = false; begin = Date.now();
    Speelhal.bezig(0);
    toon();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
