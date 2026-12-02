// Zevenen (Fan Tan): bouw vanuit de zevens naar het aas en de heer.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var SUIT = ["\u2665", "\u2666", "\u2663", "\u2660"];
  var KLEUR = ["harten", "ruiten", "klaveren", "schoppen"];
  var RNAAM = { 1: "A", 11: "B", 12: "V", 13: "H" };
  function lab(c) { return (RNAAM[c.r] || String(c.r)) + SUIT[c.s]; }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  var hand, aiHanden, laag, hoog, klaar, begin, gepast, beurt, dodeTeller;
  var bordje = document.createElement("div"); bordje.style.cssText = "display:flex;gap:10px;justify-content:center;flex-wrap:wrap;";
  var handRij = document.createElement("div"); handRij.style.cssText = "display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:8px 0;";
  var knoppen = document.createElement("div"); knoppen.style.cssText = "display:flex;gap:8px;justify-content:center;";
  var melding = document.createElement("p"); melding.className = "klad";
  var stand = document.createElement("p"); stand.className = "klad";
  vlak.appendChild(bordje); vlak.appendChild(handRij); vlak.appendChild(knoppen); vlak.appendChild(melding); vlak.appendChild(stand);

  function nieuw() {
    var dek = []; for (var s = 0; s < 4; s++) for (var r = 1; r <= 13; r++) dek.push({ s: s, r: r });
    dek = schud(dek);
    hand = dek.splice(0, 13); aiHanden = [dek.splice(0, 13), dek.splice(0, 13), dek.splice(0, 13)];
    laag = [7, 7, 7, 7]; hoog = [7, 7, 7, 7];
    klaar = false; begin = Date.now(); gepast = ""; beurt = 0; dodeTeller = 0;
    Speelhal.bezig(0);
    teken();
  }
  function mag(c) { return c.r === laag[c.s] - 1 || c.r === hoog[c.s] + 1; }
  function plaats(c) { if (c.r === laag[c.s] - 1) laag[c.s]--; else if (c.r === hoog[c.s] + 1) hoog[c.s]++; else return false; return true; }
  function stilstaand() { dodeTeller++; if (dodeTeller >= 4 && !klaar) { klaar = true; var min = Math.min(hand.length, aiHanden[0].length, aiHanden[1].length, aiHanden[2].length); Speelhal.klaar({ score: hand.length, tijdMs: Date.now() - begin, gewonnen: hand.length === min, detail: "vastgelopen; kaarten over: " + hand.length }); return true; } return false; }

  function klik(i) {
    if (klaar) return;
    var c = hand[i];
    if (!mag(c)) { melding.textContent = "Die kaart sluit niet aan; speel een 7 of een kaart naast de rij."; return; }
    hand.splice(i, 1); plaats(c); dodeTeller = 0;
    Speelhal.bezig(13 - hand.length);
    if (!hand.length) { klaar = true; teken(); return Speelhal.klaar({ score: 13, tijdMs: Date.now() - begin, zetten: 13, gewonnen: true, detail: "jij was als eerste leeg" }); }
    for (var a = 0; a < 3 && !klaar; a++) aiZet(a);
    teken();
  }
  function pas() { if (klaar) return; if (stilstaand()) { teken(); return; } for (var a = 0; a < 3 && !klaar; a++) aiZet(a); teken(); }
  function aiZet(wi) {
    var h = aiHanden[wi];
    for (var i = 0; i < h.length; i++) if (mag(h[i])) { plaats(h.splice(i, 1)[0]); gepast = "tegenstander " + (wi + 1) + " speelde."; dodeTeller = 0; if (!h.length) { klaar = true; Speelhal.klaar({ score: 0, tijdMs: Date.now() - begin, gewonnen: false, detail: "tegenstander was eerder leeg" }); } return; }
    gepast = "tegenstander " + (wi + 1) + " past.";
    stilstaand();
  }

  function teken() {
    bordje.innerHTML = "";
    for (var s = 0; s < 4; s++) {
      var kol = document.createElement("div"); kol.style.cssText = "min-width:150px;text-align:center;";
      var tit = document.createElement("b"); tit.textContent = KLEUR[s]; kol.appendChild(tit);
      var rij = document.createElement("div"); rij.style.cssText = "font-size:.8rem;margin-top:4px;";
      rij.textContent = laag[s] + " t/m " + hoog[s] + " (open)";
      kol.appendChild(rij);
      bordje.appendChild(kol);
    }
    handRij.innerHTML = "";
    hand.slice().sort(function (a, b) { return a.s === b.s ? a.r - b.r : a.s - b.s; }).forEach(function (c) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein"; b.style.cssText = "min-width:46px;font-weight:700;background:#fff;color:" + ((c.s === 0 || c.s === 1) ? "#c0272d" : "#1b1f2a") + ";" + (mag(c) ? "" : "opacity:.5;"); b.textContent = lab(c);
      (function (cc) { b.addEventListener("click", function () { klik(hand.indexOf(cc)); }); })(c);
      handRij.appendChild(b);
    });
    knoppen.innerHTML = "";
    var p = document.createElement("button"); p.type = "button"; p.className = "knopje klein"; p.textContent = "Geen zet: passen"; p.addEventListener("click", pas); knoppen.appendChild(p);
    melding.textContent = "Begin bij de zevens en bouw per kleur naar het aas en de heer. Wie het eerst leeg is, wint.";
    stand.textContent = gepast + " Jij: " + hand.length + " kaarten.";
  }

  window.spelOpnieuw = nieuw;
  window.spelTest = { mag: mag, plaats: plaats,
    doorspeel: function () { nieuw(); var s = 0; while (!klaar && s++ < 4000) { var k = hand.filter(mag); if (k.length) klik(hand.indexOf(k[0])); else pas(); } return { klaar: klaar, hand: hand.length }; } };
  nieuw();
})();
