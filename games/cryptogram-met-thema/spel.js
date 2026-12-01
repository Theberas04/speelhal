// cryptogram-met-thema: elke letter is een plaats opgeschoven, decodeer het woord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["WATER", "BLOEM", "REGEN", "WOLK", "DIJK"];
  var ronde, score, klaar;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:14px;align-items:center;max-width:640px;width:100%";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function codeer(woord) {
    return woord.split("").map(function (l) {
      var c = l.charCodeAt(0) - 65;
      return String.fromCharCode(65 + (c + 1) % 26);
    }).join("");
  }

  function nieuw() {
    ronde = 0; score = 0; klaar = false;
    Speelhal.bezig(0);
    teken();
  }

  function probeer(invoer) {
    if (klaar) return;
    var gok = (invoer.value || "").toUpperCase().replace(/[^A-Z]/g, "");
    if (gok === WOORDEN[ronde]) {
      score += 20; Speelhal.bezig(score); klad.textContent = "Goed gedecodeerd!";
      ronde++;
      if (ronde >= WOORDEN.length) return einde();
    } else {
      klad.textContent = "Nog niet. Verschuif elke letter een stap terug in het alfabet.";
    }
    teken();
  }

  function einde() {
    klaar = true;
    klad.textContent = "Alle cryptogrammen gekraakt! " + score + " punten.";
    Speelhal.klaar({ score: score, gewonnen: true, detail: WOORDEN.length + " opgelost" });
  }

  function teken() {
    scherm.innerHTML = "";
    var teller = document.createElement("p");
    teller.className = "klad";
    teller.textContent = "Opdracht " + (ronde + 1) + " van " + WOORDEN.length + " (thema: water en weer)";
    scherm.appendChild(teller);
    var geheim = document.createElement("p");
    geheim.style.cssText = "font-family:monospace;font-size:2rem;letter-spacing:.4rem;font-weight:700";
    geheim.textContent = codeer(WOORDEN[ronde]);
    scherm.appendChild(geheim);
    var invoer = document.createElement("input");
    invoer.type = "text";
    invoer.placeholder = "jouw oplossing";
    invoer.style.cssText = "font:inherit;padding:.4rem .6rem;border:1px solid #d5d9e4;border-radius:8px;text-transform:uppercase";
    invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") probeer(invoer); });
    var knop = document.createElement("button");
    knop.type = "button"; knop.className = "knopje klein";
    knop.textContent = "Controleer";
    knop.addEventListener("click", function () { probeer(invoer); });
    scherm.appendChild(invoer); scherm.appendChild(knop);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
