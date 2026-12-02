// Slangen en ladders: de echte overgangen op een bord van 100 vakken. Ladders
// brengen je omhoog, slangen trekken je omlaag. Wie precies op 100 komt wint.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var EIND = 100;
  var LADDERS = { 1: 38, 4: 14, 9: 31, 21: 42, 28: 84, 36: 44, 51: 67, 71: 91, 80: 100 };
  var SLANGEN = { 16: 6, 47: 26, 49: 11, 56: 53, 62: 19, 64: 60, 87: 24, 93: 73, 95: 75, 98: 78 };

  var pos, beurt, klaar, gewonnen, log, begin, worpen;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:8px;align-items:center;max-width:620px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  function overgang(cel) {
    if (LADDERS[cel]) return { naar: LADDERS[cel], soort: "ladder" };
    if (SLANGEN[cel]) return { naar: SLANGEN[cel], soort: "slang" };
    return null;
  }
  function nieuw() {
    pos = [0, 0]; beurt = 0; klaar = false; gewonnen = false; log = []; begin = Date.now(); worpen = 0;
    klad.textContent = "Gooi en klim. Ladders helpen, slangen trekken terug. Je moet precies op 100 komen.";
    Speelhal.bezig(0); teken();
  }
  function stap(p, ogen) {
    var n = pos[p] + ogen;
    if (n > EIND) { log.unshift(persoon(p) + " gooit te hoog en blijft staan."); return; }
    pos[p] = n;
    var ov = overgang(n);
    if (ov) { pos[p] = ov.naar; log.unshift(persoon(p) + " " + (ov.soort === "ladder" ? "klimt een ladder" : "glijdt een slang af") + " naar " + ov.naar + "."); }
  }
  function persoon(p) { return p === 0 ? "Jij" : "Computer"; }
  function gooi() {
    if (klaar || beurt !== 0) return;
    var ogen = 1 + Math.floor(Math.random() * 6); worpen++;
    log.unshift("Jij gooit " + ogen + ".");
    stap(0, ogen);
    Speelhal.bezig(pos[0]);
    if (pos[0] === EIND) return einde(true);
    teken(); volgende();
  }
  function volgende() { if (klaar) return; beurt = 1; teken(); setTimeout(computerBeurt, 400); }
  function computerBeurt() {
    if (klaar || beurt !== 1) return;
    var ogen = 1 + Math.floor(Math.random() * 6); worpen++;
    log.unshift("Computer gooit " + ogen + ".");
    stap(1, ogen);
    if (pos[1] === EIND) return einde(false);
    beurt = 0; teken();
  }
  function einde(win) {
    klaar = true; gewonnen = win;
    klad.textContent = win ? "Je staat precies op 100 en wint!" : "De computer haalde 100.";
    teken();
    Speelhal.klaar({ score: win ? 100 : pos[0], gewonnen: win, tijdMs: Date.now() - begin, zetten: worpen, detail: win ? "op 100" : "verloren" });
  }

  function teken() {
    scherm.innerHTML = "";
    var bord = document.createElement("div"); bord.className = "grid";
    bord.style.gridTemplateColumns = "repeat(10, 1fr)"; bord.style.gap = "3px"; bord.style.maxWidth = "620px";
    for (var n = EIND; n >= 1; n--) {
      var vak = document.createElement("div");
      var bg = "#fff";
      if (LADDERS[n]) bg = "#dff5e6";
      else if (SLANGEN[n]) bg = "#f6d9dd";
      if (n === EIND) bg = "#ffe7a3";
      vak.style.cssText = "min-height:40px;border-radius:6px;border:1px solid #e6e8f0;background:" + bg + ";" +
        "font:700 .68rem system-ui;display:flex;flex-direction:column;align-items:center;justify-content:center;";
      var nr = document.createElement("span"); nr.textContent = n; vak.appendChild(nr);
      var ov = overgang(n);
      if (ov) { var hint = document.createElement("span"); hint.style.color = "#6b7280"; hint.textContent = "→" + ov.naar; vak.appendChild(hint); }
      var tok = document.createElement("span"); tok.style.fontSize = ".9rem";
      var t = ""; if (pos[0] === n) t += "♥"; if (pos[1] === n) t += "♠"; tok.textContent = t; vak.appendChild(tok);
      bord.appendChild(vak);
    }
    scherm.appendChild(bord);
    var balk = document.createElement("div"); balk.style.cssText = "display:flex;gap:8px;justify-content:center";
    if (!klaar && beurt === 0) {
      var gb = document.createElement("button"); gb.type = "button"; gb.className = "knopje klein";
      gb.textContent = "Gooi"; gb.addEventListener("click", gooi); balk.appendChild(gb);
    }
    scherm.appendChild(balk);
    var stand = document.createElement("div"); stand.style.cssText = "font:600 .9rem system-ui;color:#6b7280";
    stand.textContent = "Jij: vak " + pos[0] + "  ·  computer: vak " + pos[1]; scherm.appendChild(stand);
    if (log.length) {
      var uit = document.createElement("div"); uit.style.cssText = "font:600 .82rem system-ui;color:#6b7280;white-space:pre-line;text-align:center";
      uit.textContent = log.slice(0, 5).join("\n"); scherm.appendChild(uit);
    }
  }

  window.spelRegels = {
    EIND: EIND, LADDERS: LADDERS, SLANGEN: SLANGEN, overgang: overgang, stap: stap,
    pos: function () { return pos; }, zetPos: function (p, v) { pos[p] = v; }
  };
  window.spelOpnieuw = nieuw;
  nieuw();
})();
