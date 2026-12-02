// Bordspel: mens erger je niet -- gooi een 6 om te starten, loop de baan rond,
// sla de pionnen van de tegenstanders terug naar huis en kom precies thuis.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var SPELERS = 4, L = 40, H = 4;          // baanlengte L, thuiskolom H
  var OFFSET = [];
  for (var i = 0; i < SPELERS; i++) OFFSET.push(Math.round(i * L / SPELERS));
  var SAFE = {};
  OFFSET.forEach(function (o) { SAFE[o] = true; });

  var paw, beurt, worp, wacht, klaar, gewonnen, log, begin, aantalWorpen;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:8px;align-items:center;max-width:660px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var KLEUR = ["#2563eb", "#c0272d", "#0f9d58", "#d17a00"];
  var NAAM = ["Jij", "Computer 1", "Computer 2", "Computer 3"];

  function nieuwPaw() { var a = []; for (var p = 0; p < SPELERS; p++) a.push([-1, -1, -1, -1]); return a; }
  function nieuw() {
    paw = nieuwPaw(); beurt = 0; worp = 0; wacht = false; klaar = false; gewonnen = false; log = []; begin = Date.now(); aantalWorpen = 0;
    klad.textContent = "Gooi een 6 om een pion op de baan te zetten. Sla de ander terug en kom precies thuis.";
    Speelhal.bezig(0); teken();
  }

  // mogelijke zetten voor speler p met worp o
  function legal(p, o) {
    var uit = [];
    for (var i2 = 0; i2 < 4; i2++) {
      var v = paw[p][i2];
      if (v === H + L) continue;                 // al thuis
      if (v === -1) { if (o === 6) uit.push({ pion: i2, van: -1, naar: 0 }); continue; }
      var nv = v + o;
      if (nv > H + L) continue;                  // precies thuis, anders niet
      uit.push({ pion: i2, van: v, naar: nv });
    }
    return uit;
  }
  function abs(p, v) { return (OFFSET[p] + v) % L; }

  function verplaats(p, pion, o) {
    var z = null, kandidaat = legal(p, o);
    for (var i2 = 0; i2 < kandidaat.length; i2++) if (kandidaat[i2].pion === pion) z = kandidaat[i2];
    if (!z) return null;
    var nv = z.naar, geslagen = false;
    if (o === 6 && z.van === -1) { nv = 0; }
    paw[p][pion] = nv;
    if (nv >= 0 && nv < L) {
      var a = abs(p, nv);
      if (!SAFE[a]) {
        for (var q = 0; q < SPELERS; q++) {
          if (q === p) continue;
          for (var j = 0; j < 4; j++) {
            var v = paw[q][j];
            if (v >= 0 && v < L && abs(q, v) === a) { paw[q][j] = -1; geslagen = true; }
          }
        }
      }
    }
    return { naar: nv, geslagen: geslagen, thuis: nv === L + H };
  }
  function alleThuis(p) { for (var i2 = 0; i2 < 4; i2++) if (paw[p][i2] !== L + H) return false; return true; }

  function gooi() {
    if (klaar || beurt !== 0 || wacht) return;
    worp = 1 + Math.floor(Math.random() * 6); aantalWorpen++;
    var z = legal(0, worp);
    if (!z.length) { log.unshift("Je gooit " + worp + ", maar kunt niet zetten."); return volgende(); }
    wacht = true; teken();
  }
  function kies(pion) {
    if (klaar || !wacht || beurt !== 0) return;
    var u = verplaats(0, pion, worp);
    wacht = false;
    log.unshift("Jij gooit " + worp + (u.geslagen ? " en slaat de computer terug!" : u.thuis ? " en een pion is thuis!" : "."));
    Speelhal.bezig(100 - telThuis(0));
    if (u.geslagen || worp === 6) { if (alleThuis(0)) return einde(true); teken(); return; }   // nog een keer
    volgende();
  }
  function volgende() {
    if (klaar) return;
    beurt = (beurt + 1) % SPELERS;
    teken();
    if (beurt !== 0) setTimeout(computerGooi, 450);
  }
  function computerGooi() {
    if (klaar || beurt === 0) return;
    var o = 1 + Math.floor(Math.random() * 6); aantalWorpen++;
    var z = legal(beurt, o);
    if (!z.length) { log.unshift(NAAM[beurt] + " kan niet zetten."); return volgende(); }
    // kies: slaan eerst, dan pion het verst op de baan, dan pion eruit
    var beste = null, score = -1;
    for (var i2 = 0; i2 < z.length; i2++) {
      var s = 0;
      var nv = z[i2].naar;
      if (z[i2].van === -1) s += 3;
      if (nv >= 0 && nv < L && !SAFE[abs(beurt, nv)]) {
        for (var q = 0; q < SPELERS; q++) { if (q === beurt) continue; for (var j = 0; j < 4; j++) { var v = paw[q][j]; if (v >= 0 && v < L && abs(q, v) === abs(beurt, nv)) s += 25; } }
      }
      if (nv === L + H) s += 10;
      s += nv * 0.1;
      if (s > score) { score = s; beste = z[i2]; }
    }
    var u = verplaats(beurt, beste.pion, o);
    log.unshift(NAAM[beurt] + " gooit " + o + (u.geslagen ? " en slaat terug!" : u.thuis ? " en is thuis!" : "."));
    if (alleThuis(beurt)) return einde(false);
    if (u.geslagen || o === 6) { teken(); setTimeout(computerGooi, 450); return; }
    volgende();
  }
  function telThuis(p) { var n = 0; for (var i2 = 0; i2 < 4; i2++) if (paw[p][i2] === L + H) n++; return n; }
  function einde(win) {
    klaar = true; gewonnen = win;
    klad.textContent = win ? "Alle vier je pionnen zijn thuis. Gewonnen!" : "De computer heeft al zijn pionnen thuis.";
    teken();
    Speelhal.klaar({ score: win ? 100 : telThuis(0) * 20, gewonnen: win, tijdMs: Date.now() - begin, zetten: aantalWorpen, detail: win ? "alle pionnen thuis" : "verloren" });
  }

  function teken() {
    scherm.innerHTML = "";
    var bord = document.createElement("div");
    bord.className = "grid";
    bord.style.gridTemplateColumns = "repeat(10, 1fr)";
    bord.style.gap = "3px"; bord.style.maxWidth = "640px";
    for (var a = 0; a < L; a++) {
      var vak = document.createElement("div");
      var veilig = !!SAFE[a];
      vak.style.cssText = "min-height:40px;border-radius:6px;border:2px solid " + (veilig ? "#0f9d58" : "#e6e8f0") +
        ";background:#fff;display:flex;align-items:center;justify-content:center;gap:1px;font:700 .8rem system-ui;flex-wrap:wrap;";
      for (var p = 0; p < SPELERS; p++) for (var i2 = 0; i2 < 4; i2++) {
        var v = paw[p][i2];
        if (v >= 0 && v < L && abs(p, v) === a) {
          var tok = document.createElement("span"); tok.textContent = "●"; tok.style.color = KLEUR[p];
          vak.appendChild(tok);
        }
      }
      bord.appendChild(vak);
    }
    scherm.appendChild(bord);

    var stand = document.createElement("div");
    stand.style.cssText = "display:flex;gap:10px;flex-wrap:wrap;justify-content:center;font:700 .85rem system-ui";
    for (var p2 = 0; p2 < SPELERS; p2++) {
      var s = document.createElement("span");
      s.textContent = NAAM[p2] + ": thuis " + telThuis(p2) + "/4, kolom " + telKolom(p2) + ", basis " + telBasis(p2);
      s.style.color = KLEUR[p2]; stand.appendChild(s);
    }
    scherm.appendChild(stand);

    var balk = document.createElement("div"); balk.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:center";
    if (!klaar && beurt === 0 && !wacht) {
      var gb = document.createElement("button"); gb.type = "button"; gb.className = "knopje klein";
      gb.textContent = "Gooien"; gb.addEventListener("click", gooi); balk.appendChild(gb);
    }
    if (!klaar && beurt === 0 && wacht) {
      var z = legal(0, worp);
      z.forEach(function (zet) {
        var b = document.createElement("button"); b.type = "button"; b.className = "knopje klein";
        b.textContent = "pion " + (zet.pion + 1) + (zet.van === -1 ? " eruit" : zet.naar === L + H ? " thuis!" : " → " + zet.naar);
        b.addEventListener("click", function () { kies(zet.pion); }); balk.appendChild(b);
      });
    }
    scherm.appendChild(balk);
    if (log.length) {
      var uit = document.createElement("div");
      uit.style.cssText = "font:600 .82rem system-ui;color:#6b7280;white-space:pre-line;text-align:center";
      uit.textContent = log.slice(0, 5).join("\n"); scherm.appendChild(uit);
    }
  }
  function telKolom(p) { var n = 0; for (var i2 = 0; i2 < 4; i2++) if (paw[p][i2] >= L && paw[p][i2] < L + H) n++; return n; }
  function telBasis(p) { var n = 0; for (var i2 = 0; i2 < 4; i2++) if (paw[p][i2] === -1) n++; return n; }

  window.spelRegels = {
    SPELERS: SPELERS, L: L, H: H, OFFSET: OFFSET, SAFE: SAFE,
    legal: legal, verplaats: verplaats, alleThuis: alleThuis,
    paw: function () { return paw; }, zetPion: function (p, i, v) { paw[p][i] = v; }
  };
  window.spelOpnieuw = nieuw;
  nieuw();
})();
