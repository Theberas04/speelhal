// Klaverjassen voor beginners: echt klaverjassen met troefkeuze, verplicht kleur bekennen, roem en puntentelling per slag.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CFG = {"naam":"Klaverjassen voor beginners","spelers":4,"hand":8,"teams":true,"troefKeuze":true,"troefOmgedraaid":false};
  var KLEUR = ["harten", "ruiten", "klaveren", "schoppen"];
  var SYM = ["\u2665", "\u2666", "\u2663", "\u2660"];
  var RN = { 7: "7", 8: "8", 9: "9", 10: "10", 11: "B", 12: "V", 13: "H", 14: "A" };
  var NSPELERS = CFG.spelers, HAND = CFG.hand;
  var NAMEN = CFG.spelers === 4 ? ["jij", "links", "maat", "rechts"] : ["jij", "links", "rechts"];

  function dek() { var d = []; for (var s = 0; s < 4; s++) for (var r = 7; r <= 14; r++) d.push({ s: s, r: r }); return d; }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function lab(k) { return RN[k.r] + SYM[k.s]; }
  function rood(k) { return k.s === 0 || k.s === 1; }

  // Puntenwaardering klaverjassen: troefboer 20, troefnegen 14, aas 11, tien 10, heer 4, vrouw 3, boer 2.
  function kaartPunt(k, troef) {
    if (k.s === troef) { if (k.r === 11) return 20; if (k.r === 9) return 14; if (k.r === 14) return 11; if (k.r === 10) return 10; if (k.r === 13) return 4; if (k.r === 12) return 3; return 0; }
    if (k.r === 14) return 11; if (k.r === 10) return 10; if (k.r === 13) return 4; if (k.r === 12) return 3; if (k.r === 11) return 2; return 0;
  }
  // Roem: stuk (heer+vrouw troef) 20, driekaart 20, vierkaart 50, vier gelijken 100 (vier boeren 200).
  function roem(hand, troef) {
    var p = 0, per = [[], [], [], []], tel = {};
    for (var i = 0; i < hand.length; i++) { per[hand[i].s].push(hand[i].r); tel[hand[i].r] = (tel[hand[i].r] || 0) + 1; }
    for (var s = 0; s < 4; s++) {
      var rs = per[s].slice().sort(function (a, b) { return a - b; });
      var beste = rs.length ? 1 : 0, run = 1;
      for (var j = 1; j < rs.length; j++) { if (rs[j] === rs[j - 1] + 1) run++; else run = 1; if (run > beste) beste = run; }
      if (beste >= 4) p += 50; else if (beste === 3) p += 20;
    }
    if (per[troef].indexOf(13) >= 0 && per[troef].indexOf(12) >= 0) p += 20;
    for (var w in tel) if (tel[w] === 4) p += (Number(w) === 11 ? 200 : 100);
    return p;
  }

  var handen, troef, slag, leider, beurt, klaarVlag, fase, begin;
  var slagPunten, roemPunten, laatsteWinnaar;
  var klad = document.createElement("p"); klad.className = "klad";
  var tafel = document.createElement("div"); tafel.style.cssText = "display:flex;gap:8px;justify-content:center;min-height:80px;align-items:center;flex-wrap:wrap;";
  var keuzes = document.createElement("div"); keuzes.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:8px 0;";
  var handRij = document.createElement("p"); handRij.style.cssText = "display:flex;gap:6px;justify-content:center;flex-wrap:wrap;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(tafel); vlak.appendChild(keuzes); vlak.appendChild(handRij); vlak.appendChild(melding);

  function nieuw() {
    var d = schud(dek());
    handen = [];
    for (var s = 0; s < NSPELERS; s++) handen.push(d.slice(s * HAND, s * HAND + HAND));
    troef = -1;
    slagPunten = []; roemPunten = [];
    for (var q = 0; q < NSPELERS; q++) { slagPunten.push(0); roemPunten.push(0); }
    slag = []; leider = 0; beurt = 0; klaarVlag = false; laatsteWinnaar = -1; begin = Date.now();
    if (CFG.troefKeuze) fase = "troef";
    else if (CFG.troefOmgedraaid) { var rest = d[NSPELERS * HAND]; troef = rest ? rest.s : Math.floor(Math.random() * 4); fase = "spelen"; }
    else { troef = Math.floor(Math.random() * 4); fase = "spelen"; }
    kiesRoem();
    window.__begin = handen.map(function (h) { return h.slice(); });
    Speelhal.bezig(0);
    teken();
  }

  function kiesRoem() {
    for (var s = 0; s < NSPELERS; s++) if (troef >= 0) roemPunten[s] = roem(handen[s], troef);
  }

  function volgKaarten(sp) {
    if (!slag.length) return handen[sp];
    var led = slag[0].kaart.s;
    var zelfde = handen[sp].filter(function (c) { return c.s === led; });
    return zelfde.length ? zelfde : handen[sp];
  }

  function winnaar(s) {
    var beste = s[0].kaart;
    for (var i = 1; i < s.length; i++) {
      var k = s[i].kaart;
      if (k.s === beste.s) { if (k.r > beste.r) beste = k; }
      else if (k.s === troef && beste.s !== troef) beste = k;
    }
    for (var j = 0; j < s.length; j++) if (s[j].kaart === beste) return s[j].speler;
    return s[0].speler;
  }

  function speel(sp, kaart) {
    handen[sp].splice(handen[sp].indexOf(kaart), 1);
    slag.push({ speler: sp, kaart: kaart });
    if (slag.length === NSPELERS) {
      var win = winnaar(slag);
      for (var i = 0; i < slag.length; i++) slagPunten[win] += kaartPunt(slag[i].kaart, troef);
      laatsteWinnaar = win;
      slag = []; leider = win; beurt = win;
      if (!handen[0].length) { einde(); return; }
    } else {
      beurt = (beurt + 1) % NSPELERS;
    }
    teken();
    aiDoorgaan();
  }

  function aiKies(sp) {
    var opties = volgKaarten(sp);
    // eenvoudige strategie: laagste kaart van de gevraagde kleur, anders laagste niet-troef.
    var beste = opties[0];
    for (var i = 1; i < opties.length; i++) if (opties[i].r < beste.r) beste = opties[i];
    return beste;
  }

  function aiDoorgaan() {
    var stappen = 0;
    while (!klaarVlag && beurt !== 0 && stappen < NSPELERS * HAND + 4) { stappen++; speel(beurt, aiKies(beurt)); if (klaarVlag) return; if (beurt === 0) break; }
    teken();
  }

  function einde() {
    klaarVlag = true;
    var punten = slagPunten.slice();
    if (laatsteWinnaar >= 0) punten[laatsteWinnaar] += 10;
    for (var s = 0; s < NSPELERS; s++) punten[s] += roemPunten[s];
    var mijnScore, uitslag;
    if (NSPELERS === 4 && CFG.teams) {
      var mijnTeam = punten[0] + punten[2], hunTeam = punten[1] + punten[3];
      mijnScore = mijnTeam;
      uitslag = (mijnTeam > hunTeam ? "jullie winnen" : "de tegenstanders winnen") + " (" + mijnTeam + " tegen " + hunTeam + ")";
    } else {
      mijnScore = punten[0];
      var max = Math.max.apply(null, punten);
      uitslag = (punten[0] === max ? "jij wint" : "je verliest") + " (" + punten.join(" / ") + ")";
    }
    melding.textContent = "Klaar: " + uitslag + ".";
    teken();
    Speelhal.klaar({ score: mijnScore, tijdMs: Date.now() - begin, gewonnen: mijnScore >= Math.max(1, Math.ceil((NSPELERS === 4 ? 162 : 122) / (CFG.teams ? 2 : 1))), detail: uitslag });
  }

  function kiesTroef(k) { if (fase !== "troef") return; troef = k; fase = "spelen"; kiesRoem(); teken(); }

  function klikKaart(kaart) {
    if (klaarVlag || fase !== "spelen" || beurt !== 0) return;
    if (volgKaarten(0).indexOf(kaart) < 0) { melding.textContent = "Je moet " + KLEUR[slag.length ? slag[0].kaart.s : 0] + " bekennen als dat kan."; return; }
    speel(0, kaart);
  }

  function kaartKnop(c, cb, actief) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "knopje klein";
    b.style.cssText = "min-width:60px;font-size:.78rem;padding:.3rem .35rem;background:#fff;color:" + (rood(c) ? "#c0272d" : "#1b1f2a") + ";" + (actief ? "" : "opacity:.55;");
    b.textContent = lab(c);
    if (cb) b.addEventListener("click", cb);
    return b;
  }

  function teken() {
    tafel.innerHTML = "";
    for (var i = 0; i < slag.length; i++) tafel.appendChild(kaartKnop(slag[i].kaart, null, false));
    keuzes.innerHTML = "";
    if (fase === "troef") {
      for (var k = 0; k < 4; k++) {
        var tb = document.createElement("button"); tb.type = "button"; tb.className = "knopje klein"; tb.textContent = "troef " + KLEUR[k];
        (function (kk) { tb.addEventListener("click", function () { kiesTroef(kk); }); })(k);
        keuzes.appendChild(tb);
      }
    }
    handRij.innerHTML = "";
    var opties = volgKaarten(0);
    for (var j = 0; j < handen[0].length; j++) {
      var kaart = handen[0][j];
      var mag = fase === "spelen" && beurt === 0 && opties.indexOf(kaart) >= 0;
      handRij.appendChild(kaartKnop(kaart, (function (cc) { return function () { klikKaart(cc); }; })(kaart), mag));
    }
    klad.textContent = "Troef: " + (troef < 0 ? "nog niet gekozen" : KLEUR[troef]) + ".";
    melding.textContent = CFG.naam + " \u2013 jouw slagpunten: " + slagPunten[0] + ", roem: " + roemPunten[0];
  }

  window.spelOpnieuw = nieuw;
  window.spelTest = {
    kaartPunt: kaartPunt, roem: roem, spelers: NSPELERS, hand: HAND,
    doorspeel: function (troefKeuze) {
      nieuw();
      if (fase === "troef") kiesTroef(troefKeuze === undefined ? 3 : troefKeuze);
      var stappen = 0;
      while (!klaarVlag && stappen++ < NSPELERS * HAND * 2 + 20) {
        if (beurt === 0) { var opties = volgKaarten(0); if (opties.length) klikKaart(opties[0]); else break; }
        else aiDoorgaan();
      }
      var punten = slagPunten.slice();
      if (laatsteWinnaar >= 0) punten[laatsteWinnaar] += 10;
      for (var s = 0; s < NSPELERS; s++) punten[s] += roemPunten[s];
      var verwacht = 0;
      for (var a = 0; a < window.__begin.length; a++) for (var b = 0; b < window.__begin[a].length; b++) verwacht += kaartPunt(window.__begin[a][b], troef);
      return { slagPunten: slagPunten.slice(), roemPunten: roemPunten.slice(), totaal: punten, klaar: klaarVlag, verwachtSom: verwacht };
    }
  };
  nieuw();
})();
