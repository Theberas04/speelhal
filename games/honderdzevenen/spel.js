// Honderdzevenen: tel de kaartwaarden op naar precies 107; wie eroverheen gaat verliest.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CFG = {"jokers":true};
  var SUIT = ["\u2665", "\u2666", "\u2663", "\u2660"];
  var RNAAM = { 1: "A", 11: "B", 12: "V", 13: "H" };
  function lab(c) { return (c.r === 15 ? "JOKER" : (RNAAM[c.r] || String(c.r))) + (c.r === 15 ? "" : SUIT[c.s]); }
  function rood(c) { return c.s === 0 || c.s === 1; }
  function maakDeck() { var d = []; for (var s = 0; s < 4; s++) for (var r = 1; r <= 13; r++) d.push({ s: s, r: r }); if (CFG.jokers) { d.push({ s: -1, r: 15 }); d.push({ s: -1, r: 15 }); } return d; }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  // waarde die de speler kiest waar dat mag (10 = +10 of -10, aas = +1 of +11)
  function waardeOpties(c) {
    if (c.r === 15) return null; // joker draait de cijfers om
    if (c.r === 10) return [10, -10];
    if (c.r === 1) return [1, 11];
    if (c.r === 11 || c.r === 12 || c.r === 13) return [0]; // boer/vrouw/heer tellen niet mee
    return [c.r];
  }
  var DOEL = 107;
  var hand, aiHanden, stapel, afleg, totaal, beurt, klaar, begin, melding, gekozen;
  var bord = document.createElement("p"); bord.style.cssText = "text-align:center;font-size:1.5rem;font-weight:700;";
  var handRij = document.createElement("div"); handRij.style.cssText = "display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:8px 0;";
  var knoppen = document.createElement("div"); knoppen.style.cssText = "display:flex;gap:8px;justify-content:center;flex-wrap:wrap;";
  var stand = document.createElement("p"); stand.className = "klad";
  vlak.appendChild(bord); vlak.appendChild(handRij); vlak.appendChild(knoppen); vlak.appendChild(stand);
  function kaartEl(c, cb) { var d = document.createElement("button"); d.type = "button"; d.className = "knopje klein"; d.style.cssText = "min-width:50px;height:60px;font-weight:700;background:#fff;color:" + (rood(c) ? "#c0272d" : "#1b1f2a") + ";"; d.textContent = lab(c); if (cb) d.addEventListener("click", cb); return d; }

  function nieuw() {
    var d = schud(maakDeck());
    hand = d.splice(0, 4); aiHanden = [d.splice(0, 4), d.splice(0, 4)]; stapel = d; afleg = [];
    totaal = 0; beurt = 0; klaar = false; begin = Date.now(); gekozen = -1;
    melding = "Leg kaarten op de aflegstapel en breng het totaal naar precies " + DOEL + " zonder eroverheen te gaan.";
    Speelhal.bezig(0);
    teken();
  }
  function trek(naar) { if (!stapel.length && afleg.length > 1) stapel = schud(afleg.splice(0, afleg.length - 1)); if (stapel.length) naar.push(stapel.pop()); }

  function nieuweWaarde(c) {
    // bepaal nieuwe totale waarde; bij joker worden de cijfers omgedraaid
    if (c.r === 15) { var s = String(totaal); var om = parseInt(s.split("").reverse().join(""), 10); return isNaN(om) ? totaal : om; }
    var opties = waardeOpties(c);
    if (opties === null) return totaal;
    // kies de optie die het dichtst bij DOEL blijft zonder erover (of de spelerskeuze)
    var best = null;
    for (var i = 0; i < opties.length; i++) {
      var nieuw = totaal + opties[i];
      if (nieuw === DOEL) return DOEL;
      if (nieuw < DOEL && (best === null || nieuw > best)) best = nieuw;
    }
    return best === null ? totaal + opties[0] : best;
  }

  function zet(i) {
    if (beurt !== 0 || klaar) return;
    var c = hand[i];
    var nieuw = nieuweWaarde(c);
    if (nieuw > DOEL) { melding = "Dat zou " + nieuw + " worden \u2013 boven " + DOEL + ". Kies een andere kaart."; stand.textContent = melding; return; }
    totaal = nieuw; afleg.push(c); hand.splice(i, 1); trek(hand);
    Speelhal.bezig(totaal);
    melding = "Jij legde " + lab(c) + ". Totaal: " + totaal + ".";
    teken();
    if (totaal === DOEL) return einde(true);
    aiBeurt();
  }
  function aiBeurt() {
    for (var t = 0; t < aiHanden.length && !klaar; t++) {
      var h = aiHanden[t], keuze = -1, bn = -1;
      for (var i = 0; i < h.length; i++) { var nw = nieuweWaarde2(h[i]); if (nw <= DOEL && nw > bn) { bn = nw; keuze = i; } }
      if (keuze < 0) { trek(h); continue; }
      var c = h[keuze]; totaal = nieuweWaarde2(c); afleg.push(c); h.splice(keuze, 1); trek(h);
      Speelhal.bezig(totaal);
      if (totaal === DOEL) { return einde(false); }
    }
    if (totaal > DOEL) return einde(true);
    teken();
  }
  function nieuweWaarde2(c) { var bewaard = totaal; var nw = nieuweWaarde(c); totaal = bewaard; return nw; }

  function teken() {
    bord.textContent = "Totaal: " + totaal + " / " + DOEL;
    handRij.innerHTML = "";
    hand.slice().sort(function (a, b) { return a.r - b.r; }).forEach(function (c) {
      var el = kaartEl(c, function () { zet(hand.indexOf(c)); });
      if (nieuweWaarde2(c) > DOEL && c.r !== 15) el.style.opacity = "0.5";
      handRij.appendChild(el);
    });
    knoppen.innerHTML = "";
    stand.textContent = melding + " Jij: " + hand.length + " \u2013 tegenstanders: " + aiHanden[0].length + "/" + aiHanden[1].length + ".";
  }
  function einde(gewonnen) { klaar = true; teken(); Speelhal.klaar({ score: totaal, tijdMs: Date.now() - begin, zetten: 0, gewonnen: gewonnen, detail: (gewonnen ? "precies " : "tegenstander bracht ") + DOEL }); }

  window.spelOpnieuw = nieuw;
  window.spelTest = { nieuweWaarde: nieuweWaarde, waardeOpties: waardeOpties, doel: DOEL,
    doorspeel: function () { nieuw(); var s = 0; while (!klaar && s++ < 2000) { var k = -1; for (var i = 0; i < hand.length; i++) if (nieuweWaarde2(hand[i]) <= DOEL && (k < 0 || nieuweWaarde2(hand[i]) > nieuweWaarde2(hand[k]))) k = i; if (k >= 0) zet(k); else aiBeurt(); } return { klaar: klaar, totaal: totaal }; } };
  nieuw();
})();
