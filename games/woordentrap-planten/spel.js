// Woordentrap: planten
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RONDEN = [{"reeks": ["TAK", "BLAD", "BLOEM", "WORTEL", "BLOESEM"], "gat": 3, "antwoord": "WORTEL", "opties": ["WORTEL", "BLOESEM", "STENGEL", "TAK"]}, {"reeks": ["ZAAD", "BLOEM", "VRUCHT", "STENGEL"], "gat": 2, "antwoord": "VRUCHT", "opties": ["VRUCHT", "BLOEM", "STENGEL", "ZAAD"]}, {"reeks": ["KNOP", "BLOEM", "WORTEL", "BLOESEM"], "gat": 3, "antwoord": "BLOESEM", "opties": ["BLOESEM", "WORTEL", "BLOEM", "KNOP"]}, {"reeks": ["TAK", "BLAD", "BLOEM", "WORTEL"], "gat": 1, "antwoord": "BLAD", "opties": ["BLAD", "TAK", "BLOEM", "WORTEL"]}, {"reeks": ["ZAAD", "BLOEM", "STENGEL", "BLOESEM"], "gat": 2, "antwoord": "STENGEL", "opties": ["STENGEL", "VRUCHT", "BLOEM", "ZAAD"]}, {"reeks": ["KNOP", "BLAD", "BLOEM", "VRUCHT"], "gat": 1, "antwoord": "BLAD", "opties": ["BLAD", "KNOP", "BLOEM", "VRUCHT"]}];
  var ronde, goed, klaar, wacht;
  var vraagvak = document.createElement("p");
  vraagvak.style.cssText = "font-size:1.05rem;margin:6px 0 12px;";
  var knoppen = document.createElement("div");
  knoppen.className = "grid";
  knoppen.style.gridTemplateColumns = "repeat(2, minmax(120px, 1fr))";
  knoppen.style.gap = "10px";
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(vraagvak);
  vlak.appendChild(knoppen);
  vlak.appendChild(klad);
  klad.textContent = "De woorden worden steeds een letter langer. Kies het woord dat op de lege plek past.";

  function nieuw() {
    ronde = 0; goed = 0; klaar = false; wacht = false;
    Speelhal.bezig(0);
    toon();
  }
  function toon() {
    if (ronde >= RONDEN.length) { einde(); return; }
    var v = RONDEN[ronde];
    var reeks = v.reeks.map(function (w, i) { return i === v.gat ? "?" : w; }).join("  \u2192  ");
    vraagvak.textContent = "Ronde " + (ronde + 1) + " van " + RONDEN.length + ":   " + reeks;
    knoppen.innerHTML = "";
    wacht = false;
    v.opties.forEach(function (w) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.style.padding = "16px 8px";
      b.textContent = w;
      b.addEventListener("click", function () { antwoord(w, b); });
      knoppen.appendChild(b);
    });
  }
  function antwoord(w, b) {
    if (klaar || wacht) return;
    wacht = true;
    if (w === RONDEN[ronde].antwoord) {
      goed++; Speelhal.bezig(goed);
      b.style.background = "#0f9d58"; b.style.color = "#fff";
    } else {
      b.style.background = "#c0272d"; b.style.color = "#fff";
    }
    ronde++;
    setTimeout(function () { if (!klaar) toon(); }, 480);
  }
  function einde() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: goed, zetten: RONDEN.length, gewonnen: goed > 0,
      detail: goed + " van " + RONDEN.length + " goed" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
