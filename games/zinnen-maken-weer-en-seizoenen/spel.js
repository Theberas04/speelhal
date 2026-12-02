// Zinnen maken: weer en seizoenen. Tik de woorden in de goede volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var ZINNEN = [["het", "regent", "hard", "buiten"], ["in", "de", "winter", "valt", "sneeuw"], ["de", "zon", "schijnt", "in", "de", "zomer"], ["ik", "neem", "een", "paraplu", "mee"], ["na", "de", "regen", "komt", "een", "regenboog"], ["in", "de", "herfst", "waaien", "de", "bladeren"]];
  var nr = 0, score = 0, klaar = false, gekozen = [], begin = 0, bezig = false;

  var doos = document.createElement("div");
  doos.style.cssText = "display:flex;flex-direction:column;gap:.7rem;align-items:center;";
  vlak.appendChild(doos);
  var teller = document.createElement("p");
  teller.className = "klad";
  var bouw = document.createElement("p");
  bouw.style.cssText = "font-size:1.15rem;font-weight:600;min-height:1.6rem;margin:.2rem 0;text-align:center;";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(3,minmax(80px,120px));gap:.5rem;";
  doos.appendChild(teller);
  doos.appendChild(bouw);
  doos.appendChild(rooster);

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
      b.type = "button";
      b.className = "knopje klein";
      b.style.cssText = "min-height:48px;font-size:.95rem;padding:.4rem;";
      b.textContent = w;
      b.addEventListener("click", (function (idx) { return function () { tik(bak, idx); }; })(i));
      rooster.appendChild(b);
    });
  }
  function tik(bak, i) {
    if (klaar || bezig) return;
    gekozen.push(bak[i]);
    bouw.textContent = gekozen.join(" ");
    if (gekozen.length === ZINNEN[nr].length) {
      var goed = gekozen.every(function (w, k) { return w === ZINNEN[nr][k]; });
      if (goed) {
        score += 10;
        Speelhal.bezig(score);
        nr += 1;
        gekozen = [];
        if (nr >= ZINNEN.length) { einde(); return; }
        teken();
      } else {
        bezig = true;
        bouw.style.color = "#c0272d";
        setTimeout(function () { gekozen = []; bouw.style.color = ""; bezig = false; teken(); }, 700);
      }
    }
  }
  function einde() {
    klaar = true;
    bouw.textContent = "Alle zinnen goed!";
    rooster.innerHTML = "";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, zetten: ZINNEN.length, gewonnen: true,
      detail: ZINNEN.length + " zinnen" });
  }
  function nieuw() {
    nr = 0; score = 0; klaar = false; gekozen = []; bezig = false; begin = Date.now();
    Speelhal.bezig(0);
    teken();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
