// Wat hoort er niet bij? planten
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var RONDEN = [{"w": ["ROOS", "TULP", "NARCIS", "HOND"], "fout": 3}, {"w": ["EIK", "BEUK", "WILG", "KAT"], "fout": 3}, {"w": ["ZAAD", "WORTEL", "BLAD", "TAFEL"], "fout": 3}, {"w": ["APPEL", "PEER", "ROOS", "PRUIM"], "fout": 2}, {"w": ["GRAS", "MOS", "VAREN", "STOEL"], "fout": 3}, {"w": ["SPRUIT", "KOOL", "WORTEL", "KIP"], "fout": 3}, {"w": ["DEN", "SPAR", "BERK", "AUTO"], "fout": 3}, {"w": ["BLOEM", "BLAD", "STENGEL", "MES"], "fout": 3}];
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

  function nieuw() {
    ronde = 0; goed = 0; klaar = false; wacht = false;
    Speelhal.bezig(0);
    toon();
  }
  function toon() {
    if (ronde >= RONDEN.length) { einde(); return; }
    var v = RONDEN[ronde];
    vraagvak.textContent = "Ronde " + (ronde + 1) + " van " + RONDEN.length + ": welk woord hoort er niet bij?";
    knoppen.innerHTML = "";
    wacht = false;
    v.w.forEach(function (w, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.style.padding = "16px 8px";
      b.textContent = w;
      b.addEventListener("click", function () { antwoord(i, b); });
      knoppen.appendChild(b);
    });
  }
  function antwoord(i, b) {
    if (klaar || wacht) return;
    wacht = true;
    if (i === RONDEN[ronde].fout) {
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
