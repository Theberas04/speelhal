// Blackjack met verdubbelen verdubbel je inzet voor precies één extra kaart.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CFG = {"split":false,"dubbel":true};
  var SUIT = ["\u2660", "\u2665", "\u2666", "\u2663"];
  var RNAAM = { 1: "A", 11: "B", 12: "V", 13: "H" };
  function rang(c) { return RNAAM[c.r] || String(c.r); }
  function lab(k) { return rang(k) + SUIT[k.s]; }
  function rood(k) { return k.s === 1 || k.s === 2; }
  function waarde(c) { return c.r === 1 ? 11 : (c.r >= 10 ? 10 : c.r); }
  function totaal(hand) {
    var s = 0, azen = 0;
    for (var i = 0; i < hand.length; i++) { var v = waarde(hand[i]); s += v; if (hand[i].r === 1) azen++; }
    while (s > 21 && azen > 0) { s -= 10; azen--; }
    return s;
  }
  function zacht(hand) { var s = 0, azen = 0; for (var i = 0; i < hand.length; i++) { s += waarde(hand[i]); if (hand[i].r === 1) azen++; } while (s > 21 && azen > 0) { s -= 10; azen--; } return azen > 0; }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function maakSchoen() { var d = []; for (var n = 0; n < 4; n++) for (var s = 0; s < 4; s++) for (var r = 1; r <= 13; r++) d.push({ s: s, r: r }); return schud(d); }

  var schoen, handen, inzetten, actief, dealer, chips, afgelopen, stand, begin, dubbelVlag;
  var bericht = document.createElement("p"); bericht.className = "klad"; bericht.style.minHeight = "2.4em";
  var rijD = document.createElement("div"); rijD.style.cssText = "display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:6px;";
  var rijH = document.createElement("div"); rijH.style.cssText = "display:flex;flex-direction:column;gap:6px;align-items:center;margin-bottom:8px;";
  var knoppen = document.createElement("div"); knoppen.style.cssText = "display:flex;gap:10px;justify-content:center;flex-wrap:wrap;";
  var chipsVak = document.createElement("p"); chipsVak.className = "klad";
  vlak.appendChild(bericht); vlak.appendChild(rijD); vlak.appendChild(rijH); vlak.appendChild(knoppen); vlak.appendChild(chipsVak);

  function kaartEl(k, dicht) {
    var d = document.createElement("div");
    d.style.cssText = "width:48px;height:66px;border-radius:8px;border:2px solid #cbd5e1;display:flex;align-items:center;justify-content:center;font-size:1rem;font-weight:700;background:#fff;";
    if (dicht) d.style.background = "#2563eb"; else { d.textContent = lab(k); d.style.color = rood(k) ? "#c0272d" : "#1f2937"; }
    return d;
  }
  function nieuw() { schoen = maakSchoen(); chips = 100; afgelopen = false; begin = Date.now(); nieuweHand(); }
  function trek() { if (!schoen.length) schoen = maakSchoen(); return schoen.pop(); }
  function inzet() { return 10; }
  function nieuweHand() {
    handen = [[trek(), trek()]]; inzetten = [inzet()]; actief = 0; dubbelVlag = [false];
    dealer = [trek(), trek()];
    afgelopen = false;
    bericht.textContent = "Munten: " + chips + ". Kies: kaart, passen" + (CFG.split ? ", splitsen" : "") + (CFG.dubbel ? ", verdubbelen" : "") + ".";
    Speelhal.bezig(chips);
    teken();
  }
  function teken() {
    rijD.innerHTML = ""; dealer.forEach(function (k, i) { rijD.appendChild(kaartEl(k, !afgelopen && i === 1)); });
    rijH.innerHTML = "";
    handen.forEach(function (h, hi) {
      var rij = document.createElement("div"); rij.style.cssText = "display:flex;gap:6px;align-items:center;" + (hi === actief && !afgelopen ? "" : "opacity:.7;");
      h.forEach(function (k) { rij.appendChild(kaartEl(k, false)); });
      var lbl = document.createElement("span"); lbl.style.cssText = "margin-left:8px;font-weight:700;"; lbl.textContent = totaal(h) + (hi === actief && !afgelopen ? " \u2190" : "");
      rij.appendChild(lbl); rijH.appendChild(rij);
    });
    knoppen.innerHTML = "";
    var h = handen[actief] || [];
    maakKnop("Kaart", hit, !afgelopen && actief < handen.length);
    maakKnop("Passen", passen, !afgelopen && actief < handen.length);
    if (CFG.dubbel) maakKnop("Verdubbelen", verdubbel, !afgelopen && h.length === 2 && actief < handen.length);
    if (CFG.split) maakKnop("Splitsen", splits, !afgelopen && h.length === 2 && h[0].r === h[1].r && handen.length < 4);
    chipsVak.textContent = "Munten: " + chips + " \u2013 dealer: " + (afgelopen ? totaal(dealer) : totaal([dealer[0]]) + " + ?");
  }
  function maakKnop(txt, cb, aan) {
    var b = document.createElement("button"); b.type = "button"; b.className = "knopje"; b.textContent = txt;
    b.style.cssText = "min-height:50px;min-width:110px;font-weight:700;" + (aan ? "" : "opacity:.5;"); b.disabled = !aan; b.addEventListener("click", cb); knoppen.appendChild(b);
  }
  function hit() {
    if (afgelopen) return;
    handen[actief].push(trek());
    if (totaal(handen[actief]) > 21) volgende();
    else teken();
  }
  function verdubbel() {
    if (afgelopen || handen[actief].length !== 2) return;
    handen[actief].push(trek()); inzetten[actief] *= 2; dubbelVlag[actief] = true;
    volgende();
  }
  function splits() {
    if (afgelopen || handen[actief].length !== 2 || handen[actief][0].r !== handen[actief][1].r) return;
    var h = handen[actief];
    handen.splice(actief, 1, [h[0]], [h[1]]);
    inzetten.splice(actief, 1, inzetten[actief], inzetten[actief]);
    dubbelVlag.splice(actief, 1, false, false);
    handen[actief].push(trek()); handen[actief + 1].push(trek());
    teken();
  }
  function volgende() {
    actief++;
    if (actief >= handen.length) return afronden();
    teken();
  }
  function passen() { if (afgelopen) return; volgende(); }
  function afronden() {
    afgelopen = true;
    var stappen = 0;
    while (totaal(dealer) < 17 && stappen++ < 12) dealer.push(trek());
    var dt = totaal(dealer);
    var winst = 0, uitslag = [];
    for (var i = 0; i < handen.length; i++) {
      var ht = totaal(handen[i]);
      var blackjack = handen[i].length === 2 && ht === 21;
      if (ht > 21) { chips -= inzetten[i]; uitslag.push("hand " + (i + 1) + " stuk"); }
      else if (dt > 21 || ht > dt) { var uitbetaling = blackjack && !dubbelVlag[i] ? inzetten[i] * 1.5 : inzetten[i]; chips += uitbetaling; uitslag.push("hand " + (i + 1) + " wint +" + uitbetaling); }
      else if (ht === dt) { uitslag.push("hand " + (i + 1) + " gelijk"); }
      else { chips -= inzetten[i]; uitslag.push("hand " + (i + 1) + " verliest"); }
    }
    bericht.textContent = "Dealer " + dt + " (" + dealer.map(lab).join(" ") + "). " + uitslag.join(", ") + ". Munten: " + chips;
    Speelhal.bezig(chips);
    teken();
    if (chips >= 200) return einde(true);
    if (chips <= 0) return einde(false);
    setTimeout(function () { if (afgelopen) nieuweHand(); }, 1800);
  }
  function einde(win) { afgelopen = true; Speelhal.klaar({ score: Math.max(0, chips), tijdMs: Date.now() - begin, zetten: 0, gewonnen: win, detail: win ? "je had " + chips + " munten" : "je was blut" }); }

  window.spelOpnieuw = nieuw;
  window.spelTest = { totaal: totaal, zacht: zacht, verdubbelen: !!CFG.dubbel, splitsen: !!CFG.split,
    hit: hit, passen: passen, verdubbel: verdubbel, splits: splits, chips: function () { return chips; }, handen: function () { return handen; } };
  nieuw();
})();
