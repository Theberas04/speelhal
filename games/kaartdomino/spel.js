// Kaartdomino: leg een kaart aan die qua waarde of teken past.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");

  function maakDeck() { var d = []; for (var s = 0; s < 4; s++) for (var r = 2; r <= 14; r++) d.push({ r: r, s: s }); return d; }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var SUIT = ["\u2660", "\u2665", "\u2666", "\u2663"];
  function rangTekst(r) { return ({ 11: "B", 12: "V", 13: "H", 14: "A" })[r] || String(r); }
  function kaartTekst(k) { return rangTekst(k.r) + SUIT[k.s]; }
  function kaartKleur(k) { return (k.s === 1 || k.s === 2) ? "#c0272d" : "#1f2937"; }
  function maakKaartEl(k, dicht) {
    var d = document.createElement("div");
    d.style.cssText = "width:52px;height:74px;border-radius:8px;border:2px solid #cbd5e1;display:flex;align-items:center;justify-content:center;font-size:1.15rem;font-weight:700;background:#ffffff;flex:0 0 auto;";
    if (dicht) { d.style.background = "#2563eb"; }
    else { d.textContent = kaartTekst(k); d.style.color = kaartKleur(k); }
    return d;
  }

  var hand, comp, keten, afgelopen, kom;
  var bericht = document.createElement("p"); bericht.className = "klad"; bericht.style.minHeight = "2.2em"; vlak.appendChild(bericht);
  var compRij = document.createElement("div"); compRij.style.cssText = "display:flex;gap:6px;justify-content:center;margin-bottom:8px;flex-wrap:wrap;"; vlak.appendChild(compRij);
  var ketenRij = document.createElement("div"); ketenRij.style.cssText = "display:flex;gap:6px;justify-content:center;margin-bottom:8px;flex-wrap:wrap;min-height:82px;align-items:center;"; vlak.appendChild(ketenRij);
  var handRij = document.createElement("div"); handRij.style.cssText = "display:flex;gap:6px;justify-content:center;flex-wrap:wrap;"; vlak.appendChild(handRij);

  function past(k, eind) { return k.r === eind.r || k.s === eind.s; }
  function teken() {
    compRij.innerHTML = ""; comp.forEach(function () { compRij.appendChild(maakKaartEl(null, true)); });
    ketenRij.innerHTML = ""; keten.forEach(function (k) { ketenRij.appendChild(maakKaartEl(k, false)); });
    handRij.innerHTML = "";
    hand.forEach(function (k, i) {
      var el = maakKaartEl(k, false);
      el.style.cursor = "pointer";
      var ok = !kom && (past(k, keten[0]) || past(k, keten[keten.length - 1]));
      if (!ok) el.style.opacity = "0.45";
      el.addEventListener("click", function () { leg(i); });
      handRij.appendChild(el);
    });
  }
  function nieuw() {
    var deck = schud(maakDeck());
    hand = [deck.pop(), deck.pop(), deck.pop(), deck.pop(), deck.pop(), deck.pop()];
    comp = [];
    for (var i = 0; i < 6; i++) comp.push(deck.pop());
    keten = [deck.pop()];
    afgelopen = false; kom = false;
    bericht.textContent = "Leg een kaart aan met dezelfde waarde of hetzelfde teken.";
    Speelhal.bezig(0);
    teken();
  }
  function leg(i) {
    if (afgelopen || kom) return;
    var k = hand[i];
    var links = past(k, keten[0]), rechts = past(k, keten[keten.length - 1]);
    if (links) keten.unshift(k); else if (rechts) keten.push(k); else return;
    hand.splice(i, 1);
    teken();
    if (!hand.length) return einde(true);
    kom = true;
    setTimeout(compZet, 700);
  }
  function compZet() {
    if (afgelopen) return;
    for (var i = 0; i < comp.length; i++) {
      var k = comp[i];
      if (past(k, keten[0])) { keten.unshift(k); comp.splice(i, 1); return naComp(); }
      if (past(k, keten[keten.length - 1])) { keten.push(k); comp.splice(i, 1); return naComp(); }
    }
    kom = false; teken(); return einde(true);
  }
  function naComp() {
    kom = false;
    if (!comp.length) { teken(); return einde(false); }
    if (!hand.some(function (k) { return past(k, keten[0]) || past(k, keten[keten.length - 1]); })) { teken(); return einde(false); }
    bericht.textContent = "Jouw beurt. Leg een passende kaart aan.";
    teken();
  }
  function einde(win) {
    if (afgelopen) return;
    afgelopen = true;
    Speelhal.klaar({ score: win ? 100 : 0, tijdMs: 0, zetten: 6 - hand.length, gewonnen: win,
      detail: win ? "jij speelde alles weg" : "geen passende kaart meer" });
    bericht.textContent = win ? "Gewonnen! Je speelde al je kaarten weg." : "Verloren: geen passende kaart meer.";
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
