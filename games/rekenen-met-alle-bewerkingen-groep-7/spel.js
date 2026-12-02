// Rekenen met alle bewerkingen (groep 7): 10 sommen met alle bewerkingen; kies het goede antwoord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 10, MAX = 10000, TAFEL = 12, WIN = 6;
  var nr = 0, goed = 0, klaar = false, bezig = false, begin = Date.now(), som;
  var vraag = document.createElement("p");
  vraag.style.cssText = "font-size:2.1rem;font-weight:700;text-align:center;margin:16px 0;";
  var bord = document.createElement("div");
  bord.className = "grid";
  bord.style.cssText = "grid-template-columns:repeat(2,1fr);gap:12px;max-width:440px;width:100%;margin:0 auto;";
  var melding = document.createElement("p");
  melding.className = "klad";
  vlak.appendChild(vraag);
  vlak.appendChild(bord);
  vlak.appendChild(melding);

  function tussen(laag, hoog) { return laag + Math.floor(Math.random() * (hoog - laag + 1)); }

  function maak() {
    var k = tussen(0, 3), a, b, op, ant;
    if (k === 0) { a = tussen(1, MAX - 1); b = tussen(1, MAX - a); op = "+"; ant = a + b; }
    else if (k === 1) { a = tussen(2, MAX); b = tussen(1, a - 1); op = "\u2212"; ant = a - b; }
    else if (k === 2) { a = tussen(2, TAFEL); b = tussen(2, TAFEL); op = "\u00d7"; ant = a * b; }
    else { b = tussen(2, TAFEL); ant = tussen(2, TAFEL); a = b * ant; op = "\u00f7"; }
    return { som: a + " " + op + " " + b + " = ?", ant: ant };
  }

  function knoppen(ant) {
    var opties = [ant];
    var poging = 0;
    while (opties.length < 4 && poging < 60) {
      poging++;
      var k = ant + tussen(-4, 4);
      if (k >= 0 && opties.indexOf(k) < 0) opties.push(k);
    }
    opties.sort(function () { return Math.random() - 0.5; });
    bord.innerHTML = "";
    opties.forEach(function (w) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.style.cssText = "aspect-ratio:auto;font-size:1.4rem;padding:14px;font-weight:700;";
      b.textContent = w;
      b.addEventListener("click", function () { antwoord(w, ant); });
      bord.appendChild(b);
    });
  }

  function volgende() {
    som = maak();
    vraag.textContent = som.som;
    knoppen(som.ant);
  }

  function antwoord(gekozen, juist) {
    if (klaar || bezig) return;
    bezig = true;
    if (gekozen === juist) { goed++; melding.textContent = "Goed!"; }
    else { melding.textContent = "Helaas, het was " + juist + "."; }
    nr++;
    Speelhal.bezig(goed);
    setTimeout(function () {
      bezig = false;
      if (nr >= AANTAL) { eindig(); return; }
      volgende();
    }, 650);
  }

  function eindig() {
    klaar = true;
    Speelhal.klaar({ score: goed, tijdMs: Date.now() - begin, zetten: nr, gewonnen: goed >= WIN,
      detail: goed + " van " + AANTAL + " sommen goed" });
  }

  function nieuw() {
    nr = 0; goed = 0; klaar = false; bezig = false; begin = Date.now();
    melding.textContent = "";
    Speelhal.bezig(0);
    volgende();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
