// Zakkenvuller: stop zoveel mogelijk waarde in de tas zonder te zwaar te worden.
// Dit is het klassieke "knapzak"-raadsel: elk voorwerp heeft een gewicht en een
// waarde, en je moet met een beperkt gewicht zo veel mogelijk waarde meenemen.
// Er is geen timer; denk rustig na en reken af als je tevreden bent.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var MAX = 15;
  var SPULLEN = [
    { naam: "Kompas", gewicht: 2, waarde: 6 },
    { naam: "Touw", gewicht: 3, waarde: 5 },
    { naam: "Lamp", gewicht: 4, waarde: 9 },
    { naam: "Biscuit", gewicht: 2, waarde: 3 },
    { naam: "Kaart", gewicht: 1, waarde: 4 },
    { naam: "Deken", gewicht: 5, waarde: 8 },
    { naam: "Mes", gewicht: 2, waarde: 7 },
    { naam: "Fles water", gewicht: 4, waarde: 6 }
  ];
  var inTas, klaar;
  var sch = document.createElement("div");
  sch.style.cssText = "display:flex;flex-direction:column;gap:8px;max-width:460px";
  vlak.appendChild(sch);
  var meld = document.createElement("p"); meld.className = "klad";
  vlak.appendChild(meld);
  var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Klaar: reken af";
  vlak.appendChild(knop);

  function nieuw() {
    inTas = {}; klaar = false;
    meld.textContent = "De tas mag " + MAX + " kilo wegen. Klik spullen aan of uit.";
    Speelhal.bezig(0); teken();
  }
  function gewicht() { return SPULLEN.reduce(function (s, p) { return s + (inTas[p.naam] ? p.gewicht : 0); }, 0); }
  function waarde() { return SPULLEN.reduce(function (s, p) { return s + (inTas[p.naam] ? p.waarde : 0); }, 0); }
  function wissel(naam) { if (klaar) return; inTas[naam] = !inTas[naam]; Speelhal.bezig(waarde()); teken(); }
  function reken() {
    if (klaar) return;
    if (gewicht() > MAX) { meld.textContent = "Te zwaar! Haal iets weg."; return; }
    klaar = true;
    meld.textContent = "Je tas weegt " + gewicht() + " kilo met waarde " + waarde() + ".";
    Speelhal.klaar({ score: waarde(), gewonnen: true, detail: waarde() + " punten, " + gewicht() + " kg" });
  }
  function teken() {
    sch.innerHTML = "";
    SPULLEN.forEach(function (p) {
      var rij = document.createElement("div");
      var aan = !!inTas[p.naam];
      rij.style.cssText = "display:flex;justify-content:space-between;gap:10px;padding:.4rem .7rem;border-radius:9px;cursor:pointer;border:1px solid " + (aan ? "#2563eb" : "#e6e8f0") + ";background:" + (aan ? "#e8efff" : "#fff");
      rij.textContent = p.naam + " \u2014 " + p.gewicht + " kg, waarde " + p.waarde;
      rij.addEventListener("click", function () { wissel(p.naam); });
      sch.appendChild(rij);
    });
    var som = document.createElement("b");
    som.textContent = "Gewicht " + gewicht() + " / " + MAX + "   \u00b7   Waarde " + waarde();
    som.style.cssText = "margin-top:.3rem";
    sch.appendChild(som);
  }
  knop.addEventListener("click", reken);
  window.spelOpnieuw = nieuw; nieuw();
})();
