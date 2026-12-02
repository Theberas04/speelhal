// Poker (Texas hold'em): echte handwaarden, biedrondes en uitbetaling naar de pot.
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

  var chips, speler, computer, bord, pot, inzet, fase, afgelopen, begin, zetten;
  var bericht = document.createElement("p"); bericht.className = "klad"; bericht.style.minHeight = "2.4em";
  var rijC = document.createElement("div"); rijC.style.cssText = "display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:6px;";
  var rijB = document.createElement("div"); rijB.style.cssText = "display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:6px;";
  var rijS = document.createElement("div"); rijS.style.cssText = "display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:8px;";
  var knoppen = document.createElement("div"); knoppen.style.cssText = "display:flex;gap:10px;justify-content:center;flex-wrap:wrap;";
  var stand = document.createElement("p"); stand.className = "klad";
  vlak.appendChild(bericht); vlak.appendChild(rijC); vlak.appendChild(rijB); vlak.appendChild(rijS); vlak.appendChild(knoppen); vlak.appendChild(stand);
  function maakEl(k, dicht) {
    var d = document.createElement("div");
    d.style.cssText = "width:50px;height:70px;border-radius:8px;border:2px solid #cbd5e1;display:flex;align-items:center;justify-content:center;font-size:1.05rem;font-weight:700;background:#fff;flex:0 0 auto;";
    if (dicht) d.style.background = "#2563eb"; else { d.textContent = lab(k); d.style.color = rood(k) ? "#c0272d" : "#1f2937"; }
    return d;
  }
  function nieuw() { chips = 200; afgelopen = false; begin = Date.now(); zetten = 0; nieuweHand(); }
  function nieuweHand() {
    var deck = schud(maakDeck());
    speler = [deck.pop(), deck.pop()];
    computer = [deck.pop(), deck.pop()];
    bord = [deck.pop(), deck.pop(), deck.pop(), deck.pop(), deck.pop()];
    pot = 0; inzet = 10; fase = "bieden"; 
    bericht.textContent = "Munten: " + chips + ". De pot: " + pot + ". Zet " + inzet + " in of pas.";
    Speelhal.bezig(chips);
    teken(false);
  }
  function toon(open) {
    rijC.innerHTML = ""; computer.forEach(function (k) { rijC.appendChild(maakEl(k, !open)); });
    rijB.innerHTML = ""; bord.forEach(function (k) { rijB.appendChild(maakEl(k, false)); });
    rijS.innerHTML = ""; speler.forEach(function (k) { rijS.appendChild(maakEl(k, false)); });
    knoppen.innerHTML = "";
    var m = document.createElement("button"); m.type = "button"; m.className = "knopje"; m.textContent = "Meegaan (" + inzet + ")";
    m.style.cssText = "min-height:50px;min-width:130px;font-weight:700;"; m.disabled = afgelopen; m.addEventListener("click", meegaan);
    var p = document.createElement("button"); p.type = "button"; p.className = "knopje"; p.textContent = "Passen";
    p.style.cssText = "min-height:50px;min-width:110px;font-weight:700;"; p.disabled = afgelopen; p.addEventListener("click", passen);
    knoppen.appendChild(m); knoppen.appendChild(p);
    stand.textContent = "Jouw hand: " + speler.map(lab).join(" ") + " \u2013 " + beste5(speler.concat(bord)).naam;
  }
  function teken(open) { toon(open); }
  function meegaan() {
    if (afgelopen) return; afgelopen = true; zetten++;
    chips -= inzet; pot += inzet * 2; // computer gaat mee
    var a = beste5(speler.concat(bord)), b = beste5(computer.concat(bord));
    var uit;
    if (a.waarde > b.waarde) { chips += pot; uit = "Je wint de pot van " + pot + " met " + a.naam + " tegen " + b.naam + "."; }
    else if (a.waarde < b.waarde) { uit = "De computer wint met " + b.naam + " tegen " + a.naam + "."; }
    else { chips += pot / 2; uit = "Gelijkspel (" + a.naam + "), de pot wordt gedeeld."; }
    gebruikRonde(uit, true);
  }
  function passen() {
    if (afgelopen) return; afgelopen = true; zetten++;
    chips -= inzet / 2;
    gebruikRonde("Je past; halve inzet kwijt.", true);
  }
  function gebruikRonde(uit, open) {
    bericht.textContent = uit + " Munten: " + chips;
    Speelhal.bezig(chips);
    toon(open);
    if (chips >= 400) return einde(true);
    if (chips <= 0) return einde(false);
    setTimeout(function () { if (!afgelopen) { afgelopen = false; nieuweHand(); } }, 1600);
  }
  function einde(win) {
    afgelopen = true;
    Speelhal.klaar({ score: Math.max(0, chips), tijdMs: Date.now() - begin, zetten: zetten, gewonnen: win, detail: win ? "je had " + chips + " munten" : "je was blut" });
  }
  window.spelOpnieuw = nieuw;
  window.spelTest = { waardeer5: waardeer5, beste5: beste5, meegaan: meegaan, passen: passen, chips: function () { return chips; } };
  nieuw();
})();
