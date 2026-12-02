// Hogere kaart trekken: wie de hoogste kaart heeft, wint de ronde.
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

  var deck, ronde, spelerWinst, computerWinst, afgelopen;
  var bericht = document.createElement("p"); bericht.className = "klad"; bericht.style.minHeight = "2.2em"; vlak.appendChild(bericht);
  var rijC = document.createElement("div"); rijC.style.cssText = "display:flex;gap:8px;justify-content:center;margin-bottom:8px;min-height:74px;"; vlak.appendChild(rijC);
  var rijS = document.createElement("div"); rijS.style.cssText = "display:flex;gap:8px;justify-content:center;margin-bottom:10px;min-height:74px;"; vlak.appendChild(rijS);
  var kn = document.createElement("button"); kn.type = "button"; kn.className = "knopje"; kn.textContent = "Trek een kaart";
  kn.style.cssText = "display:block;margin:0 auto;min-height:56px;min-width:170px;font-size:1.1rem;font-weight:700;"; vlak.appendChild(kn);

  function teken(c, s) {
    rijC.innerHTML = ""; if (c) rijC.appendChild(maakKaartEl(c, false));
    rijS.innerHTML = ""; if (s) rijS.appendChild(maakKaartEl(s, false));
  }
  function nieuw() {
    deck = schud(maakDeck()); ronde = 0; spelerWinst = 0; computerWinst = 0; afgelopen = false;
    kn.disabled = false; kn.textContent = "Trek een kaart";
    bericht.textContent = "Ronde 1 van 5. Wie de hoogste kaart heeft, wint.";
    teken(null, null); Speelhal.bezig(0);
  }
  function trek() {
    if (afgelopen) return;
    if (ronde >= 5) return einde();
    ronde++;
    var s = deck.pop(), c = deck.pop();
    teken(c, s);
    if (s.r > c.r) { spelerWinst++; bericht.textContent = "Ronde " + ronde + ": jij wint!"; }
    else if (s.r < c.r) { computerWinst++; bericht.textContent = "Ronde " + ronde + ": computer wint."; }
    else { bericht.textContent = "Ronde " + ronde + ": gelijk."; }
    Speelhal.bezig(spelerWinst * 10);
    if (ronde >= 5) { kn.disabled = true; setTimeout(einde, 600); }
  }
  function einde() {
    if (afgelopen) return;
    afgelopen = true; kn.disabled = true;
    Speelhal.klaar({ score: spelerWinst * 10, tijdMs: 0, zetten: 5, gewonnen: spelerWinst > computerWinst, detail: spelerWinst + " tegen " + computerWinst });
  }
  kn.addEventListener("click", trek);
  window.spelOpnieuw = nieuw;
  nieuw();
})();
