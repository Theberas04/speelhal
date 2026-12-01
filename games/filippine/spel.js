// Filippine: vind met de gegeven letters alle verborgen woorden.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var BRONNEN = [
    { bron: "PAARDEN", woorden: ["PAARD", "PAREN", "RADEN", "NADER", "RAPEN", "AREND", "PARADE", "AARDEN"] },
    { bron: "BLOEMEN", woorden: ["BLOEM", "BOMEN", "MOLEN", "NOBEL", "LEEM", "BLOEMEN"] },
    { bron: "KRAAIEN", woorden: ["KRAAI", "KRAAN", "RAKEN", "ARENA", "KAREN", "KRAAIEN"] }
  ];
  var ronde = 0, bron, woorden, gevonden, zetten, klaar;
  var sch = document.createElement("div");
  sch.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:620px";
  vlak.appendChild(sch);
  var letters = document.createElement("div");
  letters.style.cssText = "display:flex;gap:6px";
  var lijst = document.createElement("div");
  lijst.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;justify-content:center;min-height:2rem";
  var rij = document.createElement("div");
  rij.style.cssText = "display:flex;gap:6px";
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.placeholder = "typ een woord";
  invoer.style.cssText = "text-transform:uppercase;padding:.4rem .6rem;border:1px solid #c7d7ff;border-radius:8px;font-size:1rem";
  var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Probeer";
  rij.appendChild(invoer); rij.appendChild(knop);
  var meld = document.createElement("p"); meld.className = "klad";
  sch.appendChild(letters); sch.appendChild(rij); sch.appendChild(lijst); sch.appendChild(meld);

  function nieuw() {
    var set = BRONNEN[ronde % BRONNEN.length];
    ronde++;
    bron = set.bron; woorden = set.woorden;
    gevonden = {}; zetten = 0; klaar = false;
    invoer.value = "";
    meld.textContent = "Maak woorden van minstens vier letters uit: " + bron;
    Speelhal.bezig(0); teken();
  }

  function teken() {
    letters.innerHTML = "";
    bron.split("").forEach(function (l) {
      var tegel = document.createElement("span");
      tegel.textContent = l;
      tegel.style.cssText = "display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;background:#e8efff;border-radius:8px;font-weight:700";
      letters.appendChild(tegel);
    });
    lijst.innerHTML = "";
    woorden.forEach(function (w) {
      var tegel = document.createElement("span");
      tegel.textContent = gevonden[w] ? w : w.replace(/[A-Z]/g, "\u2022");
      tegel.style.cssText = "padding:.3rem .6rem;border-radius:8px;background:" + (gevonden[w] ? "#dcf5e6" : "#f1f2f7") + ";letter-spacing:.1rem";
      lijst.appendChild(tegel);
    });
  }

  function probeer() {
    if (klaar) return;
    var w = (invoer.value || "").toUpperCase().replace(/[^A-Z]/g, "");
    invoer.value = "";
    if (w.length < 4) return;
    zetten++; Speelhal.bezig(zetten);
    if (woorden.indexOf(w) >= 0 && !gevonden[w]) {
      gevonden[w] = true;
      meld.textContent = "Goed: " + w + "!";
    } else if (gevonden[w]) {
      meld.textContent = "Die had je al.";
    } else {
      meld.textContent = "Dat woord staat niet in de lijst.";
    }
    teken();
    controleer();
  }

  function controleer() {
    for (var i = 0; i < woorden.length; i++) if (!gevonden[woorden[i]]) return;
    klaar = true;
    meld.textContent = "Alle woorden gevonden!";
    Speelhal.klaar({ score: 0, zetten: zetten, gewonnen: true, detail: woorden.length + " woorden" });
  }

  knop.addEventListener("click", probeer);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") probeer(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
