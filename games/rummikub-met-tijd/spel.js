// Rummikub met tijd: leg reeksen en sets neer tegen de computer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUR = ["rood", "blauw", "geel", "zwart"];
  var JOKER = true;
  var RONDEN = 6, KLOK = true;
  var hand, gekozen, melds, punten, compPunten, klaarVlag, stapel, tijd, klokLoop;
  var klad = document.createElement("p"); klad.className = "klad";
  var handRij = document.createElement("div");
  handRij.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin:.5rem 0";
  var knoppen = document.createElement("div");
  knoppen.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:center";
  var tekst = document.createElement("p"); tekst.className = "klad"; tekst.style.minHeight = "1.2em";
  vlak.appendChild(klad); vlak.appendChild(handRij); vlak.appendChild(knoppen); vlak.appendChild(tekst);

  function isJoker(c) { return c.w === 0; }
  function naam(c) { return isJoker(c) ? "joker" : c.w + " " + KLEUR[c.k]; }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function maakDek() {
    var dek = [];
    for (var k = 0; k < 4; k++) for (var w = 1; w <= 13; w++) dek.push({ k: k, w: w });
    if (JOKER) { dek.push({ k: -1, w: 0 }); dek.push({ k: -1, w: 0 }); }
    return schud(dek);
  }
  function waarde(c) { return isJoker(c) ? 10 : c.w; }
  function geldig(set) {
    var echt = set.filter(function (c) { return !isJoker(c); });
    if (set.length < 3 || echt.length < 2) return false;
    var zelfde = echt.every(function (c) { return c.w === echt[0].w; });
    if (zelfde) return true;
    var kleur = echt.every(function (c) { return c.k === echt[0].k; });
    if (!kleur) return false;
    var w = echt.map(function (c) { return c.w; }).sort(function (a, b) { return a - b; });
    for (var i = 1; i < w.length; i++) if (w[i] === w[i - 1]) return false;
    return w[w.length - 1] - w[0] <= set.length - 1;
  }
  function trek() { if (stapel.length) hand.push(stapel.pop()); }
  function nieuw() {
    stapel = maakDek(); hand = [];
    for (var n = 0; n < 7; n++) trek();
    gekozen = []; melds = 0; punten = 0; compPunten = 0; klaarVlag = false; tijd = KLOK ? 60 : 0;
    klad.textContent = "Leg reeksen (oplopend, zelfde kleur) of sets (zelfde waarde) van minstens 3 neer.";
    tekst.textContent = "";
    Speelhal.bezig(0);
    clearInterval(klokLoop);
    if (KLOK) klokLoop = setInterval(function () { tijd--; kijk(); if (tijd <= 0) einde(); }, 1000);
    teken();
  }
  function kijk() {
    if (klaarVlag) return;
    klad.textContent = "Jij " + punten + " - computer " + compPunten + (KLOK ? " -- nog " + tijd + " s" : "") + " (beurt " + melds + " van " + RONDEN + ")";
  }
  function klik(i) {
    if (klaarVlag) return;
    var idx = gekozen.indexOf(i);
    if (idx >= 0) gekozen.splice(idx, 1); else gekozen.push(i);
    teken();
  }
  function legNeer() {
    if (klaarVlag) return;
    if (gekozen.length < 3) { tekst.textContent = "Kies minstens drie kaarten."; return; }
    var set = gekozen.map(function (i) { return hand[i]; });
    if (!geldig(set)) { tekst.textContent = "Dat is geen geldige reeks of set."; return; }
    var som = 0; set.forEach(function (c) { som += waarde(c); });
    gekozen.sort(function (a, b) { return b - a; }).forEach(function (i) { hand.splice(i, 1); });
    while (hand.length < 7) trek();
    gekozen = []; melds++; punten += som;
    tekst.textContent = "Geldige melding van " + som + " punten!";
    Speelhal.bezig(punten);
    computerBeurt();
  }
  function wissel() {
    if (klaarVlag) return;
    gekozen.sort(function (a, b) { return b - a; }).forEach(function (i) { hand.splice(i, 1); });
    gekozen = [];
    while (hand.length < 7) trek();
    melds++;
    computerBeurt();
  }
  function computerBeurt() {
    compPunten += Math.floor(Math.random() * 18) + 8;
    if (melds >= RONDEN) return einde();
    teken();
  }
  function einde() {
    klaarVlag = true; clearInterval(klokLoop);
    var gew = punten > compPunten;
    tekst.textContent = gew ? ("Je wint met " + punten + " tegen " + compPunten + "!") : ("De computer wint: " + compPunten + " tegen " + punten + ".");
    tekst.style.color = gew ? "#0f9d58" : "#c0272d";
    Speelhal.klaar({ score: punten, zetten: melds, gewonnen: gew, detail: punten + " tegen " + compPunten });
  }
  function teken() {
    kijk(); tekst.textContent = tekst.textContent;
    handRij.innerHTML = "";
    for (var i = 0; i < hand.length; i++) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "min-height:46px;min-width:56px";
      if (gekozen.indexOf(i) >= 0) { b.style.background = "#2563eb"; b.style.color = "#fff"; }
      b.textContent = naam(hand[i]);
      (function (ii) { b.addEventListener("click", function () { klik(ii); }); })(i);
      handRij.appendChild(b);
    }
    knoppen.innerHTML = "";
    var leg = document.createElement("button");
    leg.type = "button"; leg.className = "knopje klein"; leg.textContent = "Leg neer";
    leg.addEventListener("click", legNeer);
    var w = document.createElement("button");
    w.type = "button"; w.className = "knopje klein"; w.textContent = "Nieuwe kaarten";
    w.addEventListener("click", wissel);
    knoppen.appendChild(leg); knoppen.appendChild(w);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
