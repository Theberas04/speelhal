// Roulette met kaarten: zet op rood of zwart en laat het rad draaien.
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

  var chips, afgelopen, bezig;
  var bericht = document.createElement("p"); bericht.className = "klad"; bericht.style.minHeight = "2.4em"; vlak.appendChild(bericht);
  var rad = document.createElement("div"); rad.style.cssText = "display:flex;gap:10px;justify-content:center;margin:14px 0;flex-wrap:wrap;min-height:74px;"; vlak.appendChild(rad);
  var knoppen = document.createElement("div"); knoppen.style.cssText = "display:flex;gap:16px;justify-content:center;"; vlak.appendChild(knoppen);
  var knRood = document.createElement("button"); knRood.type = "button"; knRood.className = "knopje"; knRood.textContent = "Rood"; knRood.style.cssText = "min-height:52px;min-width:120px;font-weight:700;color:#c0272d;"; knoppen.appendChild(knRood);
  var knZwart = document.createElement("button"); knZwart.type = "button"; knZwart.className = "knopje"; knZwart.textContent = "Zwart"; knZwart.style.cssText = "min-height:52px;min-width:120px;font-weight:700;color:#1f2937;"; knoppen.appendChild(knZwart);
  function toon(k) { rad.innerHTML = ""; rad.appendChild(maakKaartEl(k, false)); }
  function ronde() {
    bericht.textContent = "Munten: " + chips + ". Kies rood of zwart (inzet 10).";
    knRood.disabled = false; knZwart.disabled = false; bezig = false;
    Speelhal.bezig(chips);
    rad.innerHTML = "";
  }
  function draai(kleur) {
    if (afgelopen || bezig) return;
    bezig = true; knRood.disabled = true; knZwart.disabled = true;
    chips -= 10;
    var deck = schud(maakDeck());
    var eind = deck[0];
    var n = 0;
    var t = setInterval(function () {
      toon(deck[n % deck.length]);
      n++;
      if (n >= 10) {
        clearInterval(t);
        toon(eind);
        var echtKleur = (eind.s === 1 || eind.s === 2) ? "rood" : "zwart";
        if (echtKleur === kleur) chips += 20;
        bericht.textContent = "Het is " + echtKleur + "! Munten: " + chips;
        Speelhal.bezig(chips);
        if (chips >= 200) return einde(true);
        if (chips <= 0) return einde(false);
        setTimeout(function () { if (!afgelopen) ronde(); }, 1200);
      }
    }, 110);
  }
  function einde(win) {
    if (afgelopen) return;
    afgelopen = true; knRood.disabled = true; knZwart.disabled = true;
    Speelhal.klaar({ score: Math.max(0, chips), tijdMs: 0, zetten: 0, gewonnen: win, detail: win ? "je had " + chips + " munten" : "je was blut" });
  }
  knRood.addEventListener("click", function () { draai("rood"); });
  knZwart.addEventListener("click", function () { draai("zwart"); });
  window.spelOpnieuw = function () { chips = 100; afgelopen = false; bezig = false; ronde(); };
  chips = 100; afgelopen = false; bezig = false; ronde();
})();
