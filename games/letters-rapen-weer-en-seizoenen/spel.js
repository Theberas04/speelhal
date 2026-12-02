// Letters rapen: weer en seizoenen. Tik de letters in de goede volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["regenboog", "sneeuwpop", "zonneschijn", "paraplu", "hittegolf", "windhoos"];
  var nr = 0, score = 0, klaar = false, gekozen = "", begin = 0, bezig = false;

  var doos = document.createElement("div");
  doos.style.cssText = "display:flex;flex-direction:column;gap:.7rem;align-items:center;";
  vlak.appendChild(doos);
  var teller = document.createElement("p");
  teller.className = "klad";
  var hint = document.createElement("p");
  hint.className = "klad";
  var bouw = document.createElement("p");
  bouw.style.cssText = "font-size:1.7rem;font-weight:700;letter-spacing:.35rem;min-height:2rem;margin:.2rem 0;";
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.cssText = "grid-template-columns:repeat(4,minmax(56px,72px));gap:.4rem;";
  doos.appendChild(teller);
  doos.appendChild(hint);
  doos.appendChild(bouw);
  doos.appendChild(rooster);

  function teken() {
    if (klaar) return;
    var woord = WOORDEN[nr];
    teller.textContent = "Woord " + (nr + 1) + " van " + WOORDEN.length;
    hint.textContent = "Het woord begint met de letter '" + woord.charAt(0) + "'.";
    bouw.textContent = gekozen || new Array(woord.length + 1).join("_ ");
    rooster.innerHTML = "";
    var letters = woord.split("");
    var bak = letters.slice();
    bak.sort(function () { return Math.random() - 0.5; });
    if (bak.join("") === woord && woord.length > 1) bak.reverse();
    bak.forEach(function (ch, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.style.cssText = "min-height:52px;font-size:1.3rem;font-weight:700;";
      b.textContent = ch;
      b.addEventListener("click", (function (idx) { return function () { tik(bak, idx); }; })(i));
      rooster.appendChild(b);
    });
  }
  function tik(bak, i) {
    if (klaar || bezig) return;
    gekozen += bak[i];
    bouw.textContent = gekozen;
    var woord = WOORDEN[nr];
    if (gekozen.length === woord.length) {
      if (gekozen === woord) {
        score += 10;
        Speelhal.bezig(score);
        nr += 1;
        gekozen = "";
        if (nr >= WOORDEN.length) { einde(); return; }
        teken();
      } else {
        bezig = true;
        bouw.style.color = "#c0272d";
        setTimeout(function () { gekozen = ""; bouw.style.color = ""; bezig = false; teken(); }, 700);
      }
    }
  }
  function einde() {
    klaar = true;
    bouw.textContent = "Alle woorden gemaakt!";
    rooster.innerHTML = "";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, zetten: WOORDEN.length, gewonnen: true,
      detail: WOORDEN.length + " woorden gemaakt" });
  }
  function nieuw() {
    nr = 0; score = 0; klaar = false; gekozen = ""; bezig = false; begin = Date.now();
    Speelhal.bezig(0);
    teken();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
