// Woord in een doolhof: vind de woorden langs de letters.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var R = 4, C = 6, WOORDEN = ["MOLEN", "FIETS", "BLOEM", "TREIN"];
  var ALFA = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  var corridor, letters, gevonden, gevondenKaart, sel, klaar, begin;
  var kader = document.createElement("div");
  kader.style.cssText = "max-width:440px;width:100%;display:flex;flex-direction:column;gap:.6rem;align-items:center;";
  vlak.appendChild(kader);
  var rooster = document.createElement("div");
  rooster.style.cssText = "display:grid;gap:4px;grid-template-columns:repeat(" + C + ", 1fr);width:100%;";
  kader.appendChild(rooster);
  var lijst = document.createElement("p");
  lijst.className = "klad"; lijst.style.margin = "0"; lijst.style.textAlign = "center";
  kader.appendChild(lijst);
  var tussen = document.createElement("p");
  tussen.className = "klad"; tussen.style.margin = "0"; tussen.style.minHeight = "1.2em";
  kader.appendChild(tussen);

  function idx(r, c) { return r * C + c; }
  function maakCorridor() {
    var pad = [];
    for (var r = 0; r < R; r++) {
      if (r % 2 === 0) for (var c = 0; c < C; c++) pad.push([r, c]);
      else for (var c2 = C - 1; c2 >= 0; c2--) pad.push([r, c2]);
    }
    return pad;
  }
  function teken() {
    rooster.innerHTML = "";
    for (var r = 0; r < R; r++) for (var c = 0; c < C; c++) {
      var d = document.createElement("div");
      var i = idx(r, c);
      var opPad = letters[i] !== null;
      var gekozen = sel.indexOf(positie(i)) >= 0;
      d.style.cssText = "aspect-ratio:1;border-radius:8px;display:grid;place-items:center;font-weight:700;font-size:1rem;" +
        "background:" + (opPad ? (gevondenVak(i) ? "#d7f5e3" : (gekozen ? "#fde68a" : "#eef1f9")) : "#1b1f2a") + ";";
      d.textContent = opPad ? letters[i] : "";
      if (opPad) (function (rr, cc) { d.style.cursor = "pointer"; d.addEventListener("click", function () { klik(rr, cc); }); })(r, c);
      rooster.appendChild(d);
    }
    var nog = WOORDEN.filter(function (w) { return gevonden.indexOf(w) < 0; });
    lijst.textContent = "Nog te vinden: " + (nog.join(", ") || "alles!");
  }
  var padIndex;
  function positie(i) { return padIndex[i] === undefined ? -1 : padIndex[i]; }
  function gevondenVak(i) { return gevondenKaart[i] === true; }
  function klik(r, c) {
    if (klaar) return;
    var k = padIndex[idx(r, c)];
    if (k === undefined) return;
    if (!sel.length) { sel = [k]; return teken(); }
    var laatste = sel[sel.length - 1];
    if (Math.abs(k - laatste) !== 1) { sel = [k]; return teken(); }
    sel.push(k);
    var woord = sel.map(function (p) { return letters[idx(corridor[p][0], corridor[p][1])]; }).join("");
    if (WOORDEN.indexOf(woord) >= 0 && gevonden.indexOf(woord) < 0) {
      gevonden.push(woord);
      sel.forEach(function (p) { gevondenKaart[idx(corridor[p][0], corridor[p][1])] = true; });
      tussen.textContent = "Gevonden: " + woord + "!";
      Speelhal.bezig(gevonden.length);
      sel = [];
      teken();
      if (gevonden.length === WOORDEN.length) einde();
      return;
    }
    var nogPrefix = WOORDEN.some(function (w) { return gevonden.indexOf(w) < 0 && w.indexOf(woord) === 0; });
    if (!nogPrefix) sel = [k];
    teken();
  }
  function einde() {
    klaar = true;
    tussen.textContent = "Alle woorden in het doolhof gevonden!";
    Speelhal.klaar({ score: gevonden.length * 100, tijdMs: Date.now() - begin, zetten: gevonden.length, gewonnen: true, detail: gevonden.length + " woorden gevonden" });
  }
  function nieuw() {
    corridor = maakCorridor();
    padIndex = {};
    corridor.forEach(function (cel, i) { padIndex[idx(cel[0], cel[1])] = i; });
    letters = new Array(R * C).fill(null);
    gevondenKaart = {};
    // plaats woorden op opeenvolgende corridorplekken
    var bezet = {};
    WOORDEN.slice().sort(function () { return Math.random() - 0.5; }).forEach(function (w) {
      for (var poging = 0; poging < 100; poging++) {
        var s = Math.floor(Math.random() * (corridor.length - w.length + 1));
        var kan = true;
        for (var i = 0; i < w.length; i++) {
          var cel = corridor[s + i], ii = idx(cel[0], cel[1]);
          if (bezet[ii] && letters[ii] !== w[i]) { kan = false; break; }
        }
        if (!kan) continue;
        for (var j = 0; j < w.length; j++) { var cel2 = corridor[s + j], jj = idx(cel2[0], cel2[1]); letters[jj] = w[j]; bezet[jj] = true; }
        break;
      }
    });
    for (var p = 0; p < corridor.length; p++) {
      var c3 = corridor[p], k3 = idx(c3[0], c3[1]);
      if (!letters[k3]) letters[k3] = ALFA[Math.floor(Math.random() * 26)];
    }
    gevonden = []; sel = []; klaar = false; begin = Date.now();
    tussen.textContent = "Klik de letters op de kronkelige weg in de juiste volgorde.";
    Speelhal.bezig(0); teken();
  }
  window.spelOpnieuw = nieuw; nieuw();
})();