// Letters rapen: planten. Tik letters en maak woorden uit het thema.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var LETTERS = ["z", "a", "a", "d", "s", "t", "e", "e", "l", "i", "r", "i", "s", "b", "l", "a", "d", "k", "l", "o", "v", "e", "r"], WOORDEN = ["blad", "iris", "klaver", "steel", "zaad"];
  var gevonden = [], huidig = "", klaar = false, begin = Date.now();
  var lijst = document.createElement("p"); lijst.className = "klad";
  var bouw = document.createElement("p"); bouw.style.cssText = "font-size:1.6rem;font-weight:700;text-align:center;min-height:2rem;letter-spacing:.3rem;color:#2563eb;";
  var bord = document.createElement("div"); bord.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;justify-content:center;max-width:480px;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(lijst); vlak.appendChild(bouw); vlak.appendChild(bord); vlak.appendChild(melding);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function isPrefix(s) {
    for (var i = 0; i < WOORDEN.length; i++) if (gevonden.indexOf(WOORDEN[i]) < 0 && WOORDEN[i].indexOf(s) === 0) return true;
    return false;
  }
  function kies(l) {
    if (klaar) return;
    huidig += l;
    bouw.textContent = huidig;
    if (WOORDEN.indexOf(huidig) >= 0 && gevonden.indexOf(huidig) < 0) {
      gevonden.push(huidig);
      melding.textContent = "Goed: " + huidig + "!";
      huidig = "";
      bouw.textContent = "";
      Speelhal.bezig(gevonden.length);
      toonLijst();
      if (gevonden.length === WOORDEN.length) {
        klaar = true;
        Speelhal.klaar({ score: gevonden.length, tijdMs: Date.now() - begin, zetten: gevonden.length, gewonnen: true, detail: "alle " + WOORDEN.length + " woorden gevonden" });
      }
      return;
    }
    if (!isPrefix(huidig)) { huidig = ""; bouw.textContent = ""; melding.textContent = "Geen woord begint zo."; }
  }
  function toonLijst() {
    var rest = WOORDEN.filter(function (w) { return gevonden.indexOf(w) < 0; });
    lijst.textContent = "Nog te vinden (" + rest.length + "): " + rest.join(", ");
  }
  function nieuw() {
    gevonden = []; huidig = ""; klaar = false; begin = Date.now();
    Speelhal.bezig(0);
    melding.textContent = "";
    toonLijst();
    bord.innerHTML = "";
    schud(LETTERS.slice()).forEach(function (l) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "aspect-ratio:auto;padding:14px 16px;font-size:1.2rem;font-weight:700;text-transform:uppercase;";
      b.textContent = l;
      b.addEventListener("click", function () { kies(l); });
      bord.appendChild(b);
    });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
