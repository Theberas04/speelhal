// Dobbel-meer-of-minder: gok of de volgende worp hoger of lager is.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RONDEN = 6;
  var ronde, goed, vorige, wacht, klaar;
  var kop = document.createElement("p");
  kop.className = "klad";
  vlak.appendChild(kop);
  var dobbel = document.createElement("p");
  dobbel.style.cssText = "font-size:3rem;font-weight:700;text-align:center;";
  vlak.appendChild(dobbel);
  var knoppen = document.createElement("p");
  knoppen.style.textAlign = "center";
  vlak.appendChild(knoppen);
  var hoger = document.createElement("button");
  hoger.type = "button"; hoger.className = "knopje"; hoger.textContent = "Hoger";
  hoger.addEventListener("click", function () { gok(true); });
  knoppen.appendChild(hoger);
  var lager = document.createElement("button");
  lager.type = "button"; lager.className = "knopje"; lager.textContent = "Lager";
  lager.style.marginLeft = "8px"; lager.addEventListener("click", function () { gok(false); });
  knoppen.appendChild(lager);

  function nieuw() { ronde = 1; goed = 0; vorige = 1 + Math.floor(Math.random() * 6); wacht = false; klaar = false; Speelhal.bezig(0); teken(); }

  function teken() {
    dobbel.textContent = vorige;
    kop.textContent = "Ronde " + ronde + " van " + RONDEN + " -- goed: " + goed + ". Is de volgende worp hoger of lager dan " + vorige + "?";
  }

  function gok(hogerGok) {
    if (klaar || wacht) return;
    var nieuwGetal = 1 + Math.floor(Math.random() * 6);
    var klopt = nieuwGetal === vorige ? true : (hogerGok ? nieuwGetal > vorige : nieuwGetal < vorige);
    if (klopt) goed++;
    vorige = nieuwGetal;
    Speelhal.bezig(goed * 100);
    teken();
    dobbel.textContent = nieuwGetal;
    ronde++;
    if (ronde > RONDEN) { klaar = true; Speelhal.klaar({ score: goed * 100, gewonnen: goed >= 4, detail: goed + " van " + RONDEN + " goed" }); }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
