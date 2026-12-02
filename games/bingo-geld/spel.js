// Bingo: geld: speel bingo met themawoorden.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");

  var WOORDEN = ["portemonnee", "biljet", "coupon", "beleggen", "prijs", "kopen", "tegoed", "verkopen", "armoede", "toeslag", "bon", "krediet"];
  var kaart, geroepen, reeks, klaar = false, gewonnen = 0, totaal = 4, gehad = 0;
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  uitleg.textContent = "Woord geroepen? Klik het aan. Vier op een rij is bingo.";
  var roep = document.createElement("p");
  roep.style.cssText = "font-size:1.3rem;font-weight:700;margin:12px 0;min-height:30px;";
  var rij = document.createElement("div");
  rij.className = "row";
  var knop = document.createElement("button");
  knop.className = "knopje"; knop.textContent = "Volgend woord";
  knop.addEventListener("click", roepVolgende);
  rij.appendChild(knop);
  var kaartEl = document.createElement("div");
  kaartEl.className = "grid";
  kaartEl.style.cssText = "grid-template-columns:repeat(4,90px);gap:6px;justify-content:center;margin:12px 0;";
  var melding = document.createElement("p");
  melding.className = "klein";
  vlak.appendChild(uitleg); vlak.appendChild(rij); vlak.appendChild(roep); vlak.appendChild(kaartEl); vlak.appendChild(melding);

  function nieuw() {
    klaar = false; gewonnen = 0; gehad = 0;
    var pool = WOORDEN.slice(0, 12);
    // 16 vakjes uit de pool (herhaald toegestaan)
    kaart = []; geroepen = []; var i;
    for (i = 0; i < 16; i++) kaart.push(pool[Math.floor(Math.random() * pool.length)]);
    reeks = pool.slice();
    for (i = reeks.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = reeks[i]; reeks[i] = reeks[j]; reeks[j] = t; }
    roep.textContent = "";
    Speelhal.bezig(0);
    teken();
  }
  function roepVolgende() {
    if (klaar) return;
    if (gehad >= reeks.length) return;
    geroepen.push(reeks[gehad]); gehad++;
    roep.textContent = "Geroepen: " + geroepen[gehad - 1];
    melding.textContent = "Klik dit woord op je kaart.";
    melding.style.color = "#111827";
  }
  function teken() {
    kaartEl.innerHTML = "";
    kaart.forEach(function (w) {
      var b = document.createElement("button");
      b.className = "knopje"; b.textContent = w; b.style.cssText = "height:60px;font-size:0.8rem;padding:2px;";
      b.addEventListener("click", function () { markeer(w, b); });
      kaartEl.appendChild(b);
    });
  }
  function markeer(w, b) {
    if (klaar) return;
    if (geroepen.indexOf(w) < 0) { melding.style.color = "#c0272d"; melding.textContent = "Dat woord is nog niet geroepen."; return; }
    b.style.background = "#bbf7d0"; b.disabled = true;
    // controleer rijen/kolommen
    var cellen = kaartEl.querySelectorAll("button");
    function dicht(i) { return cellen[i] && cellen[i].disabled; }
    for (var r = 0; r < 4; r++) {
      if (dicht(r * 4) && dicht(r * 4 + 1) && dicht(r * 4 + 2) && dicht(r * 4 + 3)) return win();
      if (dicht(r) && dicht(4 + r) && dicht(8 + r) && dicht(12 + r)) return win();
    }
    if (dicht(0) && dicht(5) && dicht(10) && dicht(15)) return win();
    if (dicht(3) && dicht(6) && dicht(9) && dicht(12)) return win();
  }
  function win() {
    klaar = true; gewonnen = 1;
    melding.style.color = "#0f9d58"; melding.textContent = "Bingo!";
    Speelhal.klaar({ score: gewonnen, zetten: gehad, gewonnen: true, detail: "vier op een rij" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
