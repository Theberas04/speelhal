// Water schenken: schenk tot je precies de juiste hoeveelheid hebt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CAP = [3, 5], DOEL = 4;
  var kan, zetten, afgelopen;

  var scherm = document.createElement("div");
  scherm.style.cssText = "font-size:1.5rem;font-weight:700;text-align:center;min-height:2rem;";
  vlak.appendChild(scherm);

  var regel = document.createElement("p");
  regel.className = "klad";
  vlak.appendChild(regel);

  var knoppenVak = document.createElement("div");
  knoppenVak.className = "grid";
  knoppenVak.style.gridTemplateColumns = "repeat(2, 150px)";
  knoppenVak.style.gap = "8px";
  knoppenVak.style.justifyContent = "center";
  vlak.appendChild(knoppenVak);

  function knop(tekst, fn) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "knopje klein";
    b.textContent = tekst;
    b.addEventListener("click", fn);
    knoppenVak.appendChild(b);
  }

  function nieuw() {
    kan = [0, 0]; zetten = 0; afgelopen = false;
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    scherm.textContent = "Kan 3 liter: " + kan[0] + "   |   Kan 5 liter: " + kan[1];
    regel.textContent = "Zetten: " + zetten + " -- maak precies " + DOEL + " liter.";
    knoppenVak.innerHTML = "";
    knop("Vul kan 3", function () { zet(0, CAP[0] - kan[0]); });
    knop("Vul kan 5", function () { zet(1, CAP[1] - kan[1]); });
    knop("Leeg kan 3", function () { zet(0, -kan[0]); });
    knop("Leeg kan 5", function () { zet(1, -kan[1]); });
    knop("Giet 3 naar 5", function () { giet(0, 1); });
    knop("Giet 5 naar 3", function () { giet(1, 0); });
  }

  function check() {
    zetten += 1;
    Speelhal.bezig(zetten);
    teken();
    if (kan[0] === DOEL || kan[1] === DOEL) {
      afgelopen = true;
      Speelhal.klaar({ score: zetten, tijdMs: null, zetten: zetten, gewonnen: true,
        detail: "precies " + DOEL + " liter in " + zetten + " zetten" });
    }
  }

  function zet(i, d) {
    if (afgelopen || d === 0) return;
    kan[i] += d;
    if (kan[i] < 0) kan[i] = 0;
    if (kan[i] > CAP[i]) kan[i] = CAP[i];
    check();
  }
  function giet(van, naar) {
    if (afgelopen) return;
    var ruimte = CAP[naar] - kan[naar];
    var hoeveel = Math.min(ruimte, kan[van]);
    if (hoeveel <= 0) return;
    kan[van] -= hoeveel; kan[naar] += hoeveel;
    check();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
