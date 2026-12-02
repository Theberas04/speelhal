// Anagrammen: muziek. Hussel de letters terug naar het woord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["gitaar", "piano", "viool", "drumstel", "fluit", "trompet", "harp", "cello", "klarinet", "tuba",
    "saxofoon", "accordeon", "dirigent", "orkest", "tamboerijn", "mondharmonica"];
  var woord, gehusseld, score, rest, klaar, klokLoop, gehad, beginTijd;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center;max-width:560px";
  var klad = document.createElement("p");
  klad.className = "klad";
  var letters = document.createElement("div");
  letters.style.cssText = "font:700 2rem system-ui;letter-spacing:.3rem;text-transform:uppercase;text-align:center";
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.autocapitalize = "off";
  invoer.style.cssText = "font:600 1.3rem system-ui;padding:.5rem .8rem;border:1px solid #e6e8f0;border-radius:10px;text-align:center";
  invoer.placeholder = "typ het woord";
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Raden";
  scherm.appendChild(letters); scherm.appendChild(invoer); scherm.appendChild(knop); scherm.appendChild(klad);
  vlak.appendChild(scherm);

  function hussel(w) {
    var a = w.split(""), uit;
    do { uit = a.slice().sort(function () { return Math.random() - 0.5; }).join(""); } while (uit === w);
    return uit;
  }

  function nieuw() {
    score = 0; rest = 90; klaar = false; gehad = {}; beginTijd = Date.now();
    Speelhal.bezig(0);
    volgendWoord();
    clearInterval(klokLoop);
    klokLoop = setInterval(function () {
      rest -= 1;
      klad.textContent = "Nog " + rest + " seconden -- score " + score;
      if (rest <= 0) einde();
    }, 1000);
  }

  function volgendWoord() {
    var vrij = WOORDEN.filter(function (w) { return !gehad[w]; });
    if (!vrij.length) return einde();
    woord = vrij[Math.floor(Math.random() * vrij.length)];
    gehusseld = hussel(woord);
    invoer.value = "";
    letters.textContent = gehusseld;
    invoer.focus();
  }

  function raad() {
    if (klaar) return;
    if (invoer.value.trim().toLowerCase() === woord) {
      score += woord.length * 5;
      Speelhal.bezig(score);
      gehad[woord] = true;
      klad.textContent = "Goed! Score " + score;
      volgendWoord();
    } else {
      invoer.value = "";
      invoer.placeholder = "nog niet...";
    }
  }

  function einde() {
    if (klaar) return;
    klaar = true;
    clearInterval(klokLoop);
    klad.textContent = "Klaar: " + score + " punten.";
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, gewonnen: true, detail: score + " punten" });
  }

  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") raad(); });
  knop.addEventListener("click", raad);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
