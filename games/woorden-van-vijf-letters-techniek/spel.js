// Woorden van vijf letters: techniek: maak woorden van vijf letters.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");

  var WOORDEN = ["motor", "robot", "laser", "diode", "kabel", "hamer"];
  var LETTERS = ["m", "o", "t", "o", "r", "r", "o", "b", "o", "t", "l", "a", "s", "e", "r", "d", "i", "o", "d", "e", "k", "a", "b", "e", "l", "h", "a", "m", "e", "r"];
  var gebouwd = [], gevonden = [], punten = 0, klaar = false;
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  uitleg.textContent = "Maak deze vijfletterwoorden: " + WOORDEN.join(", ");
  var pool = document.createElement("div");
  pool.className = "row";
  pool.style.marginTop = "12px";
  var uitvak = document.createElement("p");
  uitvak.style.cssText = "font-size:1.6rem;letter-spacing:6px;font-weight:700;margin:12px 0;min-height:36px;";
  var rij = document.createElement("div");
  rij.className = "row";
  var wis = document.createElement("button");
  wis.className = "knopje"; wis.textContent = "Wis";
  wis.addEventListener("click", function () { gebouwd = []; teken(); });
  var knop = document.createElement("button");
  knop.className = "knopje"; knop.textContent = "Klaar";
  knop.addEventListener("click", controleer);
  rij.appendChild(wis); rij.appendChild(knop);
  var melding = document.createElement("p");
  melding.className = "klein";
  vlak.appendChild(uitleg); vlak.appendChild(pool); vlak.appendChild(uitvak); vlak.appendChild(rij); vlak.appendChild(melding);

  function nieuw() { gebouwd = []; gevonden = []; punten = 0; klaar = false; melding.textContent = ""; Speelhal.bezig(0); teken(); }
  function teken() {
    pool.innerHTML = "";
    LETTERS.forEach(function (ch, i) {
      var b = document.createElement("button");
      b.className = "knopje"; b.textContent = ch.toUpperCase();
      b.style.cssText = "width:40px;height:44px;padding:0;";
      b.addEventListener("click", function () { kies(ch, i); });
      pool.appendChild(b);
    });
    uitvak.textContent = gebouwd.map(function (i) { return LETTERS[i].toUpperCase(); }).join(" ");
    melding.textContent = "Gevonden: " + (gevonden.join(", ") || "nog niets");
  }
  function kies(ch, i) {
    if (klaar) return;
    if (gebouwd.indexOf(i) >= 0 || gebouwd.length >= 5) return;
    gebouwd.push(i); teken();
  }
  function controleer() {
    if (klaar) return;
    var w = gebouwd.map(function (i) { return LETTERS[i]; }).join("");
    if (w.length === 5 && WOORDEN.indexOf(w) >= 0 && gevonden.indexOf(w) < 0) {
      gevonden.push(w); punten += 10; Speelhal.bezig(punten);
      melding.style.color = "#0f9d58"; melding.textContent = "Goed: " + w;
      gebouwd = []; teken();
      if (gevonden.length >= WOORDEN.length) {
        klaar = true; Speelhal.klaar({ score: punten, zetten: gevonden.length, gewonnen: true, detail: "alle vijfletterwoorden gemaakt" });
      }
    } else {
      melding.style.color = "#c0272d"; melding.textContent = "Dat is geen (nieuw) woord van vijf letters.";
      gebouwd = []; teken();
    }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
