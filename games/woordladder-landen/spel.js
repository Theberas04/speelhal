// Woordladder: landen. Verander steeds een letter.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["POLEN", "POTEN", "NOTEN", "BOTEN", "GOTEN", "GATEN", "MATEN", "MAKEN", "LAKEN", "LADEN", "LATEN", "LATER", "WATER", "NATER", "NODEN", "DODEN", "BODEN", "KOLEN", "MOLEN", "RAKEN", "ZAKEN", "TAKEN", "WAKEN", "BAKEN", "PAKEN", "WAGEN", "RAKET", "KAREN", "BAREN", "KATER", "KATAR"];
  var START = "POLEN", DOEL = "KATAR";
  var huidig, stappen, klaar, geschiedenis;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:520px;width:100%";
  vlak.appendChild(scherm);
  var kop = document.createElement("p");
  kop.className = "klad";
  var doelVak = document.createElement("div");
  doelVak.style.cssText = "font-size:1.6rem;font-weight:700;letter-spacing:.3rem;text-transform:uppercase";
  var optiesVak = document.createElement("div");
  optiesVak.style.cssText = "display:flex;flex-wrap:wrap;gap:8px;justify-content:center";
  var padVak = document.createElement("div");
  padVak.style.cssText = "color:#6b7280;font-size:.85rem;text-align:center;word-break:break-all";
  scherm.appendChild(kop);
  scherm.appendChild(doelVak);
  scherm.appendChild(optiesVak);
  scherm.appendChild(padVak);

  function ham(a, b) { var n = 0; for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) n++; return n; }
  function buren(w) { return WOORDEN.filter(function (v) { return v !== w && ham(v, w) === 1; }); }

  function nieuw() {
    huidig = START; stappen = 0; klaar = false; geschiedenis = [START];
    Speelhal.bezig(0);
    teken();
  }

  function stap(woord) {
    if (klaar) return;
    geschiedenis.push(woord);
    huidig = woord; stappen++;
    Speelhal.bezig(stappen * 10);
    teken();
    if (huidig === DOEL) {
      klaar = true;
      Speelhal.klaar({ score: stappen, zetten: stappen, gewonnen: true,
        detail: "van " + START + " naar " + DOEL + " in " + stappen + " stappen" });
    }
  }

  function teken() {
    kop.textContent = "Verander steeds een letter. Stappen: " + stappen;
    doelVak.textContent = huidig.toUpperCase() + "  \u2192  " + DOEL;
    optiesVak.innerHTML = "";
    var opties = buren(huidig);
    if (!opties.length) {
      var p = document.createElement("span");
      p.textContent = "Geen zet mogelijk. Druk op Opnieuw.";
      optiesVak.appendChild(p);
    }
    opties.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "font-weight:700;text-transform:uppercase;min-width:96px";
      b.textContent = o;
      b.addEventListener("click", function () { stap(o); });
      optiesVak.appendChild(b);
    });
    padVak.textContent = geschiedenis.join(" \u2192 ");
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
