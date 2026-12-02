// Boerenbridge met bieden: echt slagenspel. Bied exact je slagen per ronde (handen 1 t/m 7), verplicht kleur bekennen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var CFG = {"naam":"Boerenbridge met bieden","spelers":4,"hand":7,"bieden":true,"boerenbridge":true,"maxKaarten":7,"zonderTroefRonde":true,"whistScore":false,"troefUitStapel":false};
  var KLEUR = ["harten", "ruiten", "klaveren", "schoppen"];
  var SYM = ["\u2665", "\u2666", "\u2663", "\u2660"];
  var RN = { 2: "2", 3: "3", 4: "4", 5: "5", 6: "6", 7: "7", 8: "8", 9: "9", 10: "10", 11: "B", 12: "V", 13: "H", 14: "A" };
  var N = CFG.spelers;
  var teamVan = function (i) { return i % 2; };

  function dek() { var d = []; for (var s = 0; s < 4; s++) for (var r = 2; r <= 14; r++) d.push({ s: s, r: r }); return d; }
  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function lab(k) { return RN[k.r] + SYM[k.s]; }
  function rood(k) { return k.s === 0 || k.s === 1; }

  // ---- boerenbridge-rondeschema: oplopend 1..max dan weer af ----
  function rondes() {
    if (!CFG.boerenbridge) return [CFG.hand];
    var max = CFG.maxKaarten, out = [];
    for (var i = 1; i <= max; i++) out.push(i);
    for (var j = max - 1; j >= 1; j--) out.push(j);
    return out;
  }
  var SCHEMA = rondes(), ronde = 0;

  var handen, troef, slag, leider, beurt, klaarVlag, fase, begin;
  var slagen, contract, totaalPunten, mijnBod, bodInvoer;
  var klad = document.createElement("p"); klad.className = "klad";
  var tafel = document.createElement("div"); tafel.style.cssText = "display:flex;gap:8px;justify-content:center;min-height:80px;align-items:center;flex-wrap:wrap;";
  var keuzes = document.createElement("div"); keuzes.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:8px 0;";
  var handRij = document.createElement("p"); handRij.style.cssText = "display:flex;gap:6px;justify-content:center;flex-wrap:wrap;";
  var melding = document.createElement("p"); melding.className = "klad";
  var stand = document.createElement("p"); stand.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(tafel); vlak.appendChild(keuzes); vlak.appendChild(handRij); vlak.appendChild(melding); vlak.appendChild(stand);

  function nieuw() {
    totaalPunten = 0; ronde = 0; begin = Date.now();
    startRonde();
  }
  function huidigeHand() { return SCHEMA[ronde]; }

  function startRonde() {
    var h = huidigeHand();
    var d = schud(dek());
    handen = [];
    for (var s = 0; s < N; s++) handen.push(d.slice(s * h, s * h + h));
    var rest = d[N * h];
    if (CFG.boerenbridge) troef = (SCHEMA[ronde] === CFG.maxKaarten && CFG.zonderTroefRonde && ronde === CFG.maxKaarten - 1) ? -1 : (rest ? rest.s : Math.floor(Math.random() * 4));
    else if (CFG.troefUitStapel) troef = rest ? rest.s : Math.floor(Math.random() * 4);
    else troef = -1;
    slag = []; leider = 0; beurt = 0; klaarVlag = false; contract = 0;
    slagen = []; for (var q = 0; q < N; q++) slagen.push(0);
    mijnBod = -1;
    fase = CFG.bieden ? "bieden" : "spelen";
    Speelhal.bezig(totaalPunten);
    teken();
    if (fase === "spelen") aiDoorgaan();
  }

  function volgKaarten(sp) {
    if (!slag.length) return handen[sp];
    var led = slag[0].kaart.s;
    var zelfde = handen[sp].filter(function (c) { return c.s === led; });
    return zelfde.length ? zelfde : handen[sp];
  }
  function winnaar(s) {
    var led = s[0].kaart.s, beste = s[0].kaart;
    for (var i = 1; i < s.length; i++) {
      var k = s[i].kaart, b = beste;
      if (k.s === b.s) { if (k.r > b.r) beste = k; }
      else if (troef >= 0 && k.s === troef && b.s !== troef) beste = k;
    }
    for (var j = 0; j < s.length; j++) if (s[j].kaart === beste) return s[j].speler;
    return s[0].speler;
  }

  function speel(sp, kaart) {
    handen[sp].splice(handen[sp].indexOf(kaart), 1);
    slag.push({ speler: sp, kaart: kaart });
    if (slag.length === N) {
      var win = winnaar(slag);
      slagen[win]++;
      slag = []; leider = win; beurt = win;
      if (!handen[0].length) { rondeKlaar(); return; }
    } else beurt = (beurt + 1) % N;
    teken();
    aiDoorgaan();
  }

  function aiKies(sp) {
    var opties = volgKaarten(sp);
    var led = slag.length ? slag[0].kaart : null;
    if (led) { var ik = opties.filter(function (c) { return c.s === led.s; }); if (ik.length) opties = ik; }
    var beste = opties[0];
    for (var i = 1; i < opties.length; i++) if (opties[i].r < beste.r) beste = opties[i];
    return beste;
  }
  function aiDoorgaan() {
    var stappen = 0;
    while (!klaarVlag && beurt !== 0 && stappen++ < N * 60 + 40) { speel(beurt, aiKies(beurt)); if (klaarVlag) return; if (beurt === 0) break; }
    teken();
  }

  function rondeKlaar() {
    var h = huidigeHand();
    if (CFG.boerenbridge) {
      var tegens = [1, 2, 3].map(function (i) { return slagen[i]; });
      var exact = (mijnBod === slagen[0]);
      if (exact) totaalPunten += 10 + 3 * mijnBod;
      else totaalPunten -= 3 * Math.abs(mijnBod - slagen[0]);
      melding.textContent = "Ronde " + (ronde + 1) + ": jij bood " + mijnBod + " en haalde " + slagen[0] + ". " + (exact ? "Bonus!" : "");
      if (ronde + 1 < SCHEMA.length) { ronde++; teken(); startRonde(); return; }
      klaarVlag = true; teken();
      Speelhal.klaar({ score: totaalPunten, tijdMs: Date.now() - begin, gewonnen: totaalPunten > 0, detail: "boerenbridge: " + totaalPunten + " punten" });
      return;
    }
    if (CFG.bieden) {
      var gehaald = slagen[0] >= contract;
      melding.textContent = "Je bood " + contract + " en haalde " + slagen[0] + " slagen.";
      klaarVlag = true; teken();
      Speelhal.klaar({ score: contract + (gehaald ? slagen[0] - contract : -contract), tijdMs: Date.now() - begin, gewonnen: gehaald, detail: "bod " + contract + ", " + slagen[0] + " slagen" });
      return;
    }
    var t0 = slagen[0] + slagen[2], t1 = slagen[1] + slagen[3];
    var s0 = t0, s1 = t1;
    if (CFG.whistScore) { t0 = Math.max(0, t0 - 6); t1 = Math.max(0, t1 - 6); }
    klaarVlag = true;
    melding.textContent = "Slagen jullie " + s0 + ", tegenstander " + s1 + ".";
    teken();
    Speelhal.klaar({ score: t0, tijdMs: Date.now() - begin, gewonnen: t0 > t1, detail: "slagen " + s0 + "/" + s1 });
  }

  function klikKaart(kaart) {
    if (klaarVlag || fase !== "spelen" || beurt !== 0) return;
    if (volgKaarten(0).indexOf(kaart) < 0) { melding.textContent = "Je moet de gevraagde kleur bekennen als dat kan."; return; }
    speel(0, kaart);
  }
  function kiesBod(n) { if (fase !== "bieden") return; mijnBod = n; contract = n; fase = "troefkeuze"; teken(); }
  function kiesTroef(k) { if (fase !== "troefkeuze") return; troef = k; fase = "spelen"; beurt = 0; teken(); aiDoorgaan(); }

  function kaartKnop(c, cb, actief) {
    var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein";
    b.style.cssText = "min-width:52px;font-size:.78rem;padding:.3rem .35rem;background:#fff;color:" + (rood(c) ? "#c0272d" : "#1b1f2a") + ";" + (actief ? "" : "opacity:.55;");
    b.textContent = lab(c); if (cb) b.addEventListener("click", cb); return b;
  }

  function teken() {
    tafel.innerHTML = "";
    for (var i = 0; i < slag.length; i++) tafel.appendChild(kaartKnop(slag[i].kaart, null, false));
    keuzes.innerHTML = "";
    if (fase === "bieden") {
      var h = huidigeHand();
      for (var b2 = CFG.boerenbridge ? 0 : 1; b2 <= h; b2++) {
        (function (nn) {
          var kb = document.createElement("button"); kb.type = "button"; kb.className = "knopje klein"; kb.textContent = "bied " + nn;
          kb.addEventListener("click", function () { kiesBod(nn); });
          keuzes.appendChild(kb);
        })(b2);
      }
      klad.textContent = "Bied je aantal slagen (van " + h + ").";
    } else if (fase === "troefkeuze") {
      klad.textContent = "Bod " + contract + ". Kies de troefkleur.";
      for (var k2 = 0; k2 < 4; k2++) {
        (function (kk) {
          var tb = document.createElement("button"); tb.type = "button"; tb.className = "knopje klein"; tb.textContent = "troef " + KLEUR[kk];
          tb.addEventListener("click", function () { kiesTroef(kk); });
          keuzes.appendChild(tb);
        })(k2);
      }
    } else {
      klad.textContent = "Troef: " + (troef < 0 ? "geen" : KLEUR[troef]) + ". Verplicht kleur bekennen.";
    }
    handRij.innerHTML = "";
    var opties = volgKaarten(0);
    for (var j = 0; j < handen[0].length; j++) {
      var kaart = handen[0][j];
      var mag = fase === "spelen" && beurt === 0 && opties.indexOf(kaart) >= 0;
      handRij.appendChild(kaartKnop(kaart, (function (cc) { return function () { klikKaart(cc); }; })(kaart), mag));
    }
    melding.textContent = CFG.naam + (fase === "spelen" || fase === "troefkeuze" ? " \u2013 jouw slagen: " + slagen[0] : "");
    stand.textContent = CFG.boerenbridge ? ("Ronde " + (ronde + 1) + " van " + SCHEMA.length + " \u2013 punten: " + totaalPunten) : "";
  }

  window.spelOpnieuw = nieuw;
  window.spelTest = {
    spelers: N, schema: SCHEMA.slice(), biedt: !!CFG.bieden, whist: !!CFG.whistScore,
    start: function () { nieuw(); },
    bied: function (n) { kiesBod(n); }, troef: function (k) { kiesTroef(k); },
    speelMens: function () { var o = volgKaarten(0); if (o.length) klikKaart(o[0]); },
    peil: function () { return { klaar: klaarVlag, slagen: slagen.slice(), troef: troef, ronde: ronde, punten: totaalPunten }; },
  };
  nieuw();
})();
