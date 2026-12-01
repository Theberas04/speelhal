
// Texas hold'em tegen de computer (kort gespeeld).
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUR = ["harten", "ruiten", "klaveren", "schoppen"];
  var WAARDE = ["", "aas", "2", "3", "4", "5", "6", "7", "8", "9", "10", "boer", "vrouw", "heer"];
  var stapel, hole, dealer, tafel, handNr, chips, klaarVlag, afgelopen;
  var klad = document.createElement("p"); klad.className = "klad";
  var tafelvak = document.createElement("p"); tafelvak.style.cssText = "text-align:center;";
  var mijnvak = document.createElement("p"); mijnvak.style.cssText = "text-align:center;";
  var rij = document.createElement("p"); rij.className = "grid";
  rij.style.gridTemplateColumns = "repeat(2, 1fr)"; rij.style.gap = "6px";
  var uitslag = document.createElement("p"); uitslag.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(tafelvak); vlak.appendChild(mijnvak); vlak.appendChild(rij); vlak.appendChild(uitslag);

  function rang(h) {
    var ws = h.map(function (c) { return c.w; }).sort(function (a, b) { return b - a; });
    var Telling = {};
    ws.forEach(function (w) { Telling[w] = (Telling[w] || 0) + 1; });
    var paren = Object.keys(Telling).map(function (w) { return { w: Number(w), n: Telling[w] }; });
    paren.sort(function (a, b) { return b.n - a.n || b.w - a.w; });
    var flush = h.every(function (c) { return c.k === h[0].k; });
    var uniek = paren.map(function (p) { return p.w; }).sort(function (a, b) { return b - a; });
    var recht = uniek.length === 5 && (uniek[0] - uniek[4] === 4 || (uniek[0] === 13 && uniek[1] === 5));
    if (recht && flush) return [8, uniek[0]];
    if (paren[0].n === 4) return [7, paren[0].w];
    if (paren[0].n === 3 && paren[1].n === 2) return [6, paren[0].w];
    if (flush) return [5].concat(uniek);
    if (recht) return [4, uniek[0]];
    if (paren[0].n === 3) return [3, paren[0].w, paren[1].w, paren[2].w];
    if (paren[0].n === 2 && paren[1].n === 2) return [2, paren[0].w, paren[1].w, paren[2].w];
    if (paren[0].n === 2) return [1, paren[0].w, paren[1].w, paren[2].w, paren[3].w];
    return [0].concat(uniek);
  }
  function beter(a, b) {
    for (var i = 0; i < Math.max(a.length, b.length); i++) {
      var x = a[i] || 0, y = b[i] || 0;
      if (x !== y) return x > y;
    }
    return false;
  }

  function naam(c) { return WAARDE[c.w] + " " + KLEUR[c.k].slice(0, 3); }
  function trek() { return stapel.pop(); }
  function schud() {
    stapel = [];
    for (var k = 0; k < 4; k++) for (var w = 1; w <= 13; w++) stapel.push({ k: k, w: w });
    for (var i = stapel.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = stapel[i]; stapel[i] = stapel[j]; stapel[j] = t; }
  }
  function best5(h, bord) {
    var best = null;
    for (var i = 0; i < 5; i++) for (var j = i + 1; j < 5; j++) {
      var comb = [h[0], h[1], bord[i], bord[j], bord[(i + 2) % 5]];
      var r = rang(comb);
      if (!best || beter(r, best)) best = r;
    }
    return best;
  }

  function nieuw() {
    schud(); handNr = 0; chips = 0; klaarVlag = false;
    klad.textContent = "Vijf handen. Kies mee of pas.";
    Speelhal.bezig(0);
    nieuweHand();
  }

  function nieuweHand() {
    afgelopen = false;
    hole = [trek(), trek()];
    dealer = [trek(), trek()];
    tafel = [trek(), trek(), trek(), trek(), trek()];
    uitslag.textContent = "Hand " + (handNr + 1) + " van 5.";
    teken();
  }

  function mee() {
    if (afgelopen || klaarVlag) return;
    afgelopen = true;
    var a = best5(hole, tafel), b = best5(dealer, tafel);
    if (beter(a, b)) chips += 2; else if (!beter(b, a)) chips += 1; else chips -= 1;
    Speelhal.bezig(chips);
    uitslag.textContent = "Showdown: jij " + hole.map(naam).join(", ") + " - dealer " + dealer.map(naam).join(", ") + " -> " + (beter(a, b) ? "jij wint" : "dealer wint");
    volgende();
  }
  function pas() {
    if (afgelopen || klaarVlag) return;
    afgelopen = true;
    chips -= 1;
    Speelhal.bezig(chips);
    uitslag.textContent = "Je past; dealer wint de pot.";
    volgende();
  }
  function volgende() {
    handNr++;
    if (handNr >= 5) {
      klaarVlag = true;
      uitslag.textContent = "Klaar: " + chips + " punten.";
      Speelhal.klaar({ score: chips, zetten: 5, gewonnen: chips > 0, detail: chips + " punten" });
    }
    teken();
  }

  function teken() {
    tafelvak.textContent = "Tafel: " + tafel.map(naam).join(", ");
    mijnvak.textContent = "Jouw kaarten: " + hole.map(naam).join(", ") + " (dealer: " + dealer.length + " kaarten)";
    rij.innerHTML = "";
    var m = document.createElement("button");
    m.type = "button"; m.className = "knopje klein"; m.textContent = "Mee";
    m.addEventListener("click", mee);
    var p = document.createElement("button");
    p.type = "button"; p.className = "knopje klein"; p.textContent = "Pas";
    p.addEventListener("click", pas);
    rij.appendChild(m); rij.appendChild(p);
    klad.textContent = "Hand " + Math.min(handNr + 1, 5) + " van 5 - punten: " + chips;
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
