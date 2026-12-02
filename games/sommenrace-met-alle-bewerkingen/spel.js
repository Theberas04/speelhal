// Sommenrace met alle bewerkingen: 60 seconden, zoveel sommen goed als je kunt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var TIJD = 60, MAX = 100, TAFEL = 12, goed = 0, fout = 0, resterend = TIJD;
  var klaar = false, bezig = false, tikker = null, som;
  var klok = document.createElement("p");
  klok.style.cssText = "font-size:1.1rem;font-weight:700;text-align:center;";
  var vraag = document.createElement("p");
  vraag.style.cssText = "font-size:2.1rem;font-weight:700;text-align:center;margin:10px 0;";
  var bord = document.createElement("div");
  bord.className = "grid";
  bord.style.cssText = "grid-template-columns:repeat(2,1fr);gap:12px;max-width:440px;width:100%;margin:0 auto;";
  var melding = document.createElement("p");
  melding.className = "klad";
  vlak.appendChild(klok);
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
    var opties = [ant], poging = 0;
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
      b.style.cssText = "aspect-ratio:auto;font-size:1.4rem;padding:12px;font-weight:700;";
      b.textContent = w;
      b.addEventListener("click", function () { antwoord(w, ant); });
      bord.appendChild(b);
    });
  }

  function volgende() { som = maak(); vraag.textContent = som.som; knoppen(som.ant); }

  function antwoord(gekozen, juist) {
    if (klaar || bezig) return;
    bezig = true;
    if (gekozen === juist) { goed++; } else { fout++; }
    Speelhal.bezig(goed);
    melding.textContent = gekozen === juist ? "Goed!" : "Fout, het was " + juist + ".";
    setTimeout(function () { bezig = false; if (!klaar) volgende(); }, 220);
  }

  function eindig() {
    klaar = true;
    if (tikker) { clearInterval(tikker); tikker = null; }
    Speelhal.klaar({ score: goed, tijdMs: TIJD * 1000, zetten: goed + fout, gewonnen: goed >= 15,
      detail: goed + " goed en " + fout + " fout in een minuut" });
  }

  function nieuw() {
    goed = 0; fout = 0; resterend = TIJD; klaar = false; bezig = false;
    if (tikker) { clearInterval(tikker); tikker = null; }
    Speelhal.bezig(0);
    klok.textContent = "Tijd: " + resterend + " s   Goed: " + goed;
    tikker = setInterval(function () {
      resterend--;
      klok.textContent = "Tijd: " + resterend + " s   Goed: " + goed;
      if (resterend <= 0) eindig();
    }, 1000);
    volgende();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
