
// Rummikub-lite: leg reeksen en sets neer voor punten.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUR = ["harten", "ruiten", "klaveren", "schoppen"];
  var JOKER = false, KOPIEEN = 2;
  var hand, gekozen, melds, punten, klaarVlag, melding;
  var klad = document.createElement("p"); klad.className = "klad";
  var handRij = document.createElement("p"); handRij.className = "grid";
  handRij.style.gridTemplateColumns = "repeat(6, 1fr)"; handRij.style.gap = "6px";
  var knoppen = document.createElement("p"); knoppen.className = "grid";
  knoppen.style.gridTemplateColumns = "repeat(2, 1fr)"; knoppen.style.gap = "6px";
  var tekst = document.createElement("p"); tekst.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(handRij); vlak.appendChild(knoppen); vlak.appendChild(tekst);

  function isJoker(c) { return c.w === 0; }
  function naam(c) { return isJoker(c) ? "joker" : String(c.w) + " " + KLEUR[c.k].slice(0, 3); }

  function maakDek() {
    var dek = [];
    for (var kopie = 0; kopie < KOPIEEN; kopie++)
      for (var k = 0; k < 4; k++) for (var w = 1; w <= 13; w++) dek.push({ k: k, w: w });
    if (JOKER) { dek.push({ k: -1, w: 0 }); dek.push({ k: -1, w: 0 }); }
    for (var i = dek.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = dek[i]; dek[i] = dek[j]; dek[j] = t; }
    return dek;
  }

  var stapel;
  function nieuw() {
    stapel = maakDek();
    hand = [];
    for (var n = 0; n < 7 && stapel.length; n++) hand.push(stapel.pop());
    gekozen = []; melds = 0; punten = 0; klaarVlag = false;
    melding = "Klik kaarten en leg een reeks (oplopend, zelfde kleur) of een set (zelfde waarde) van minstens 3 neer.";
    Speelhal.bezig(0);
    teken();
  }

  function waarde(c) { return isJoker(c) ? 10 : c.w; }

  function geldig(set) {
    var echt = set.filter(function (c) { return !isJoker(c); });
    if (set.length < 3 || echt.length < 2) return false;
    var alleZelfdeWaarde = echt.every(function (c) { return c.w === echt[0].w; });
    if (alleZelfdeWaarde) return true;
    var zelfdeKleur = echt.every(function (c) { return c.k === echt[0].k; });
    if (!zelfdeKleur) return false;
    var waarden = echt.map(function (c) { return c.w; }).sort(function (a, b) { return a - b; });
    for (var i = 1; i < waarden.length; i++) if (waarden[i] === waarden[i - 1]) return false;
    return waarden[waarden.length - 1] - waarden[0] <= set.length - 1;
  }

  function klik(i) {
    if (klaarVlag) return;
    var idx = gekozen.indexOf(i);
    if (idx >= 0) gekozen.splice(idx, 1); else gekozen.push(i);
    teken();
  }

  function legNeer() {
    if (klaarVlag || gekozen.length < 3) { melding = "Kies minstens drie kaarten."; teken(); return; }
    var set = gekozen.map(function (i) { return hand[i]; });
    if (!geldig(set)) { melding = "Dat is geen geldige reeks of set."; teken(); return; }
    var som = 0;
    set.forEach(function (c) { som += waarde(c); });
    gekozen.sort(function (a, b) { return b - a; }).forEach(function (i) { hand.splice(i, 1); });
    while (hand.length < 7 && stapel.length) hand.push(stapel.pop());
    gekozen = []; melds++; punten += som;
    melding = "Geldige melding van " + som + " punten!";
    Speelhal.bezig(punten);
    teken();
    if (hand.length === 0 || !stapel.length || melds >= 5) einde();
  }

  function einde() {
    klaarVlag = true;
    melding = "Klaar: " + melds + " meldingen, " + punten + " punten.";
    Speelhal.klaar({ score: punten, zetten: melds, gewonnen: punten > 0, detail: melds + " meldingen" });
  }

  function teken() {
    handRij.innerHTML = "";
    for (var i = 0; i < hand.length; i++) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein"; b.textContent = naam(hand[i]);
      if (gekozen.indexOf(i) >= 0) { b.style.background = "#2563eb"; b.style.color = "#fff"; }
      (function (ii) { b.addEventListener("click", function () { klik(ii); }); })(i);
      handRij.appendChild(b);
    }
    knoppen.innerHTML = "";
    var leg = document.createElement("button");
    leg.type = "button"; leg.className = "knopje klein"; leg.textContent = "Leg neer";
    leg.addEventListener("click", legNeer);
    var wissel = document.createElement("button");
    wissel.type = "button"; wissel.className = "knopje klein"; wissel.textContent = "Wis keuze";
    wissel.addEventListener("click", function () { gekozen = []; teken(); });
    knoppen.appendChild(leg); knoppen.appendChild(wissel);
    klad.textContent = "Meldingen: " + melds + " - punten: " + punten;
    tekst.textContent = melding;
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
