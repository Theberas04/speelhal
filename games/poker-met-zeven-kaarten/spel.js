// Poker met zeven kaarten: echt pokeren met ruilen. Zeven kaarten; ruil er hoogstens drie en speel je beste vijf.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");

  var SYM = ["\u2660", "\u2665", "\u2666", "\u2663"];
  var KLEURNAAM = ["schoppen", "harten", "ruiten", "klaveren"];
  var RNAAM = { 2: "2", 3: "3", 4: "4", 5: "5", 6: "6", 7: "7", 8: "8", 9: "9", 10: "10", 11: "B", 12: "V", 13: "H", 14: "A" };
  var KATH = ["hoge kaart", "een paar", "twee paar", "drie gelijk", "straat", "flush", "full house", "vier gelijk", "straatflush", "royal flush"];
  function maakDeck() { var d = []; for (var s = 0; s < 4; s++) for (var r = 2; r <= 14; r++) d.push({ s: s, r: r }); return d; }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function lab(k) { return RNAAM[k.r] + SYM[k.s]; }
  function rood(k) { return k.s === 1 || k.s === 2; }

  // Waardeer vijf kaarten tot {k, waarde, naam}. waarde is een vergelijkbaar getal.
  function waardeer5(h) {
    var teller = {}, i;
    for (i = 0; i < h.length; i++) teller[h[i].r] = (teller[h[i].r] || 0) + 1;
    var groepen = Object.keys(teller).map(function (k) { return { r: +k, n: teller[k] }; });
    groepen.sort(function (a, b) { return b.n - a.n || b.r - a.r; });
    var ranks = h.map(function (k) { return k.r; }).sort(function (a, b) { return b - a; });
    var flush = h.every(function (k) { return k.s === h[0].s; });
    var uniek = Object.keys(teller).map(Number).sort(function (a, b) { return b - a; });
    var straat = false, hoog = 0;
    if (uniek.length === 5) {
      if (uniek[0] - uniek[4] === 4) { straat = true; hoog = uniek[0]; }
      else if (uniek[0] === 14 && uniek[1] === 5) { straat = true; hoog = 5; }
    }
    var kat, kick;
    if (straat && flush && hoog === 14) { kat = 9; kick = [14]; }
    else if (straat && flush) { kat = 8; kick = [hoog]; }
    else if (groepen[0].n === 4) { kat = 7; kick = [groepen[0].r, groepen[1].r]; }
    else if (groepen[0].n === 3 && groepen[1].n === 2) { kat = 6; kick = [groepen[0].r, groepen[1].r]; }
    else if (flush) { kat = 5; kick = ranks; }
    else if (straat) { kat = 4; kick = [hoog]; }
    else if (groepen[0].n === 3) { kat = 3; kick = [groepen[0].r, groepen[1].r, groepen[2].r]; }
    else if (groepen[0].n === 2 && groepen[1].n === 2) { kat = 2; kick = [groepen[0].r, groepen[1].r, groepen[2].r]; }
    else if (groepen[0].n === 2) { kat = 1; kick = [groepen[0].r, groepen[1].r, groepen[2].r, groepen[3].r]; }
    else { kat = 0; kick = ranks; }
    var w = kat; for (i = 0; i < 5; i++) w = w * 15 + (kick[i] || 0);
    return { k: kat, waarde: w, naam: KATH[kat] };
  }
  function beste5(kaarten) {
    var best = null;
    for (var a = 0; a < kaarten.length; a++) for (var b = a + 1; b < kaarten.length; b++) for (var c = b + 1; c < kaarten.length; c++) for (var d = c + 1; d < kaarten.length; d++) for (var e = d + 1; e < kaarten.length; e++) {
      var r = waardeer5([kaarten[a], kaarten[b], kaarten[c], kaarten[d], kaarten[e]]);
      if (!best || r.waarde > best.waarde) best = r;
    }
    return best;
  }

  var CFG = {"start":100,"ronden":5,"aantal":7,"ruilmax":3};
  var START = CFG.start, RONDEN = CFG.ronden, AANTAL = CFG.aantal, RUILMAX = CFG.ruilmax;
  var chips, hand, dealer, vast, geruild, ronde, afgelopen, begin;
  var bericht = document.createElement("p"); bericht.className = "klad"; bericht.style.minHeight = "2.4em";
  var rijC = document.createElement("div"); rijC.style.cssText = "display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:6px;";
  var rijS = document.createElement("div"); rijS.style.cssText = "display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:8px;";
  var knoppen = document.createElement("div"); knoppen.style.cssText = "display:flex;gap:10px;justify-content:center;flex-wrap:wrap;";
  var stand = document.createElement("p"); stand.className = "klad";
  vlak.appendChild(bericht); vlak.appendChild(rijC); vlak.appendChild(rijS); vlak.appendChild(knoppen); vlak.appendChild(stand);
  function maakEl(k, dicht, gekozen) {
    var d = document.createElement("div");
    d.style.cssText = "width:50px;height:70px;border-radius:8px;border:2px solid #cbd5e1;display:flex;align-items:center;justify-content:center;font-size:1.05rem;font-weight:700;background:" + (gekozen ? "#fde68a" : "#fff") + ";flex:0 0 auto;cursor:pointer;";
    if (dicht) d.style.background = "#2563eb"; else { d.textContent = lab(k); d.style.color = rood(k) ? "#c0272d" : "#1f2937"; }
    return d;
  }
  function nieuw() { chips = START; afgelopen = false; ronde = 0; begin = Date.now(); nieuweHand(); }
  function nieuweHand() {
    var deck = schud(maakDeck());
    hand = []; dealer = [];
    for (var i = 0; i < AANTAL; i++) { hand.push(deck.pop()); dealer.push(deck.pop()); }
    vast = []; for (var j = 0; j < AANTAL; j++) vast.push(false);
    geruild = false;
    bericht.textContent = "Munten: " + chips + ". Klik de kaarten die je wilt houden en ruil de rest.";
    Speelhal.bezig(chips);
    teken(false);
  }
  function toon(open) {
    rijC.innerHTML = ""; dealer.forEach(function (k) { rijC.appendChild(maakEl(k, !open, false)); });
    rijS.innerHTML = "";
    hand.forEach(function (k, i) {
      var el = maakEl(k, false, vast[i]);
      if (!geruild && !afgelopen) el.addEventListener("click", function () { vast[i] = !vast[i]; teken(false); });
      rijS.appendChild(el);
    });
    knoppen.innerHTML = "";
    if (!geruild) {
      var r = document.createElement("button"); r.type = "button"; r.className = "knopje"; r.textContent = "Ruil " + (AANTAL - vast.filter(Boolean).length) + " kaart(en)";
      r.style.cssText = "min-height:50px;min-width:150px;font-weight:700;"; r.addEventListener("click", ruil); knoppen.appendChild(r);
    }
    stand.textContent = "Jouw beste hand: " + beste5(hand.slice()).naam;
  }
  function teken(open) { toon(open); }
  function ruil() {
    if (geruild || afgelopen) return;
    var deck = schud(maakDeck());
    var weg = AANTAL - vast.filter(Boolean).length;
    if (weg > RUILMAX) { bericht.textContent = "Je mag hoogstens " + RUILMAX + " kaarten ruilen."; return; }
    for (var i = 0; i < AANTAL; i++) if (!vast[i]) hand[i] = deck.pop();
    geruild = true;
    // dealer ruilt zijn slechtste kaarten
    for (var j = 0; j < AANTAL; j++) if (j % 2 === 0) dealer[j] = deck.pop();
    var a = beste5(hand), b = beste5(dealer);
    var uitslag;
    if (a.waarde > b.waarde) { chips += 20; uitslag = "Je wint met " + a.naam + " tegen " + b.naam + "!"; }
    else if (a.waarde < b.waarde) { chips -= 10; uitslag = "De dealer wint met " + b.naam + " tegen " + a.naam + "."; }
    else { uitslag = "Gelijkspel (" + a.naam + ")."; }
    ronde++;
    afgelopen = true;
    bericht.textContent = uitslag + " Munten: " + chips;
    Speelhal.bezig(chips);
    toon(true);
    if (chips >= START * 2) return einde(true);
    if (chips <= 0) return einde(false);
    if (ronde >= RONDEN) return einde(chips >= START);
    setTimeout(function () { if (afgelopen) { afgelopen = false; nieuweHand(); } }, 1700);
  }
  function einde(win) { afgelopen = true; Speelhal.klaar({ score: Math.max(0, chips), tijdMs: Date.now() - begin, zetten: ronde, gewonnen: win, detail: win ? "je had " + chips + " munten" : "verloren" }); }
  window.spelOpnieuw = nieuw;
  window.spelTest = { waardeer5: waardeer5, beste5: beste5, ruil: ruil, chips: function () { return chips; } };
  nieuw();
})();
