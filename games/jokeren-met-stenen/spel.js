// Jokeren met stenen: rummy met echte regels. Zoals Rummikub: leg sets en rijen van genummerde stenen (1-13 in vier kleuren) en jokers.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CFG = {"naam":"Jokeren met stenen","handGrootte":8,"jokers":2,"tafels":2,"stenen":true};
  var KLEUR = ["harten", "ruiten", "klaveren", "schoppen"];
  var STEMKLEUR = ["rood", "blauw", "geel", "zwart"];
  var SYM = ["\u2665", "\u2666", "\u2663", "\u2660"];
  var RN = { 2: "2", 3: "3", 4: "4", 5: "5", 6: "6", 7: "7", 8: "8", 9: "9", 10: "10", 11: "B", 12: "V", 13: "H", 14: "A" };
  var TAFELS = CFG.tafels || 2;           // aantal tegenstanders
  var JOKERS = CFG.jokers || 2;
  var STENEN = CFG.stenen || false;       // Rummikub-stenen: nummers 1-13 in vier kleuren

  function isJoker(c) { return c.joker === true; }
  function lab(c) {
    if (isJoker(c)) return "JOKER";
    if (STENEN) return String(c.r) + STEMKLEUR[c.s].charAt(0);
    return RN[c.r] + SYM[c.s];
  }
  function rood(c) { if (isJoker(c)) return false; if (STENEN) return c.s === 0; return c.s === 0 || c.s === 1; }
  function maakDek() {
    var d = [];
    if (STENEN) {
      // twee sets stenen van 1 t/m 13 in vier kleuren, plus jokers
      for (var kopie = 0; kopie < 2; kopie++) for (var s = 0; s < 4; s++) for (var r = 1; r <= 13; r++) d.push({ s: s, r: r });
    } else {
      for (var s2 = 0; s2 < 4; s2++) for (var r2 = 2; r2 <= 14; r2++) d.push({ s: s2, r: r2 });
    }
    for (var j = 0; j < JOKERS; j++) d.push({ joker: true });
    return d;
  }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  // Een combinatie geldig? set = 3+ gelijke waarde (verschillende kleuren), rij = 3+ opeenvolgend zelfde kleur.
  // Jokers zijn wild. Geeft {ok, soort, punten}.
  function beoordeel(set) {
    if (set.length < 3) return { ok: false };
    var echte = set.filter(function (c) { return !isJoker(c); });
    if (echte.length === 0) return { ok: false };
    var alleZelfde = echte.every(function (c) { return c.r === echte[0].r; });
    if (alleZelfde) {
      // set: geen dubbele kleur
      var kleuren = {}; for (var i = 0; i < echte.length; i++) { if (kleuren[echte[i].s]) return { ok: false }; kleuren[echte[i].s] = 1; }
      var punten = set.reduce(function (a, c) { return a + (isJoker(c) ? 15 : c.r); }, 0);
      return { ok: true, soort: "set", punten: punten };
    }
    // rij: zelfde kleur, opeenvolgend, jokers vullen gaten
    if (!echte.every(function (c) { return c.s === echte[0].s; })) return { ok: false };
    var waarden = echte.map(function (c) { return c.r; }).sort(function (a, b) { return a - b; });
    for (var k = 1; k < waarden.length; k++) if (waarden[k] === waarden[k - 1]) return { ok: false };
    var span = waarden[waarden.length - 1] - waarden[0] + 1;
    var gaten = span - waarden.length;
    if (gaten > set.length - echte.length) return { ok: false };
    if (span > set.length) return { ok: false };
    var punten2 = set.reduce(function (a, c) { return a + (isJoker(c) ? 15 : c.r); }, 0);
    return { ok: true, soort: "rij", punten: punten2 };
  }
  // Mag deze combinatie aangelegd worden op een bestaande tafel?
  function kanAanleggen(set, tafel) {
    var samen = tafel.kaarten.concat(set);
    var r = beoordeel(samen);
    return r.ok && r.soort === tafel.soort && samen.length <= (tafel.soort === "set" ? 4 : 14);
  }

  var hand, tafels, stapel, afleg, aiHanden, aiTafels, beurt, klaarVlag, gekozen, melding, begin;
  var klad = document.createElement("p"); klad.className = "klad";
  var handRij = document.createElement("p"); handRij.style.cssText = "display:flex;gap:6px;justify-content:center;flex-wrap:wrap;";
  var tafelRij = document.createElement("div"); tafelRij.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:8px 0;";
  var knoppen = document.createElement("p"); knoppen.style.cssText = "display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:8px 0;";
  var meld = document.createElement("p"); meld.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(tafelRij); vlak.appendChild(handRij); vlak.appendChild(knoppen); vlak.appendChild(meld);

  function nieuw() {
    var d = schud(maakDek());
    hand = d.splice(0, CFG.handGrootte);
    aiHanden = []; aiTafels = [];
    for (var t = 0; t < TAFELS; t++) { aiHanden.push(d.splice(0, CFG.handGrootte)); aiTafels.push([]); }
    stapel = d; afleg = [];
    tafels = [];
    beurt = "pakken"; klaarVlag = false; gekozen = []; begin = Date.now(); aanlegTafel = -1;
    melding = "Pak een kaart van de stapel of de aflegstapel.";
    Speelhal.bezig(0);
    teken();
  }

  function pak(vanAfleg) {
    if (beurt !== "pakken") return;
    if (!stapel.length) { return stapelLeeg(); }
    if (vanAfleg && afleg.length) hand.push(afleg.pop());
    else hand.push(stapel.pop());
    beurt = "leggen";
    melding = "Leg een combinatie neer of leg af.";
    teken();
  }

  function stapelLeeg() {
    // De stapel is op: de hand eindigt en wie de minste punten in de hand heeft wint.
    klaarVlag = true;
    var mijn = hand.reduce(function (a, c) { return a + (isJoker(c) ? 15 : c.r); }, 0);
    var laagste = Math.min.apply(null, aiHanden.map(function (h) { return h.reduce(function (a, c) { return a + (isJoker(c) ? 15 : c.r); }, 0); }));
    meld.textContent = "De stapel is op. Jouw hand: " + mijn + " punten.";
    teken();
    Speelhal.klaar({ score: Math.max(0, 100 - mijn), tijdMs: Date.now() - begin, zetten: tafels.length, gewonnen: mijn <= laagste, detail: "stapel op, " + mijn + " punten in de hand" });
  }

  function legNeer() {
    if (beurt !== "leggen" || gekozen.length < 3) { melding = "Kies minstens drie kaarten voor een set of rij."; teken(); return; }
    var set = gekozen.map(function (i) { return hand[i]; });
    var r = beoordeel(set);
    if (!r.ok) { melding = "Dat is geen geldige set (gelijke waarde) of rij (opeenvolgend, zelfde kleur)."; teken(); return; }
    gekozen.sort(function (a, b) { return b - a; }).forEach(function (i) { hand.splice(i, 1); });
    tafels.push({ soort: r.soort, kaarten: set });
    gekozen = [];
    melding = "Melding van " + set.length + " kaarten (" + r.punten + " punten).";
    Speelhal.bezig(tafels.length);
    teken();
    if (!hand.length) return einde(true);
  }

  // aanleggen: leg de gekozen kaarten bij een bestaande tafel op tafel (mits geldig).
  var aanlegTafel = -1;
  function legAan() {
    if (beurt !== "leggen" || gekozen.length < 1) { melding = "Kies kaarten om aan te leggen en kies eerst een tafel."; teken(); return; }
    if (aanlegTafel < 0 || !tafels[aanlegTafel]) { melding = "Tik eerst een bestaande tafel aan om bij aan te leggen."; teken(); return; }
    var set = gekozen.map(function (i) { return hand[i]; });
    if (!kanAanleggen(set, tafels[aanlegTafel])) { melding = "Die kaarten passen niet op die tafel."; teken(); return; }
    for (var k = 0; k < set.length; k++) tafels[aanlegTafel].kaarten.push(set[k]);
    gekozen.sort(function (a, b) { return b - a; }).forEach(function (i) { hand.splice(i, 1); });
    gekozen = []; aanlegTafel = -1;
    melding = "Aangelegd bij een tafel.";
    Speelhal.bezig(tafels.length);
    teken();
    if (!hand.length) return einde(true);
  }

  function legAf(i) {
    if (beurt !== "leggen") return;
    afleg.push(hand.splice(i, 1)[0]);
    if (!hand.length) return einde(true);
    aiBeurt();
    if (klaarVlag) return;
    beurt = "pakken";
    melding = "De tegenstanders zijn geweest. Pak weer een kaart.";
    teken();
  }

  function aiBeurt() {
    for (var t = 0; t < TAFELS; t++) {
      if (stapel.length) aiHanden[t].push(stapel.pop());
      // zoek een geldige combinatie
      var h = aiHanden[t], gevonden = null;
      for (var a = 0; a < h.length && !gevonden; a++) for (var b = a + 1; b < h.length && !gevonden; b++) for (var c = b + 1; c < h.length && !gevonden; c++) {
        var s = [h[a], h[b], h[c]]; if (beoordeel(s).ok) gevonden = s;
      }
      if (gevonden) {
        gevonden.forEach(function (c) { h.splice(h.indexOf(c), 1); });
        aiTafels[t].push({ soort: beoordeel(gevonden).soort, kaarten: gevonden });
      }
      if (!h.length) { einde(false); return; }
      afleg.push(h.splice(Math.floor(Math.random() * h.length), 1)[0]);
    }
  }

  function einde(gewonnen) {
    klaarVlag = true;
    var restPunten = hand.reduce(function (a, c) { return a + (isJoker(c) ? 15 : c.r); }, 0);
    var score = Math.max(0, 100 - restPunten);
    meld.textContent = gewonnen ? "Je bent uit! Je hand is leeg." : "Een tegenstander was eerder uit.";
    teken();
    Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, zetten: tafels.length, gewonnen: gewonnen, detail: gewonnen ? "uitgegaan met de laatste kaart" : "tegenstander ging uit" });
  }

  function klik(i) {
    if (klaarVlag || beurt !== "leggen") return;
    var p = gekozen.indexOf(i); if (p >= 0) gekozen.splice(p, 1); else gekozen.push(i);
    teken();
  }

  function teken() {
    tafelRij.innerHTML = "";
    for (var t = 0; t < tafels.length; t++) tafelRij.appendChild(tafelBlok(tafels[t]));
    handRij.innerHTML = "";
    for (var i = 0; i < hand.length; i++) {
      var c = hand[i];
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein";
      b.style.cssText = "min-width:58px;font-size:.76rem;padding:.3rem;background:" + (gekozen.indexOf(i) >= 0 ? "#dbe6ff" : "#fff") + ";color:" + (rood(c) ? "#c0272d" : "#1b1f2a") + ";";
      b.textContent = lab(c);
      (function (ii) { b.addEventListener("click", function () { klik(ii); }); })(i);
      handRij.appendChild(b);
    }
    knoppen.innerHTML = "";
    maakKnop("Pak van stapel", function () { pak(false); }, beurt === "pakken");
    maakKnop("Pak van afleg (" + (afleg.length ? lab(afleg[afleg.length - 1]) : "leeg") + ")", function () { pak(true); }, beurt === "pakken" && afleg.length > 0);
    maakKnop("Leg combinatie neer", legNeer, beurt === "leggen");
    maakKnop("Leg aan bij tafel", legAan, beurt === "leggen" && aanlegTafel >= 0 && gekozen.length > 0);
    maakKnop("Wis keuze", function () { gekozen = []; aanlegTafel = -1; teken(); }, beurt === "leggen");
    klad.textContent = "Stapel: " + stapel.length + " \u2013 afleg: " + afleg.length + " \u2013 jouw tafels: " + tafels.length + (aanlegTafel >= 0 ? " \u2013 aanleggen bij tafel " + (aanlegTafel + 1) : "");
    meld.textContent = melding;
  }
  function tafelBlok(t) {
    var d = document.createElement("div");
    d.style.cssText = "display:flex;gap:4px;border:1px solid " + (tafels.indexOf(t) === aanlegTafel ? "#2563eb" : "#cbd5e1") + ";border-radius:8px;padding:4px;cursor:pointer;background:" + (tafels.indexOf(t) === aanlegTafel ? "#dbe6ff" : "#fff") + ";";
    t.kaarten.forEach(function (c) { var s = document.createElement("span"); s.style.cssText = "font-size:.72rem;color:" + (rood(c) ? "#c0272d" : "#1b1f2a") + ";"; s.textContent = lab(c); d.appendChild(s); });
    d.addEventListener("click", function () { if (beurt === "leggen") { aanlegTafel = tafels.indexOf(t); teken(); } });
    return d;
  }
  function maakKnop(txt, cb, aan) {
    var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein"; b.textContent = txt;
    b.style.cssText = aan ? "" : "opacity:.5;"; b.disabled = !aan; b.addEventListener("click", cb); knoppen.appendChild(b);
  }

  window.spelOpnieuw = nieuw;
  window.spelTest = {
    beoordeel: beoordeel, kanAanleggen: kanAanleggen, legAan: legAan, tafels: function () { return tafels; },
    testAanleg: function () {
      // zet een vaste tafel en hand klaar en leg een kaart aan
      nieuw();
      tafels = [{ soort: "set", kaarten: [{ s: 0, r: 9 }, { s: 1, r: 9 }, { s: 2, r: 9 }] }];
      hand = [{ s: 3, r: 9 }, { s: 0, r: 4 }, { s: 1, r: 6 }];
      var voor = tafels[0].kaarten.length, handVoor = hand.length;
      gekozen = [0]; aanlegTafel = 0; beurt = "leggen";
      legAan();
      return { tafelGroei: tafels[0].kaarten.length - voor, handKrimp: handVoor - hand.length };
    },
    doorspeel: function () {
      nieuw();
      var stappen = 0;
      while (!klaarVlag && stappen++ < 500) {
        pak(stapel.length > 0);
        // probeer een combinatie te leggen
        var gelegd = false;
        var h = hand;
        outer: for (var a = 0; a < h.length; a++) for (var b = a + 1; b < h.length; b++) for (var c = b + 1; c < h.length; c++) {
          if (beoordeel([h[a], h[b], h[c]]).ok) { gekozen = [a, b, c]; legNeer(); gelegd = true; break outer; }
        }
        if (!gelegd && hand.length) legAf(0);
        if (klaarVlag) break;
      }
      return { klaar: klaarVlag, tafels: tafels.length, hand: hand.length };
    }
  };
  nieuw();
})();
