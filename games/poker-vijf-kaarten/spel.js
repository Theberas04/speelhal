
// Poker: vijf kaarten - houd vast wat je bevalt en trek de rest opnieuw.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUR = ["harten", "ruiten", "klaveren", "schoppen"];
  var WAARDE = ["", "aas", "2", "3", "4", "5", "6", "7", "8", "9", "10", "boer", "vrouw", "heer"];
  var stapel, hand, dealer, vast, handNr, puntenTotaal, klaarVlag, geruild;
  var klad = document.createElement("p"); klad.className = "klad";
  var handRij = document.createElement("p"); handRij.className = "grid";
  handRij.style.gridTemplateColumns = "repeat(5, 1fr)"; handRij.style.gap = "6px";
  var rij = document.createElement("p"); rij.className = "grid";
  rij.style.gridTemplateColumns = "repeat(2, 1fr)"; rij.style.gap = "6px";
  var uitslag = document.createElement("p"); uitslag.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(handRij); vlak.appendChild(rij); vlak.appendChild(uitslag);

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

  function nieuw() {
    schud(); handNr = 0; puntenTotaal = 0; klaarVlag = false;
    klad.textContent = "Vijf handen. Klik kaarten die je wilt houden en ruil de rest.";
    Speelhal.bezig(0);
    nieuweHand();
  }

  function nieuweHand() {
    geruild = false;
    hand = [trek(), trek(), trek(), trek(), trek()];
    dealer = [trek(), trek(), trek(), trek(), trek()];
    vast = [false, false, false, false, false];
    uitslag.textContent = "Hand " + (handNr + 1) + " van 5.";
    teken();
  }

  function ruil() {
    if (klaarVlag || geruild) return;
    geruild = true;
    for (var i = 0; i < 5; i++) if (!vast[i]) hand[i] = trek();
    // dealer ruilt zijn slechtste kaarten
    var dr = rang(dealer);
    for (var j = 0; j < 5; j++) if (rang([dealer[j]]).length && dr[0] < 1 && Math.random() < 0.5) dealer[j] = trek();
    nieuwResultaat();
  }

  function nieuwResultaat() {
    var a = rang(hand), b = rang(dealer);
    var gewonnen = beter(a, b);
    if (gewonnen) puntenTotaal += 2; else if (!beter(b, a)) puntenTotaal += 1;
    Speelhal.bezig(puntenTotaal);
    uitslag.textContent = "Jij " + hand.map(naam).join(", ") + " - dealer " + dealer.map(naam).join(", ") + ": " + (gewonnen ? "jij wint" : "dealer wint");
    handNr++;
    if (handNr >= 5) {
      klaarVlag = true;
      Speelhal.klaar({ score: puntenTotaal, zetten: 5, gewonnen: puntenTotaal > 5, detail: puntenTotaal + " punten" });
    }
  }

  function klik(i) { if (geruild || klaarVlag) return; vast[i] = !vast[i]; teken(); }

  function teken() {
    handRij.innerHTML = "";
    for (var i = 0; i < 5; i++) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein"; b.textContent = naam(hand[i]);
      if (vast[i]) { b.style.background = "#2563eb"; b.style.color = "#fff"; }
      (function (ii) { b.addEventListener("click", function () { klik(ii); }); })(i);
      handRij.appendChild(b);
    }
    rij.innerHTML = "";
    var r = document.createElement("button");
    r.type = "button"; r.className = "knopje klein"; r.textContent = "Ruil de rest";
    r.addEventListener("click", ruil);
    var v = document.createElement("button");
    v.type = "button"; v.className = "knopje klein"; v.textContent = "Volgende hand";
    v.addEventListener("click", function () { if (handNr < 5 && !klaarVlag) nieuweHand(); });
    rij.appendChild(r); rij.appendChild(v);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
