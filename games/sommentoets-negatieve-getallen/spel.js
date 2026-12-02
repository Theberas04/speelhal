// Sommentoets: negatieve getallen -- tien sommen; kies het goede antwoord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var GEN = function () {
  var a = 1 + Math.floor(Math.random() * 200);
  var b = a + 1 + Math.floor(Math.random() * 200);
  if (Math.random() < 0.5) return { som: a + " - " + b + " = ?", ant: a - b };
  var c = 1 + Math.floor(Math.random() * 200), d = 1 + Math.floor(Math.random() * 200);
  return { som: "-" + c + " + " + d + " = ?", ant: -c + d };
};
  var AANTAL = 10, WIN = 7;
  var nr = 0, goed = 0, klaar = false, bezig = false, begin = Date.now(), som;
  var vraag = document.createElement("p");
  vraag.style.cssText = "font-size:2.1rem;font-weight:700;text-align:center;margin:16px 0;white-space:pre-line";
  var bord = document.createElement("div");
  bord.className = "grid";
  bord.style.cssText = "grid-template-columns:repeat(2,1fr);gap:12px;max-width:440px;width:100%;margin:0 auto;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(vraag); vlak.appendChild(bord); vlak.appendChild(melding);

  function knoppen(ant) {
    var opties = [ant];
    var poging = 0;
    while (opties.length < 4 && poging < 80) {
      poging++;
      var k = ant + Math.floor(Math.random() * 9) - 4;
      if (opties.indexOf(k) < 0) opties.push(k);
    }
    opties.sort(function () { return Math.random() - 0.5; });
    bord.innerHTML = "";
    opties.forEach(function (w) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      b.style.cssText = "aspect-ratio:auto;font-size:1.4rem;padding:14px;font-weight:700;";
      b.textContent = w;
      b.addEventListener("click", function () { antwoord(w, ant); });
      bord.appendChild(b);
    });
  }
  function volgende() {
    som = GEN();
    vraag.textContent = som.som;
    knoppen(som.ant);
  }
  function antwoord(gekozen, juist) {
    if (klaar || bezig) return;
    bezig = true;
    if (gekozen === juist) { goed++; melding.textContent = "Goed!"; }
    else { melding.textContent = "Helaas, het was " + juist + "."; }
    nr++; Speelhal.bezig(goed);
    setTimeout(function () {
      bezig = false;
      if (nr >= AANTAL) { eindig(); return; }
      volgende();
    }, 700);
  }
  function eindig() {
    klaar = true;
    Speelhal.klaar({ score: goed, tijdMs: Date.now() - begin, zetten: nr, gewonnen: goed >= WIN, detail: goed + " van " + AANTAL + " sommen goed" });
  }
  function nieuw() {
    nr = 0; goed = 0; klaar = false; bezig = false; begin = Date.now(); melding.textContent = "";
    Speelhal.bezig(0); volgende();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();