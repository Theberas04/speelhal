// Domino-puzzel: leg alle stenen aan één rij zodat de uiteinden steeds kloppen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var LENGTE = 12;
  var rij, hand, zetten, klaar;
  var sch = document.createElement("div");
  sch.style.cssText = "display:flex;flex-direction:column;gap:16px;align-items:center";
  vlak.appendChild(sch);
  var ketenVak = document.createElement("div");
  ketenVak.style.cssText = "display:flex;gap:4px;flex-wrap:wrap;justify-content:center";
  var handVak = document.createElement("div");
  handVak.style.cssText = "display:flex;gap:4px;flex-wrap:wrap;justify-content:center";
  sch.appendChild(ketenVak); sch.appendChild(handVak);
  var meld = document.createElement("p"); meld.className = "klad";
  vlak.appendChild(meld);

  function steen(a, b, beurt) {
    var el = document.createElement("button");
    el.type = "button";
    el.style.cssText = "font:inherit;cursor:pointer;border:1px solid #1b1f2a;border-radius:6px;background:#fff;padding:.35rem .5rem;font-weight:700;min-width:56px";
    el.textContent = a + " | " + b;
    if (beurt) el.addEventListener("click", beurt);
    return el;
  }

  function nieuw() {
    // bouw een echte keten en schud die door elkaar
    var keten = [], a = Math.floor(Math.random() * 7), b = Math.floor(Math.random() * 7);
    keten.push([a, b]);
    var eind = b;
    for (var k = 1; k < LENGTE; k++) {
      var c = Math.floor(Math.random() * 7);
      keten.push([eind, c]); eind = c;
    }
    hand = keten.slice().sort(function () { return Math.random() - 0.5; });
    rij = [hand.shift()];
    zetten = 0; klaar = false;
    meld.textContent = "Klik een steen die aan een uiteinde past.";
    Speelhal.bezig(0);
    teken();
  }

  function leg(i) {
    if (klaar) return;
    var s = hand[i];
    var links = rij[0][0], rechts = rij[rij.length - 1][1];
    if (s[0] === rechts) rij.push(s);
    else if (s[1] === rechts) rij.push([s[1], s[0]]);
    else if (s[1] === links) rij.unshift(s);
    else if (s[0] === links) rij.unshift([s[1], s[0]]);
    else { meld.textContent = "Deze steen past nergens aan."; return; }
    hand.splice(i, 1);
    zetten++;
    Speelhal.bezig(zetten);
    teken();
    if (!hand.length) {
      klaar = true;
      meld.textContent = "Alle stenen liggen! (" + zetten + " stenen)";
      Speelhal.klaar({ score: Math.max(1, 200 - zetten), zetten: zetten, gewonnen: true, detail: zetten + " stenen" });
    }
  }

  function teken() {
    ketenVak.innerHTML = ""; handVak.innerHTML = "";
    rij.forEach(function (s) { ketenVak.appendChild(steen(s[0], s[1], null)); });
    hand.forEach(function (s, i) { handVak.appendChild(steen(s[0], s[1], function () { leg(i); })); });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();