// Zinnen maken: feestdagen -- tik de woorden in de goede volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ZINNEN = [["de", "kerstboom", "staat", "in", "de", "kamer"], ["sinterklaas", "komt", "met", "cadeautjes"], ["ik", "eet", "een", "oliebol", "op", "oudjaar"], ["de", "paashaas", "verstopt", "eieren", "in", "de", "tuin"], ["we", "hangen", "een", "slinger", "op"], ["het", "vuurwerk", "knalt", "in", "de", "lucht"]];
  var nr = 0, score = 0, klaar = false, gekozen = [], begin = 0, bezig = false;

  var doos = document.createElement("div");
  doos.style.cssText = "display:flex;flex-direction:column;gap:.7rem;align-items:center;";
  vlak.appendChild(doos);
  var teller = document.createElement("p"); teller.className = "klad";
  var bouw = document.createElement("p");
  bouw.style.cssText = "font-size:1.15rem;font-weight:600;min-height:1.6rem;margin:.2rem 0;text-align:center;";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(3,minmax(80px,120px));gap:.5rem;";
  doos.appendChild(teller); doos.appendChild(bouw); doos.appendChild(rooster);

  function teken() {
    if (klaar) return;
    var zin = ZINNEN[nr];
    teller.textContent = "Zin " + (nr + 1) + " van " + ZINNEN.length;
    bouw.textContent = gekozen.length ? gekozen.join(" ") : "...";
    rooster.innerHTML = "";
    var bak = zin.slice();
    bak.sort(function () { return Math.random() - 0.5; });
    bak.forEach(function (w, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "min-height:48px;font-size:.95rem;padding:.4rem;";
      b.textContent = w;
      b.addEventListener("click", (function (w2) { return function () { tik(w2); }; })(w));
      rooster.appendChild(b);
    });
  }
  function tik(w) {
    if (klaar || bezig) return;
    gekozen.push(w);
    bouw.textContent = gekozen.join(" ");
    if (gekozen.length === ZINNEN[nr].length) {
      var goed = gekozen.every(function (x, k) { return x === ZINNEN[nr][k]; });
      if (goed) {
        score += 10; Speelhal.bezig(score); nr += 1; gekozen = [];
        if (nr >= ZINNEN.length) { einde(); return; }
        teken();
      } else {
        bezig = true; bouw.style.color = "#c0272d";
        setTimeout(function () { gekozen = []; bouw.style.color = ""; bezig = false; teken(); }, 700);
      }
    }
  }
  function einde() {
    klaar = true; bouw.textContent = "Alle zinnen goed!"; rooster.innerHTML = "";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, zetten: ZINNEN.length, gewonnen: true, detail: ZINNEN.length + " zinnen" });
  }
  function nieuw() {
    nr = 0; score = 0; klaar = false; gekozen = []; bezig = false; begin = Date.now();
    Speelhal.bezig(0); teken();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();