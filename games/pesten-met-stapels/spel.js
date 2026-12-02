// Pesten met stapels: speel je hand leeg, twee spelers tegelijk op tafel.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUR = ["harten", "ruiten", "klaveren", "schoppen"];
  var WAARDE = ["", "aas", "2", "3", "4", "5", "6", "7", "8", "9", "10", "boer", "vrouw", "heer"];
  var hand, ai, stapel, afleg, klaarVlag, begin, gepast;
  var klad = document.createElement("p"); klad.className = "klad";
  var tafel = document.createElement("p"); tafel.style.cssText = "text-align:center;font-size:1.1rem;";
  var handRij = document.createElement("p"); handRij.style.cssText = "display:flex;gap:6px;justify-content:center;flex-wrap:wrap;";
  var knoppen = document.createElement("p"); knoppen.style.cssText = "display:flex;gap:8px;justify-content:center;margin:8px 0;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(tafel); vlak.appendChild(handRij); vlak.appendChild(knoppen); vlak.appendChild(melding);

  function rood(c) { return c.k === 0 || c.k === 1; }
  function naam(c) { return WAARDE[c.w] + " " + KLEUR[c.k].slice(0, 3); }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function boven() { return afleg[afleg.length - 1]; }
  function past(c) { var b = boven(); return c.k === b.k || c.w === b.w; }

  function nieuw() {
    var dek = [];
    for (var k = 0; k < 4; k++) for (var w = 1; w <= 13; w++) dek.push({ k: k, w: w });
    schud(dek);
    hand = []; ai = [];
    for (var i = 0; i < 7; i++) { hand.push(dek.pop()); ai.push(dek.pop()); }
    afleg = [dek.pop()]; stapel = dek;
    klaarVlag = false; begin = Date.now(); gepast = "";
    Speelhal.bezig(0);
    teken();
  }

  function pak(speler, n) { for (var i = 0; i < n && stapel.length; i++) speler.push(stapel.pop()); }

  function aiBeurt() {
    var idx = -1;
    for (var i = 0; i < ai.length; i++) if (past(ai[i])) { idx = i; break; }
    if (idx >= 0) { afleg.push(ai.splice(idx, 1)[0]); gepast = "De tegenstander speelde " + naam(boven()) + "."; }
    else if (stapel.length) { pak(ai, 1); gepast = "De tegenstander pakt een kaart."; }
    else gepast = "De tegenstander past.";
    if (!ai.length) { klaarVlag = true; Speelhal.klaar({ score: 0, tijdMs: Date.now() - begin, gewonnen: false, detail: "tegenstander was eerder leeg" }); }
    teken();
  }

  function klik(i) {
    if (klaarVlag) return;
    if (!past(hand[i])) { melding.textContent = "Die kaart past niet op " + naam(boven()) + "."; return; }
    afleg.push(hand.splice(i, 1)[0]);
    Speelhal.bezig(7 - hand.length);
    if (!hand.length) { klaarVlag = true; teken(); Speelhal.klaar({ score: 7, tijdMs: Date.now() - begin, gewonnen: true, detail: "jij was eerder leeg" }); return; }
    aiBeurt();
  }

  function pakKnop() {
    if (klaarVlag) return;
    if (stapel.length) { hand.push(stapel.pop()); }
    aiBeurt();
  }

  function teken() {
    tafel.textContent = "Op tafel: " + naam(boven()) + " - jouw kaarten: " + hand.length + " - tegenstander: " + ai.length + " - stapel: " + stapel.length;
    handRij.innerHTML = "";
    for (var i = 0; i < hand.length; i++) {
      var c = hand[i];
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "min-width:66px;font-size:.78rem;padding:.35rem;background:#fff;color:" + (rood(c) ? "#c0272d" : "#1b1f2a") + ";" + (past(c) ? "" : "opacity:.55;");
      b.textContent = naam(c);
      (function (ii) { b.addEventListener("click", function () { klik(ii); }); })(i);
      handRij.appendChild(b);
    }
    knoppen.innerHTML = "";
    var p = document.createElement("button");
    p.type = "button"; p.className = "knopje klein"; p.textContent = "Pak een kaart";
    p.addEventListener("click", pakKnop);
    knoppen.appendChild(p);
    klad.textContent = "Speel een kaart met dezelfde kleur of hetzelfde getal. Kun je niet, pak dan een kaart.";
    melding.textContent = gepast;
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
