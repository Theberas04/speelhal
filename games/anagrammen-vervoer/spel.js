(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [["FIETS", "twee wielen met trappers"], ["TREIN", "rijdt op rails"], ["SCOOTER", "twee wielen met motor"], ["RAKET", "gaat de ruimte in"], ["TRACTOR", "werkt op de boerderij"], ["BOOT", "vaart op het water"], ["HELIKOPTER", "heeft een rotor"], ["VLIEGTUIG", "vliegt door de lucht"]];
  var AANTAL = WOORDEN.length;
  var ronde = 0, goed = 0, klaar = false, begintijd = 0, huidig = "";

  var klad = document.createElement("p");
  klad.className = "klad";
  var hussel = document.createElement("h2");
  hussel.style.cssText = "letter-spacing:.4rem;font-size:1.9rem;margin:.4rem 0;text-align:center;text-transform:uppercase;";
  var invoer = document.createElement("input");
  invoer.type = "text";
  invoer.setAttribute("autocapitalize", "characters");
  invoer.setAttribute("autocomplete", "off");
  invoer.style.cssText = "font-size:1.4rem;padding:.5rem;border-radius:10px;border:1px solid #e6e8f0;text-align:center;text-transform:uppercase;max-width:260px;";
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein";
  knop.textContent = "Controleer";
  knop.style.cssText = "font-size:1.05rem;min-height:48px;padding:.5rem 1.1rem;";
  var rij = document.createElement("div");
  rij.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:center;align-items:center;";
  rij.appendChild(invoer);
  rij.appendChild(knop);
  vlak.appendChild(klad);
  vlak.appendChild(hussel);
  vlak.appendChild(rij);

  function schud(w) {
    var letters = w.split(""), uit = w, poging = 0;
    while (uit === w && poging < 30) {
      letters.sort(function () { return Math.random() - 0.5; });
      uit = letters.join("");
      poging++;
    }
    return uit;
  }

  function volgende() {
    if (ronde >= AANTAL) return einde();
    huidig = WOORDEN[ronde][0];
    hussel.textContent = schud(huidig);
    klad.textContent = "Woord " + (ronde + 1) + " van " + AANTAL + " -- " + WOORDEN[ronde][1];
    invoer.value = "";
  }

  function nieuw() {
    ronde = 0; goed = 0; klaar = false; begintijd = Date.now();
    Speelhal.bezig(0);
    volgende();
  }

  function controleer() {
    if (klaar) return;
    var g = (invoer.value || "").trim().toUpperCase();
    if (g === huidig) {
      goed++;
      Speelhal.bezig(goed * 10);
      ronde++;
      volgende();
    } else {
      invoer.style.borderColor = "#c0272d";
      setTimeout(function () { invoer.style.borderColor = "#e6e8f0"; }, 500);
    }
  }

  function einde() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({
      score: goed * 10,
      tijdMs: Date.now() - begintijd,
      zetten: goed,
      gewonnen: goed >= Math.ceil(AANTAL * 0.6),
      detail: goed + " van " + AANTAL + " woorden goed"
    });
  }

  knop.addEventListener("click", controleer);
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") controleer(); });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
