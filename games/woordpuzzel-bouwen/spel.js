// Woordpuzzel bouwen: bouw woorden uit de gegeven letters.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var LETTERS = "SPELEN";
  var WOORDEN = ["spel", "pen", "les", "lens", "nep", "pels", "snel", "speel", "sleep", "eens"];
  var TIJD = 60;
  var gevonden, resterend, timer, klaar;
  var kader = document.createElement("div");
  kader.style.cssText = "max-width:480px;width:100%;display:flex;flex-direction:column;gap:.7rem;align-items:center;";
  vlak.appendChild(kader);
  var klokVak = document.createElement("p");
  klokVak.style.cssText = "margin:0;font-weight:700;";
  kader.appendChild(klokVak);
  var letters = document.createElement("p");
  letters.style.cssText = "margin:0;font-size:1.5rem;font-weight:700;letter-spacing:.25em;";
  letters.textContent = LETTERS.split("").join(" ");
  kader.appendChild(letters);
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.autocapitalize = "off"; invoer.autocomplete = "off";
  invoer.style.cssText = "font:inherit;font-size:1.1rem;padding:.5rem .7rem;border:1px solid #e6e8f0;border-radius:9px;width:70%;text-align:center;";
  kader.appendChild(invoer);
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Probeer";
  knop.style.cssText = "aspect-ratio:auto;padding:.5rem .9rem;";
  kader.appendChild(knop);
  var lijst = document.createElement("p");
  lijst.className = "klad"; lijst.style.margin = "0"; lijst.style.textAlign = "center";
  kader.appendChild(lijst);
  var tussen = document.createElement("p");
  tussen.className = "klad"; tussen.style.margin = "0"; tussen.style.minHeight = "1.2em";
  kader.appendChild(tussen);

  function kanVormen(w) {
    var pool = LETTERS.split("");
    for (var i = 0; i < w.length; i++) {
      var j = pool.indexOf(w[i].toUpperCase());
      if (j < 0) return false;
      pool.splice(j, 1);
    }
    return w.length >= 3;
  }
  function probeer() {
    if (klaar) return;
    var w = invoer.value.trim().toLowerCase();
    invoer.value = "";
    if (!w) return;
    if (w.length < 3) { tussen.textContent = "Minimaal drie letters."; return; }
    if (!kanVormen(w)) { tussen.textContent = "Dat kan niet met deze letters."; return; }
    if (gevonden.indexOf(w) >= 0) { tussen.textContent = "Die had je al."; return; }
    if (WOORDEN.indexOf(w) < 0) { tussen.textContent = "Dat is geen woord uit de lijst."; return; }
    gevonden.push(w);
    Speelhal.bezig(gevonden.length);
    tussen.textContent = "Goed: " + w + "!";
    toonLijst();
    if (gevonden.length === WOORDEN.length) einde();
  }
  function toonLijst() { lijst.textContent = "Gevonden (" + gevonden.length + "): " + gevonden.join(", "); }
  function nieuw() {
    gevonden = []; klaar = false; resterend = TIJD;
    if (timer) clearInterval(timer);
    klokVak.textContent = "Tijd: " + resterend + " s";
    tussen.textContent = "Maak woorden van minstens drie letters.";
    lijst.textContent = "Nog niets gevonden.";
    invoer.value = ""; invoer.disabled = false;
    Speelhal.bezig(0); invoer.focus();
    timer = setInterval(function () {
      if (klaar) return;
      resterend--; klokVak.textContent = "Tijd: " + resterend + " s";
      if (resterend <= 0) einde();
    }, 1000);
  }
  function einde() {
    klaar = true; clearInterval(timer);
    invoer.disabled = true;
    tussen.textContent = "Klaar: " + gevonden.length + " van de " + WOORDEN.length + " woorden.";
    Speelhal.klaar({ score: gevonden.length * 10, tijdMs: TIJD * 1000, zetten: gevonden.length, gewonnen: gevonden.length >= 4, detail: gevonden.length + " woorden gevonden" });
  }
  knop.addEventListener("click", probeer);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") probeer(); });
  window.spelOpnieuw = nieuw; nieuw();
})();