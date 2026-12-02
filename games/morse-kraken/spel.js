// Morse kraken: lees de morsecode en typ de letters die erbij horen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var MORSE = { A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....", I: "..",
    J: ".---", K: "-.-", L: ".-..", M: "--", N: "-.", O: "---", P: ".--.", Q: "--.-", R: ".-.", S: "...",
    T: "-", U: "..-", V: "...-", W: ".--", X: "-..-", Y: "-.--", Z: "--.." };
  var WOORDEN = ["KAT", "MOL", "SOM", "TAND", "POES", "KAAS", "BROOD", "VIS", "MAAN", "WATER"];
  var rijen, klaar, zetten, meld;

  function codeer(woord) {
    return woord.split("").map(function (ch) { return MORSE[ch] || ""; }).join("   ");
  }

  function nieuw() {
    vlak.innerHTML = "";
    klaar = false; zetten = 0;
    rijen = [];
    var bank = WOORDEN.slice();
    for (var i = bank.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = bank[i]; bank[i] = bank[j]; bank[j] = t;
    }
    var kader = document.createElement("div");
    kader.style.display = "grid";
    kader.style.gap = "12px";
    kader.style.maxWidth = "640px";
    bank.slice(0, 4).forEach(function (woord) {
      var rij = document.createElement("div");
      rij.style.display = "flex";
      rij.style.alignItems = "center";
      rij.style.gap = "14px";
      var code = document.createElement("span");
      code.textContent = codeer(woord);
      code.style.cssText = "font-family:monospace;font-size:1.05rem;letter-spacing:2px;min-width:250px;";
      var input = document.createElement("input");
      input.maxLength = woord.length;
      input.style.cssText = "width:" + (woord.length * 30) + "px;padding:.3rem;border:1px solid #cbd5e1;border-radius:8px;font:inherit;text-transform:uppercase;";
      input.addEventListener("input", function () { input.value = input.value.toUpperCase().replace(/[^A-Z]/g, ""); });
      input.addEventListener("keydown", function (e) { if (e.key === "Enter") controleer(); });
      rij.appendChild(code);
      rij.appendChild(input);
      kader.appendChild(rij);
      rijen.push({ input: input, woord: woord });
    });
    vlak.appendChild(kader);

    var houder = document.createElement("div");
    houder.style.marginTop = "14px";
    var knop = document.createElement("button");
    knop.className = "knopje klein";
    knop.textContent = "Controleer";
    knop.addEventListener("click", controleer);
    houder.appendChild(knop);
    meld = document.createElement("p");
    meld.className = "klad";
    houder.appendChild(meld);
    vlak.appendChild(houder);
    Speelhal.bezig(0);
  }

  function controleer() {
    if (klaar) return;
    zetten++;
    var goed = 0;
    rijen.forEach(function (r) {
      if (r.input.value.toUpperCase() === r.woord) { goed++; r.input.style.borderColor = "#0f9d58"; }
      else r.input.style.borderColor = "#dc2626";
    });
    Speelhal.bezig(goed * 25);
    meld.textContent = goed + " van " + rijen.length + " woorden goed.";
    if (goed === rijen.length) {
      klaar = true;
      Speelhal.klaar({ score: goed * 25, zetten: zetten, gewonnen: true, detail: "morsecode gekraakt" });
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
