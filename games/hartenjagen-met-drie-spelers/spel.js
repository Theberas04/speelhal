// Hartenjagen met drie spelers: slagenspel waarin je strafkaarten ontwijkt. Verplicht kleur bekennen en schieten van de maan.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CFG = {"naam":"Hartenjagen met drie spelers","spelers":3,"strafKleur":0,"dameSuit":3,"verwijderKlaver2":true,"doel":100};
  var KLEUR = ["harten", "ruiten", "klaveren", "schoppen"];
  var SYM = ["\u2665", "\u2666", "\u2663", "\u2660"];
  var RN = { 2: "2", 3: "3", 4: "4", 5: "5", 6: "6", 7: "7", 8: "8", 9: "9", 10: "10", 11: "B", 12: "V", 13: "H", 14: "A" };
  var N = CFG.spelers;
  var NAMEN = N === 4 ? ["jij", "links", "maat", "rechts"] : ["jij", "links", "rechts"];
  var STRAF = CFG.strafKleur, DAMES = CFG.dameSuit;
  // punten per kaart: strafkleur 1, de dame van de aangewezen kleur 13, overige 0.
  function strafPunt(k) { if (k.s === DAMES && k.r === 12) return 13; if (k.s === STRAF) return 1; return 0; }

  function dek() {
    var d = []; for (var s = 0; s < 4; s++) for (var r = 2; r <= 14; r++) d.push({ s: s, r: r });
    if (CFG.verwijderKlaver2) d = d.filter(function (k) { return !(k.s === 2 && k.r === 2); });
    return d;
  }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function lab(k) { return RN[k.r] + SYM[k.s]; }
  function rood(k) { return k.s === 0 || k.s === 1; }

  var handen, slag, leider, beurt, klaarVlag, fase, begin;
  var rondeStraf, totaalStraf, rondeNr, beginHanden;
  var klad = document.createElement("p"); klad.className = "klad";
  var tafel = document.createElement("div"); tafel.style.cssText = "display:flex;gap:8px;justify-content:center;min-height:80px;align-items:center;flex-wrap:wrap;";
  var handRij = document.createElement("p"); handRij.style.cssText = "display:flex;gap:6px;justify-content:center;flex-wrap:wrap;";
  var melding = document.createElement("p"); melding.className = "klad";
  var stand = document.createElement("p"); stand.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(tafel); vlak.appendChild(handRij); vlak.appendChild(melding); vlak.appendChild(stand);

  function nieuweRonde(deelHanden) {
    var d = schud(dek());
    handen = [];
    var per = Math.floor(d.length / N);
    for (var s = 0; s < N; s++) handen.push(d.slice(s * per, s * per + per));
    beginHanden = handen.map(function (h) { return h.slice(); });
    slag = []; leider = 0; beurt = 0; klaarVlag = false;
    rondeStraf = [];
    for (var q = 0; q < N; q++) rondeStraf.push(0);
    fase = "spelen";
  }

  function nieuw() {
    rondeNr = 1; totaalStraf = []; for (var q = 0; q < N; q++) totaalStraf.push(0);
    begin = Date.now();
    nieuweRonde();
    window.__begin = beginHanden;
    Speelhal.bezig(0);
    teken();
    aiDoorgaan();
  }

  function volgKaarten(sp) {
    if (!slag.length) return handen[sp];
    var led = slag[0].kaart.s;
    var zelfde = handen[sp].filter(function (c) { return c.s === led; });
    return zelfde.length ? zelfde : handen[sp];
  }

  function winnaar(s) {
    var led = s[0].kaart.s, beste = s[0].kaart;
    for (var i = 1; i < s.length; i++) { var k = s[i].kaart; if (k.s === led && k.r > beste.r) beste = k; }
    for (var j = 0; j < s.length; j++) if (s[j].kaart === beste) return s[j].speler;
    return s[0].speler;
  }

  function speel(sp, kaart) {
    handen[sp].splice(handen[sp].indexOf(kaart), 1);
    slag.push({ speler: sp, kaart: kaart });
    if (slag.length === N) {
      var win = winnaar(slag), p = 0;
      for (var i = 0; i < slag.length; i++) p += strafPunt(slag[i].kaart);
      rondeStraf[win] += p;
      slag = []; leider = win; beurt = win;
      if (!handen[0].length) { rondeKlaar(); return; }
    } else beurt = (beurt + 1) % N;
    teken();
    aiDoorgaan();
  }

  function aiKies(sp) {
    var opties = volgKaarten(sp), led = slag.length ? slag[0].kaart : null;
    var beste = opties[0], bestePunt = 99;
    for (var i = 0; i < opties.length; i++) {
      var p = strafPunt(opties[i]);
      // vermijd dure kaarten; speel anders de hoogste van de gevraagde kleur om de slag binnen te halen
      if (p < bestePunt || (p === bestePunt && led && opties[i].s === led.s && opties[i].r > beste.r)) { beste = opties[i]; bestePunt = p; }
    }
    return beste;
  }

  function aiDoorgaan() {
    var stappen = 0;
    while (!klaarVlag && beurt !== 0 && stappen++ < N * 20 + 30) { speel(beurt, aiKies(beurt)); if (klaarVlag) return; if (beurt === 0) break; }
    teken();
  }

  function rondeKlaar() {
    // schieten van de maan: wie alle strafpunten pakt, krijgt 0 en de rest krijgt het totaal.
    var som = rondeStraf.reduce(function (a, b) { return a + b; }, 0);
    var schutter = -1;
    if (som > 0) for (var t = 0; t < N; t++) if (rondeStraf[t] === som) schutter = t;
    if (schutter >= 0) for (var u = 0; u < N; u++) rondeStraf[u] = (u === schutter) ? 0 : som;
    for (var v = 0; v < N; v++) totaalStraf[v] += rondeStraf[v];
    var doelGehaald = CFG.doel > 0 && totaalStraf.some(function (x) { return x >= CFG.doel; });
    if (CFG.doel > 0 && !doelGehaald) {
      rondeNr++;
      nieuweRonde();
      window.__begin = beginHanden;
      teken();
      aiDoorgaan();
      return;
    }
    klaarVlag = true;
    var mijn = totaalStraf[0], laagste = Math.min.apply(null, totaalStraf);
    melding.textContent = "Klaar: strafpunten " + totaalStraf.join(" / ") + ".";
    teken();
    Speelhal.klaar({ score: mijn, tijdMs: Date.now() - begin, gewonnen: mijn === laagste, detail: "strafpunten " + totaalStraf.join(" / ") });
  }

  function klikKaart(kaart) {
    if (klaarVlag || beurt !== 0) return;
    if (volgKaarten(0).indexOf(kaart) < 0) { melding.textContent = "Je moet de gevraagde kleur bekennen als dat kan."; return; }
    speel(0, kaart);
  }

  function kaartKnop(c, cb, actief) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "knopje klein";
    b.style.cssText = "min-width:52px;font-size:.78rem;padding:.3rem .35rem;background:#fff;color:" + (rood(c) ? "#c0272d" : "#1b1f2a") + ";" + (actief ? "" : "opacity:.55;");
    b.textContent = lab(c);
    if (cb) b.addEventListener("click", cb);
    return b;
  }

  function teken() {
    tafel.innerHTML = "";
    for (var i = 0; i < slag.length; i++) tafel.appendChild(kaartKnop(slag[i].kaart, null, false));
    handRij.innerHTML = "";
    var opties = volgKaarten(0);
    for (var j = 0; j < handen[0].length; j++) {
      var kaart = handen[0][j];
      var mag = beurt === 0 && opties.indexOf(kaart) >= 0;
      handRij.appendChild(kaartKnop(kaart, (function (cc) { return function () { klikKaart(cc); }; })(kaart), mag));
    }
    klad.textContent = "Vermijd " + KLEUR[STRAF] + " (1 punt per kaart); de " + KLEUR[DAMES].slice(0, 4) + "vrouw is 13 punten.";
    melding.textContent = CFG.naam + " \u2013 ronde " + rondeNr + " strafpunten: " + rondeStraf.join(" / ");
    stand.textContent = "Totaal: " + totaalStraf.join(" / ") + (beurt === 0 ? "   (jouw beurt)" : "");
  }

  window.spelOpnieuw = nieuw;
  window.spelTest = {
    strafPunt: strafPunt, spelers: N, strafKleur: STRAF, dameSuit: DAMES, doel: CFG.doel,
    doorspeel: function () {
      nieuw();
      var stappen = 0;
      while (!klaarVlag && stappen++ < N * 400 + 200) {
        if (beurt === 0) { var o = volgKaarten(0); if (o.length) klikKaart(o[0]); else break; }
        else aiDoorgaan();
      }
      return { klaar: klaarVlag, totaal: totaalStraf.slice(), ronde: rondeStraf.slice() };
    }
  };
  nieuw();
})();
