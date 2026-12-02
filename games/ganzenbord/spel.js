// Ganzenbord: het echte bord met 63 vakken. Ganzenvakken laten je nog eens gooien,
// de brug brengt je naar 12, de put en de gevangenis houden je vast, het doolhof
// stuurt je terug en de dood begint opnieuw. Wie precies op 63 komt wint.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var EIND = 63;
  var GANZEN = {}; [5, 9, 14, 18, 23, 27, 32, 36, 41, 45, 50, 54, 59].forEach(function (g) { GANZEN[g] = true; });
  var REKEN = false, OPDRACHT = false;
  var OPDRACHTEN = { 5: "Vertel een mop voor je verder mag.", 19: "Zing een liedje.", 31: "Wacht tot iemand langs komt.", 42: "Doe drie keer een rondje van je stoel.", 58: "Begin maar weer bij 1." };

  var pos, skipBeurten, vast, beurt, klaar, gewonnen, log, begin, worpen, wachtReken, reken;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:8px;align-items:center;max-width:680px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  function special(cel) {
    if (cel === 6) return { naar: 12, tekst: "brug: naar 12" };
    if (cel === 19) return { wacht: 1, tekst: "herberg: sla een beurt over" };
    if (cel === 42) return { naar: 39, tekst: "doolhof: terug naar 39" };
    if (cel === 58) return { naar: 1, tekst: "dood: terug naar 1" };
    if (cel === 31) return { vast: cel, tekst: "put: wacht tot iemand langs komt" };
    if (cel === 52) return { vast: cel, tekst: "gevangenis: wacht tot iemand langs komt" };
    if (GANZEN[cel]) return { gans: true, tekst: "gans: gooi nog eens" };
    return {};
  }

  function nieuw() {
    pos = [1, 1]; skipBeurten = [0, 0]; vast = [null, null];
    beurt = 0; klaar = false; gewonnen = false; log = []; begin = Date.now(); worpen = 0; wachtReken = false; reken = null;
    klad.textContent = "Gooi en loop naar 63. Ganzen laten je nog eens gooien; de brug, de put en de gevangenis hinderen je.";
    Speelhal.bezig(0); teken();
  }

  function verplaats(p, worp) {
    var cel = pos[p] + worp;
    if (cel > EIND) { cel = EIND - (cel - EIND); log.unshift(persoon(p) + " gooit te hoog en stuitert terug."); }
    pos[p] = cel;
    return pasSpecials(p, worp);
  }
  function pasSpecials(p, worp) {
    for (var t = 0; t < 14; t++) {
      var cel = pos[p];
      if (cel === EIND) { pos[p] = EIND; return "einde"; }
      var sp = special(cel);
      if (sp.naar != null) { pos[p] = sp.naar; log.unshift(persoon(p) + ": " + sp.tekst + "."); continue; }
      if (sp.vast != null) { vast[p] = cel; log.unshift(persoon(p) + ": " + sp.tekst + "."); return "stop"; }
      if (sp.wacht) { skipBeurten[p] = sp.wacht; log.unshift(persoon(p) + ": " + sp.tekst + "."); return "stop"; }
      if (sp.gans) {
        log.unshift(persoon(p) + ": " + sp.tekst + ".");
        var ncel = pos[p] + worp;
        if (ncel > EIND) ncel = EIND - (ncel - EIND);
        pos[p] = ncel; continue;
      }
      return "stop";
    }
    return "stop";
  }
  function persoon(p) { return p === 0 ? "Jij" : "Computer"; }

  function magSpelen(p) {
    if (vast[p] != null) {
      for (var q = 0; q < 2; q++) if (q !== p && pos[q] > vast[p]) { vast[p] = null; log.unshift(persoon(p) + " komt weer los."); break; }
      if (vast[p] != null) return false;
    }
    if (skipBeurten[p] > 0) { skipBeurten[p]--; log.unshift(persoon(p) + " slaat een beurt over."); return false; }
    return true;
  }

  function gooi() {
    if (klaar || beurt !== 0) return;
    if (REKEN) return nieuweReken();
    doeWorp(0);
  }
  function nieuweReken() {
    if (klaar || beurt !== 0 || wachtReken) return;
    var a = 2 + Math.floor(Math.random() * 8), b = 2 + Math.floor(Math.random() * 8);
    var goed = a + b, opties = [goed, goed + 1, goed - 1];
    for (var i = opties.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = opties[i]; opties[i] = opties[j]; opties[j] = t; }
    reken = { som: a + " + " + b, goed: goed, opties: opties }; wachtReken = true; teken();
  }
  function kiesReken(waarde) {
    if (!wachtReken) return;
    var goed = waarde === reken.goed;
    wachtReken = false; reken = null;
    if (!goed) { log.unshift("Fout gerekend: je beurt gaat voorbij."); return volgende(); }
    doeWorp(0);
  }
  function doeWorp(p) {
    if (!magSpelen(p)) { teken(); return volgende(); }
    var worp = 1 + Math.floor(Math.random() * 6) + 1 + Math.floor(Math.random() * 6);
    worpen++;
    log.unshift(persoon(p) + " gooit " + worp + ".");
    var u = verplaats(p, worp);
    Speelhal.bezig(pos[0]);
    if (u === "einde") return einde(p === 0);
    teken(); volgende();
  }
  function volgende() {
    if (klaar) return;
    beurt = 1 - beurt;
    teken();
    if (beurt === 1) setTimeout(computerBeurt, 400);
  }
  function computerBeurt() {
    if (klaar || beurt !== 1) return;
    if (!magSpelen(1)) { teken(); return volgende(); }
    var worp = 1 + Math.floor(Math.random() * 6) + 1 + Math.floor(Math.random() * 6);
    worpen++;
    log.unshift("Computer gooit " + worp + ".");
    var u = verplaats(1, worp);
    if (u === "einde") return einde(false);
    volgende();
  }
  function einde(win) {
    klaar = true; gewonnen = win;
    klad.textContent = win ? "Je staat op 63 en wint!" : "De computer haalde 63.";
    teken();
    Speelhal.klaar({ score: win ? 100 : pos[0], gewonnen: win, tijdMs: Date.now() - begin, zetten: worpen, detail: win ? "op 63" : "verloren" });
  }

  function teken() {
    scherm.innerHTML = "";
    var bord = document.createElement("div"); bord.className = "grid";
    bord.style.gridTemplateColumns = "repeat(9, 1fr)"; bord.style.gap = "3px"; bord.style.maxWidth = "640px";
    for (var c = 1; c <= EIND; c++) {
      var vak = document.createElement("div");
      var sp = special(c), bg = "#fff";
      if (GANZEN[c]) bg = "#e7f6e9";
      else if (sp.naar != null) bg = "#f4d9d9";
      else if (sp.vast != null) bg = "#efe1c9";
      else if (sp.wacht) bg = "#fbf0d9";
      if (c === EIND) bg = "#ffe7a3";
      vak.style.cssText = "min-height:44px;border-radius:6px;border:1px solid #e6e8f0;background:" + bg + ";font:700 .7rem system-ui;" +
        "display:flex;flex-direction:column;align-items:center;justify-content:center;";
      var nr = document.createElement("span"); nr.textContent = c; vak.appendChild(nr);
      var tok = document.createElement("span"); tok.style.fontSize = ".9rem";
      var t = "";
      if (pos[0] === c) t += "♥";
      if (pos[1] === c) t += "♠";
      tok.textContent = t; vak.appendChild(tok);
      bord.appendChild(vak);
    }
    scherm.appendChild(bord);

    var balk = document.createElement("div"); balk.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:center";
    if (!klaar && beurt === 0 && !wachtReken) {
      var gb = document.createElement("button"); gb.type = "button"; gb.className = "knopje klein";
      gb.textContent = REKEN ? "Rekenen en gooien" : "Gooi de dobbelstenen";
      gb.addEventListener("click", gooi); balk.appendChild(gb);
    }
    if (!klaar && wachtReken && reken) {
      var lbl = document.createElement("span"); lbl.textContent = "Hoeveel is " + reken.som + "?"; lbl.style.cssText = "font-weight:700";
      balk.appendChild(lbl);
      reken.opties.forEach(function (o) {
        var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein";
        b.textContent = String(o); b.addEventListener("click", function () { kiesReken(o); }); balk.appendChild(b);
      });
    }
    scherm.appendChild(balk);
    var stand = document.createElement("div"); stand.style.cssText = "font:600 .9rem system-ui;color:#6b7280";
    stand.textContent = "Jij: vak " + pos[0] + "  ·  computer: vak " + pos[1]; scherm.appendChild(stand);
    if (OPDRACHT && OPDRACHTEN[pos[0]]) {
      var op = document.createElement("div"); op.style.cssText = "font:600 .85rem system-ui;color:#a15;max-width:600px;text-align:center";
      op.textContent = "Opdracht: " + OPDRACHTEN[pos[0]]; scherm.appendChild(op);
    }
    if (log.length) {
      var uit = document.createElement("div"); uit.style.cssText = "font:600 .82rem system-ui;color:#6b7280;white-space:pre-line;text-align:center";
      uit.textContent = log.slice(0, 6).join("\n"); scherm.appendChild(uit);
    }
  }

  window.spelRegels = {
    EIND: EIND, GANZEN: GANZEN, special: special, verplaats: verplaats,
    pos: function () { return pos; }, zetPos: function (p, v) { pos[p] = v; },
    zetVast: function (p, v) { vast[p] = v; }, zetSkip: function (p, v) { skipBeurten[p] = v; },
    REKEN: REKEN, OPDRACHT: OPDRACHT
  };
  window.spelOpnieuw = nieuw;
  nieuw();
})();
