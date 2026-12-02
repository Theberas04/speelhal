// Duits klaverjassen: een Duits kaartspel tegen de computer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var SUITS = ["♠", "♥", "♦", "♣"];
  var RANGEN = ["A", "K", "Q", "J", "10", "9", "8", "7"];
  var ORDE = { "A": 7, "K": 6, "Q": 5, "J": 4, "10": 3, "9": 2, "8": 1, "7": 0 };
  var WAARDE = { "A": 4, "K": 3, "Q": 2, "J": 1, "10": 10, "9": 0, "8": 0, "7": 0 };
  var LAAG = false;       // true = weinig punten is goed
  var HARTPUNT = false; // true = hartenspel met strafpunten
  var hand, compHand, troef, tafel, klaar, begin, beurt, ikPunt, compPunt, leider;

  var kader = document.createElement("div");
  kader.style.cssText = "max-width:520px;width:100%;display:flex;flex-direction:column;gap:.6rem;align-items:center;";
  vlak.appendChild(kader);
  var troefvak = document.createElement("p");
  troefvak.style.cssText = "margin:0;font-weight:600;";
  kader.appendChild(troefvak);
  var compRij = document.createElement("div");
  compRij.style.cssText = "display:flex;gap:.25rem;flex-wrap:wrap;justify-content:center;min-height:34px;";
  kader.appendChild(compRij);
  var tafelvak = document.createElement("div");
  tafelvak.style.cssText = "display:flex;gap:.5rem;min-height:44px;align-items:center;";
  kader.appendChild(tafelvak);
  var handRij = document.createElement("div");
  handRij.style.cssText = "display:flex;gap:.3rem;flex-wrap:wrap;justify-content:center;";
  kader.appendChild(handRij);
  var tussen = document.createElement("p");
  tussen.className = "klad"; tussen.style.margin = "0"; tussen.style.minHeight = "1.2em";
  kader.appendChild(tussen);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function rood(k) { return k.s === "♥" || k.s === "♦"; }
  function kaartEl(k, klikbaar, bijKlik) {
    var d = document.createElement("div");
    d.style.cssText = "min-width:38px;padding:.3rem .4rem;border-radius:8px;border:1px solid #cbd5e1;background:#fff;font-weight:700;text-align:center;" +
      "color:" + (rood(k) ? "#dc2626" : "#111827") + ";" + (klikbaar ? "cursor:pointer;" : "opacity:.65;");
    d.textContent = k.r + k.s;
    if (klikbaar && bijKlik) d.addEventListener("click", bijKlik);
    return d;
  }
  function rug() {
    var d = document.createElement("div");
    d.style.cssText = "min-width:26px;height:34px;border-radius:6px;background:#1e3a8a;border:1px solid #1e40af;";
    return d;
  }
  function trekPunten(kaarten) {
    if (HARTPUNT) { var s = 0; kaarten.forEach(function (k) { if (k.s === "♥") s += 1; if (k.s === "♠" && k.r === "Q") s += 13; }); return s; }
    return kaarten.reduce(function (t, k) { return t + WAARDE[k.r]; }, 0);
  }
  function teken() {
    troefvak.textContent = "Troef: " + troef + (LAAG ? " ( zo weinig mogelijk punten halen )" : " ( zoveel mogelijk punten halen )");
    compRij.innerHTML = "";
    compHand.forEach(function () { compRij.appendChild(rug()); });
    tafelvak.innerHTML = "";
    tafel.forEach(function (t) { tafelvak.appendChild(kaartEl(t.k, false)); });
    handRij.innerHTML = "";
    hand.forEach(function (k) {
      handRij.appendChild(kaartEl(k, beurt === 0 && magSpelen(k), function () { speel(k); }));
    });
    tussen.textContent = "Jij " + ikPunt + " -- computer " + compPunt + (beurt === 1 ? " -- de computer speelt" : "");
  }
  function magSpelen(k) {
    if (beurt !== 0) return false;
    if (!tafel.length) return true;
    var led = tafel[0].k.s;
    return k.s === led || !hand.some(function (h) { return h.s === led; });
  }
  function wieWint(a, b) {
    var led = a.k.s, at = a.k.s === troef, bt = b.k.s === troef;
    if (at !== bt) return at ? 0 : 1;
    if (a.k.s !== b.k.s) return a.k.s === led ? 0 : 1;
    return ORDE[a.k.r] >= ORDE[b.k.r] ? 0 : 1;
  }
  function legKaart(wie, k) {
    if (wie === 0) hand.splice(hand.indexOf(k), 1); else compHand.splice(compHand.indexOf(k), 1);
    tafel.push({ k: k, wie: wie }); teken();
    if (tafel.length === 2) { setTimeout(naRonde, 450); return; }
    if (wie === 0) { beurt = 1; teken(); setTimeout(compVolgt, 600); }
    else { beurt = 0; teken(); }
  }
  function speel(k) { if (beurt === 0 && !klaar && magSpelen(k)) legKaart(0, k); }
  function kiesComp(vrij) {
    // eenvoudige keuze: probeer de slag te winnen als dat loont, anders de laagste kaart
    var gesorteerd = vrij.slice().sort(function (a, b) { return ORDE[a.r] - ORDE[b.r]; });
    if (!tafel.length) return gesorteerd[0];
    var wint = function (k) { return wieWint({ k: tafel[0].k }, { k: k }) === 1; };
    var winbaar = gesorteerd.filter(wint);
    var wilWinnen = LAAG ? false : true;
    if (wilWinnen && winbaar.length) return winbaar[0];
    if (LAAG && winbaar.length) return gesorteerd[0];
    return gesorteerd[0];
  }
  function compVolgt() {
    if (klaar) return;
    var led = tafel[0].k.s;
    var vrij = compHand.filter(function (k) { return k.s === led || !compHand.some(function (h) { return h.s === led; }); });
    legKaart(1, kiesComp(vrij));
  }
  function naRonde() {
    var w = wieWint(tafel[0], tafel[1]);
    var kaarten = tafel.map(function (t) { return t.k; });
    var p = trekPunten(kaarten);
    if (w === 0) ikPunt += p; else compPunt += p;
    tafel = []; leider = w;
    Speelhal.bezig(LAAG ? compPunt : ikPunt);
    if (!hand.length) return einde();
    if (leider === 0) { beurt = 0; teken(); }
    else { beurt = 1; teken(); setTimeout(compLeidt, 600); }
  }
  function compLeidt() { if (!klaar) legKaart(1, kiesComp(compHand.slice())); }
  function einde() {
    klaar = true;
    var gewonnen = LAAG ? ikPunt < compPunt : ikPunt > compPunt;
    tussen.textContent = "Klaar: jij " + ikPunt + ", computer " + compPunt + ".";
    Speelhal.klaar({ score: ikPunt, tijdMs: Date.now() - begin, zetten: 0, gewonnen: gewonnen, detail: "jij " + ikPunt + " tegen " + compPunt });
  }
  function nieuw() {
    var deck = [];
    SUITS.forEach(function (s) { RANGEN.forEach(function (r) { deck.push({ s: s, r: r }); }); });
    schud(deck);
    hand = deck.slice(0, 8); compHand = deck.slice(8, 16);
    troef = SUITS[Math.floor(Math.random()*4)];
    tafel = []; ikPunt = 0; compPunt = 0; leider = 0; beurt = 0; klaar = false; begin = Date.now();
    tussen.textContent = "";
    Speelhal.bezig(0); teken();
  }

  window.spelOpnieuw = nieuw; nieuw();
})();