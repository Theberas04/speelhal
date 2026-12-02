// Bordspel: handel en winst -- koop laag, verkoop hoog en maak winst.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RONDEN = 12;
  var geld, voorraad, ronde, prijs, klaar, begin;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:520px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad";
  var markt = document.createElement("p");
  markt.style.cssText = "font-size:1.6rem;font-weight:700;margin:.2rem 0";
  var kas = document.createElement("p");
  kas.style.cssText = "font:600 1.05rem system-ui";
  var knoppen = document.createElement("div");
  knoppen.style.cssText = "display:flex;gap:10px;flex-wrap:wrap;justify-content:center";
  vlak.appendChild(klad); vlak.appendChild(markt); vlak.appendChild(kas); vlak.appendChild(knoppen);

  function teken() {
    markt.textContent = "Prijs graan: " + prijs + " euro per zak";
    kas.textContent = "Kas: " + geld + " euro -- voorraad: " + voorraad + " zak -- ronde " + ronde + " / " + RONDEN;
    knoppen.innerHTML = "";
    var opties = [
      ["Koop een zak", function () { if (geld >= prijs) { geld -= prijs; voorraad++; Speelhal.bezig(geld); teken(); } }],
      ["Verkoop een zak", function () { if (voorraad > 0) { geld += prijs; voorraad--; Speelhal.bezig(geld); teken(); } }],
      ["Volgende ronde", function () { nieuweRonde(); }]
    ];
    opties.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein"; b.textContent = o[0];
      b.disabled = klaar;
      b.addEventListener("click", o[1]);
      knoppen.appendChild(b);
    });
  }
  function nieuweRonde() {
    if (klaar) return;
    ronde++;
    if (ronde > RONDEN) return einde();
    prijs = 3 + Math.floor(Math.random() * 9);
    teken();
  }
  function nieuw() {
    geld = 100; voorraad = 0; ronde = 0; prijs = 0; klaar = false; begin = Date.now();
    klad.textContent = "Begin met 100 euro. Koop laag en verkoop hoog in twaalf rondes.";
    Speelhal.bezig(geld);
    nieuweRonde();
  }
  function einde() {
    klaar = true;
    geld += voorraad * prijs; voorraad = 0;
    var winst = geld - 100;
    klad.textContent = winst >= 0 ? "Je eindigt met " + geld + " euro: " + winst + " euro winst!" : "Je eindigt met " + geld + " euro: verlies.";
    teken();
    Speelhal.klaar({ score: geld, tijdMs: Date.now() - begin, zetten: RONDEN, gewonnen: geld > 100, detail: geld + " euro na twaalf rondes" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
