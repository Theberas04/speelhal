// doorloper-met-hints: vul het kruiswoord; de hintknop onthult een letter.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [{"woord": "BRUG", "lengte": 4, "clue": "verbindt twee oevers"}, {"woord": "KLOK", "lengte": 4, "clue": "wijst de tijd in de toren"}, {"woord": "VIS", "lengte": 3, "clue": "zwemt in de sloot"}, {"woord": "MELK", "lengte": 4, "clue": "witte drank van de koe"}, {"woord": "ZON", "lengte": 3, "clue": "schijnt overdag aan de hemel"}, {"woord": "MAAN", "lengte": 4, "clue": "licht in de nacht"}];
  var gedaan, hints, actief, beginTijd, klaar;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;max-width:640px;width:100%";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    gedaan = new Array(WOORDEN.length).fill(false);
    hints = 0; actief = 0; klaar = false; beginTijd = Date.now();
    klad.textContent = "Kies een omschrijving en typ het woord. Vast? Gebruik een hint.";
    Speelhal.bezig(0);
    teken();
  }

  function hint() {
    if (klaar) return;
    hints++;
    klad.textContent = "Hint " + hints + ": het woord bij de gekozen omschrijving begint met " + WOORDEN[actief].woord.charAt(0) + ".";
  }

  function probeer(invoer) {
    if (klaar) return;
    if ((invoer.value || "").toUpperCase().replace(/[^A-Z]/g, "") === WOORDEN[actief].woord) {
      gedaan[actief] = true;
      invoer.value = "";
      klad.textContent = "Goed!";
      if (gedaan.every(Boolean)) return einde();
      while (gedaan[actief]) actief = (actief + 1) % WOORDEN.length;
    } else {
      klad.textContent = "Nog niet goed (" + WOORDEN[actief].lengte + " letters).";
    }
    teken();
  }

  function einde() {
    klaar = true;
    var ms = Date.now() - beginTijd;
    klad.textContent = "Klaar! Met " + hints + " hint(s).";
    Speelhal.klaar({ score: Math.max(10, 600 - Math.round(ms / 1000)), tijdMs: ms, gewonnen: true, detail: hints + " hints" });
  }

  function teken() {
    scherm.innerHTML = "";
    WOORDEN.forEach(function (w, i) {
      var knop = document.createElement("button");
      knop.type = "button"; knop.className = "knopje klein";
      knop.style.cssText = "text-align:left;width:100%;" + (i === actief && !gedaan[i] ? "border-color:#2563eb;" : "") +
        (gedaan[i] ? "color:#0f9d58;" : "");
      knop.textContent = (gedaan[i] ? "[x] " : "[ ] ") + w.clue + " (" + w.lengte + " letters)";
      knop.disabled = gedaan[i];
      (function (index) { knop.addEventListener("click", function () { actief = index; teken(); }); })(i);
      scherm.appendChild(knop);
    });
    var rij = document.createElement("div");
    rij.style.cssText = "display:flex;gap:6px";
    var invoer = document.createElement("input");
    invoer.type = "text";
    invoer.placeholder = "jouw woord";
    invoer.style.cssText = "flex:1;font:inherit;padding:.4rem .6rem;border:1px solid #d5d9e4;border-radius:8px";
    invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") probeer(invoer); });
    var hulp = document.createElement("button");
    hulp.type = "button"; hulp.className = "knopje klein";
    hulp.textContent = "Hint";
    hulp.addEventListener("click", hint);
    rij.appendChild(invoer); rij.appendChild(hulp);
    scherm.appendChild(rij);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
